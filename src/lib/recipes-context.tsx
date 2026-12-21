import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { builtinRecipes } from '@/data/recipes';
import type { RecipeInput, RecipeWithMeta, UserRecipe } from '@/data/types';

import { loadUserRecipes, saveUserRecipes } from './storage';

type RecipesApi = {
  recipes: RecipeWithMeta[];
  ready: boolean;
  getRecipe: (id: string) => RecipeWithMeta | undefined;
  addRecipe: (input: RecipeInput) => Promise<RecipeWithMeta>;
  updateRecipe: (id: string, input: RecipeInput) => Promise<void>;
  deleteRecipe: (id: string) => Promise<void>;
};

const RecipesContext = createContext<RecipesApi | null>(null);

function createId(): string {
  return `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function compareRecipes(a: RecipeWithMeta, b: RecipeWithMeta): number {
  if (a.origin !== b.origin) return a.origin === 'user' ? -1 : 1;
  if (a.origin === 'user' && b.origin === 'user') {
    return (b.updatedAt ?? '').localeCompare(a.updatedAt ?? '');
  }
  return a.name.localeCompare(b.name, 'zh-Hans-CN');
}

export function mergeRecipes(builtin: readonly RecipeWithMeta[], user: readonly UserRecipe[]): RecipeWithMeta[] {
  const byId = new Map<string, RecipeWithMeta>();
  for (const recipe of builtin) byId.set(recipe.id, recipe);
  for (const recipe of user) byId.set(recipe.id, { ...recipe, origin: 'user' });
  return [...byId.values()].sort(compareRecipes);
}

export function RecipesProvider({ children }: { children: ReactNode }) {
  const [userRecipes, setUserRecipes] = useState<UserRecipe[]>([]);
  const [ready, setReady] = useState(false);
  const userRef = useRef<UserRecipe[]>([]);

  useEffect(() => {
    let cancelled = false;
    loadUserRecipes()
      .then((loaded) => {
        if (cancelled) return;
        userRef.current = loaded;
        setUserRecipes(loaded);
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const recipes = useMemo(() => {
    const builtin: RecipeWithMeta[] = builtinRecipes.map((recipe) => ({ ...recipe, origin: 'builtin' }));
    return mergeRecipes(builtin, userRecipes);
  }, [userRecipes]);

  const api = useMemo<RecipesApi>(() => {
    const persist = async (next: UserRecipe[]) => {
      userRef.current = next;
      setUserRecipes(next);
      await saveUserRecipes(next);
    };

    return {
      recipes,
      ready,
      getRecipe: (id: string) => recipes.find((recipe) => recipe.id === id),
      addRecipe: async (input: RecipeInput) => {
        const now = new Date().toISOString();
        const recipe: UserRecipe = { ...input, id: createId(), createdAt: now, updatedAt: now };
        await persist([...userRef.current, recipe]);
        return { ...recipe, origin: 'user' };
      },
      updateRecipe: async (id: string, input: RecipeInput) => {
        const now = new Date().toISOString();
        const existing = userRef.current.find((recipe) => recipe.id === id);
        const nextRecipe: UserRecipe = {
          ...input,
          id,
          createdAt: existing?.createdAt ?? now,
          updatedAt: now,
        };
        const without = userRef.current.filter((recipe) => recipe.id !== id);
        await persist([...without, nextRecipe]);
      },
      deleteRecipe: async (id: string) => {
        await persist(userRef.current.filter((recipe) => recipe.id !== id));
      },
    };
  }, [recipes, ready]);

  return <RecipesContext.Provider value={api}>{children}</RecipesContext.Provider>;
}

export function useRecipes(): RecipesApi {
  const value = useContext(RecipesContext);
  if (!value) throw new Error('useRecipes 必须用在 RecipesProvider 里');
  return value;
}
