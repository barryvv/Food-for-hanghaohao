import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import {
  clearFamilySession,
  createDeviceId,
  defaultFamilyApiBaseUrl,
  loadFamilySession,
  saveFamilySession,
  type FamilySession,
} from '@/lib/family-session';
import { createSharedHousehold, joinSharedHousehold, syncSharedHousehold } from '@/lib/family-sync-client';
import { loadHousehold, saveHousehold } from '@/lib/household-storage';
import {
  MEMBER_COLORS,
  MEMBER_EMOJIS,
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
  familySession: FamilySession | null;
  familySyncing: boolean;
  familyError: string | null;
  createFamilyShare: (input: { displayName: string; householdName?: string; apiBaseUrl?: string }) => Promise<FamilySession>;
  joinFamilyShare: (input: { displayName: string; inviteCode: string; apiBaseUrl?: string }) => Promise<FamilySession>;
  leaveFamilyShare: () => Promise<void>;
  syncFamilyNow: () => Promise<void>;
};

const HouseholdContext = createContext<HouseholdApi | null>(null);

function createId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function memberIdForDevice(deviceId: string): string {
  return `m_device_${deviceId}`;
}

function withDeviceMember(document: HouseholdDocument, session: Pick<FamilySession, 'deviceId' | 'displayName'>): HouseholdDocument {
  const id = memberIdForDevice(session.deviceId);
  const now = new Date().toISOString();
  const existing = document.members.find((member) => member.id === id);
  const color = existing?.color ?? MEMBER_COLORS[Math.abs(hash(session.deviceId)) % MEMBER_COLORS.length];
  const emoji = existing?.emoji ?? MEMBER_EMOJIS[Math.abs(hash(session.displayName)) % MEMBER_EMOJIS.length];
  const member: FamilyMember = {
    id,
    name: session.displayName.trim(),
    emoji,
    color,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    deletedAt: undefined,
  };
  const members = existing
    ? document.members.map((item) => (item.id === id ? member : item))
    : [...document.members, member];
  return { ...document, members };
}

function hash(value: string): number {
  let total = 0;
  for (let i = 0; i < value.length; i += 1) total = (total + value.charCodeAt(i) * (i + 1)) % 997;
  return total;
}

