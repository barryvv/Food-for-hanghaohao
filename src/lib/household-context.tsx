import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { loadHousehold, saveHousehold } from '@/lib/household-storage';
import {
  type FamilyMember,
  type HouseholdDocument,
  type MealOrder,
  type MealSlotId,
  type ShoppingCheck,
} from '@/lib/household-types';

export type OrderIntent = { date: string; slot: MealSlotId };

type NewMember = { name: string; emoji: string; color: string };
type NewOrder = {
  recipeId: string;
  recipeName: string;
  date: string;
  slot: MealSlotId;
  time?: string;
  memberId: string;
  note?: string;
  servings: number;
};
type OrderPatch = Partial<Pick<MealOrder, 'date' | 'slot' | 'note' | 'servings' | 'status' | 'memberId'>> & {
  time?: string | null;
};

type HouseholdApi = {
  ready: boolean;
  members: FamilyMember[];
  orders: MealOrder[];
  shoppingChecks: ShoppingCheck[];
  orderIntent: OrderIntent | null;
  setOrderIntent: (intent: OrderIntent | null) => void;
  addMember: (input: NewMember) => Promise<FamilyMember>;
  updateMember: (id: string, input: NewMember) => Promise<void>;
  deleteMember: (id: string) => Promise<void>;
  addOrder: (input: NewOrder) => Promise<MealOrder>;
  updateOrder: (id: string, patch: OrderPatch) => Promise<void>;
  deleteOrder: (id: string) => Promise<void>;
  setShoppingChecked: (rangeStart: string, rangeEnd: string, itemKey: string, checked: boolean) => Promise<void>;
};

const HouseholdContext = createContext<HouseholdApi | null>(null);

function createId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function HouseholdProvider({ children }: { children: ReactNode }) {
  const [document, setDocument] = useState<HouseholdDocument>({ version: 1, members: [], orders: [], shoppingChecks: [] });
  const [ready, setReady] = useState(false);
  const [orderIntent, setOrderIntent] = useState<OrderIntent | null>(null);
  const documentRef = useRef(document);

  useEffect(() => {
    let cancelled = false;
    loadHousehold()
      .then((loaded) => {
        if (cancelled) return;
        documentRef.current = loaded;
        setDocument(loaded);
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const api = useMemo<HouseholdApi>(() => {
    const persist = async (next: HouseholdDocument) => {
      documentRef.current = next;
      setDocument(next);
      await saveHousehold(next);
    };

    return {
      ready,
      members: document.members.filter((member) => !member.deletedAt),
      orders: document.orders.filter((order) => !order.deletedAt),
      shoppingChecks: document.shoppingChecks,
      orderIntent,
      setOrderIntent,
      addMember: async (input) => {
        const now = new Date().toISOString();
        const member: FamilyMember = {
          id: createId('m'),
          name: input.name.trim(),
          emoji: input.emoji,
          color: input.color,
          createdAt: now,
          updatedAt: now,
        };
        await persist({ ...documentRef.current, members: [...documentRef.current.members, member] });
        return member;
      },
      updateMember: async (id, input) => {
        const now = new Date().toISOString();
        await persist({
          ...documentRef.current,
          members: documentRef.current.members.map((member) =>
            member.id === id
              ? { ...member, name: input.name.trim(), emoji: input.emoji, color: input.color, updatedAt: now }
              : member,
          ),
        });
      },
      deleteMember: async (id) => {
        const now = new Date().toISOString();
        await persist({
          ...documentRef.current,
          members: documentRef.current.members.map((member) =>
            member.id === id ? { ...member, deletedAt: now, updatedAt: now } : member,
          ),
        });
      },
      addOrder: async (input) => {
        const now = new Date().toISOString();
        const order: MealOrder = {
          id: createId('o'),
          recipeId: input.recipeId,
          recipeName: input.recipeName,
          date: input.date,
          slot: input.slot,
          time: input.time,
          memberId: input.memberId,
          note: input.note?.trim() || undefined,
          servings: input.servings,
          status: 'planned',
          createdAt: now,
          updatedAt: now,
        };
        await persist({ ...documentRef.current, orders: [...documentRef.current.orders, order] });
        return order;
      },
      updateOrder: async (id, patch) => {
        const now = new Date().toISOString();
        await persist({
          ...documentRef.current,
          orders: documentRef.current.orders.map((order) => {
            if (order.id !== id) return order;
            const note = patch.note === undefined ? order.note : patch.note.trim() || undefined;
            const time = patch.time === undefined ? order.time : patch.time || undefined;
            return {
              ...order,
              date: patch.date ?? order.date,
              slot: patch.slot ?? order.slot,
              memberId: patch.memberId ?? order.memberId,
              servings: patch.servings ?? order.servings,
              status: patch.status ?? order.status,
              note,
              time,
              updatedAt: now,
            };
          }),
        });
      },
      deleteOrder: async (id) => {
        const now = new Date().toISOString();
        await persist({
          ...documentRef.current,
          orders: documentRef.current.orders.map((order) =>
            order.id === id ? { ...order, deletedAt: now, updatedAt: now } : order,
          ),
        });
      },
      setShoppingChecked: async (rangeStart, rangeEnd, itemKey, checked) => {
        const now = new Date().toISOString();
        const existing = documentRef.current.shoppingChecks.find(
          (item) => item.rangeStart === rangeStart && item.rangeEnd === rangeEnd && item.itemKey === itemKey,
        );
        const shoppingChecks = existing
          ? documentRef.current.shoppingChecks.map((item) =>
              item.id === existing.id ? { ...item, checked, updatedAt: now } : item,
            )
          : [
              ...documentRef.current.shoppingChecks,
              { id: createId('c'), rangeStart, rangeEnd, itemKey, checked, updatedAt: now },
            ];
        await persist({ ...documentRef.current, shoppingChecks });
      },
    };
  }, [document, orderIntent, ready]);

  return <HouseholdContext.Provider value={api}>{children}</HouseholdContext.Provider>;
}

export function useHousehold(): HouseholdApi {
  const value = useContext(HouseholdContext);
  if (!value) throw new Error('useHousehold 必须用在 HouseholdProvider 里');
  return value;
}
