import { useCategoriesQuery } from './queries/useCategoriesQuery';
import { Category } from '@/types';

export function useCategories(): Category[] {
  const { data = [] } = useCategoriesQuery();
  return data;
}

export default useCategories;