export function HouseholdProvider({ children }: { children: ReactNode }) {
  const [document, setDocument] = useState<HouseholdDocument>({ version: 1, members: [], orders: [], shoppingChecks: [] });
  const [ready, setReady] = useState(false);
  const [orderIntent, setOrderIntent] = useState<OrderIntent | null>(null);
  const [familySession, setFamilySession] = useState<FamilySession | null>(null);
  const [familySyncing, setFamilySyncing] = useState(false);
  const [familyError, setFamilyError] = useState<string | null>(null);
  const documentRef = useRef(document);
  const sessionRef = useRef<FamilySession | null>(null);
  const syncTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const syncInFlightRef = useRef(false);
  const runSyncRef = useRef<(reason?: 'manual' | 'auto' | 'bootstrap') => Promise<void>>(async () => undefined);
  const scheduleSyncRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    let cancelled = false;
    Promise.all([loadHousehold(), loadFamilySession()])
      .then(([loaded, session]) => {
        if (cancelled) return;
        documentRef.current = loaded;
        setDocument(loaded);
        sessionRef.current = session;
        setFamilySession(session);
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    runSyncRef.current = async (reason: 'manual' | 'auto' | 'bootstrap' = 'auto') => {
      const session = sessionRef.current;
      if (!session) return;
      if (syncInFlightRef.current) return;
      syncInFlightRef.current = true;
      if (reason !== 'auto') setFamilySyncing(true);
      try {
        const local = withDeviceMember(documentRef.current, session);
        const result = await syncSharedHousehold({
          apiBaseUrl: session.apiBaseUrl,
          deviceId: session.deviceId,
          displayName: session.displayName,
          inviteCode: session.inviteCode,
          document: local,
        });
        documentRef.current = result.document;
        setDocument(result.document);
        await saveHousehold(result.document);
        const nextSession: FamilySession = {
          ...session,
          householdId: result.householdId,
          inviteCode: result.inviteCode,
          householdName: result.householdName,
          lastSyncedAt: new Date().toISOString(),
        };
        sessionRef.current = nextSession;
        setFamilySession(nextSession);
        await saveFamilySession(nextSession);
        setFamilyError(null);
      } catch (error) {
        setFamilyError(error instanceof Error ? error.message : '同步失败');
        if (reason === 'manual' || reason === 'bootstrap') throw error;
      } finally {
        syncInFlightRef.current = false;
        setFamilySyncing(false);
      }
    };

    scheduleSyncRef.current = () => {
      if (!sessionRef.current) return;
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
      syncTimerRef.current = setTimeout(() => {
        void runSyncRef.current('auto');
      }, 800);
    };
  }, []);

  const familyHouseholdId = familySession?.householdId ?? null;
  const familyInviteCode = familySession?.inviteCode ?? null;

  useEffect(() => {
    if (!ready || !familyHouseholdId || !familyInviteCode) return;
    const bootstrapTimer = setTimeout(() => {
      void runSyncRef.current('bootstrap').catch(() => undefined);
    }, 0);
    const interval = setInterval(() => {
      if (AppState.currentState === 'active') void runSyncRef.current('auto');
    }, 15000);
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') void runSyncRef.current('auto');
    });
    return () => {
      clearTimeout(bootstrapTimer);
      clearInterval(interval);
      sub.remove();
      if (syncTimerRef.current) clearTimeout(syncTimerRef.current);
    };
  }, [ready, familyHouseholdId, familyInviteCode]);

  const api = useMemo<HouseholdApi>(() => {
    const persistLocal = async (next: HouseholdDocument) => {
      documentRef.current = next;
      setDocument(next);
      await saveHousehold(next);
    };

    const persist = async (next: HouseholdDocument) => {
      await persistLocal(next);
      scheduleSyncRef.current();
    };

    return {
      ready,
      members: document.members.filter((member) => !member.deletedAt),
      orders: document.orders.filter((order) => !order.deletedAt),
      shoppingChecks: document.shoppingChecks,
      orderIntent,
      setOrderIntent,
      familySession,
      familySyncing,
      familyError,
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
      createFamilyShare: async ({ displayName, householdName, apiBaseUrl }) => {
        const trimmed = displayName.trim();
        if (!trimmed) throw new Error('写下你的名字');
        const deviceId = createDeviceId();
        const base = (apiBaseUrl?.trim() || defaultFamilyApiBaseUrl()).replace(/\/$/, '');
        const seeded = withDeviceMember(documentRef.current, { deviceId, displayName: trimmed });
        setFamilySyncing(true);
        try {
          const result = await createSharedHousehold({
            apiBaseUrl: base,
            deviceId,
            displayName: trimmed,
            householdName: householdName?.trim() || '我们家',
            document: seeded,
          });
          await persistLocal(result.document);
          const session: FamilySession = {
            deviceId,
            displayName: trimmed,
            householdId: result.householdId,
            inviteCode: result.inviteCode,
            householdName: result.householdName,
            apiBaseUrl: base,
            joinedAt: new Date().toISOString(),
            lastSyncedAt: new Date().toISOString(),
          };
          sessionRef.current = session;
          setFamilySession(session);
          await saveFamilySession(session);
          setFamilyError(null);
          return session;
        } catch (error) {
          const message = error instanceof Error ? error.message : '创建失败';
          setFamilyError(message);
          throw error;
        } finally {
          setFamilySyncing(false);
        }
      },
      joinFamilyShare: async ({ displayName, inviteCode, apiBaseUrl }) => {
        const trimmed = displayName.trim();
        const code = inviteCode.trim().toUpperCase();
        if (!trimmed) throw new Error('写下你的名字');
        if (!code) throw new Error('填写邀请码');
        const deviceId = createDeviceId();
        const base = (apiBaseUrl?.trim() || defaultFamilyApiBaseUrl()).replace(/\/$/, '');
        const seeded = withDeviceMember(documentRef.current, { deviceId, displayName: trimmed });
        setFamilySyncing(true);
        try {
          const result = await joinSharedHousehold({
            apiBaseUrl: base,
            deviceId,
            displayName: trimmed,
            inviteCode: code,
            document: seeded,
          });
          await persistLocal(result.document);
          const session: FamilySession = {
            deviceId,
            displayName: trimmed,
            householdId: result.householdId,
            inviteCode: result.inviteCode,
            householdName: result.householdName,
            apiBaseUrl: base,
            joinedAt: new Date().toISOString(),
            lastSyncedAt: new Date().toISOString(),
          };
          sessionRef.current = session;
          setFamilySession(session);
          await saveFamilySession(session);
          setFamilyError(null);
          return session;
        } catch (error) {
          const message = error instanceof Error ? error.message : '加入失败';
          setFamilyError(message);
          throw error;
        } finally {
          setFamilySyncing(false);
        }
      },
      leaveFamilyShare: async () => {
        sessionRef.current = null;
        setFamilySession(null);
        setFamilyError(null);
        await clearFamilySession();
      },
      syncFamilyNow: async () => {
        await runSyncRef.current('manual');
      },
    };
  }, [document, familyError, familySession, familySyncing, orderIntent, ready]);

  return <HouseholdContext.Provider value={api}>{children}</HouseholdContext.Provider>;
}

export function useHousehold(): HouseholdApi {
  const value = useContext(HouseholdContext);
  if (!value) throw new Error('useHousehold 必须用在 HouseholdProvider 里');
  return value;
}
