import { useState, useCallback } from 'react';
import { getCookie, setCookie, deleteCookie } from '@/utils/cookies';

export function useCookie(key: string) {
  const [value, setValue] = useState<string | null>(() => {
    return getCookie(key);
  });

  const updateCookie = useCallback((val: string, days?: number) => {
    setCookie(key, val, days);
    setValue(val);
  }, [key]);

  const removeCookie = useCallback(() => {
    deleteCookie(key);
    setValue(null);
  }, [key]);

  return [value, updateCookie, removeCookie] as const;
}
export default useCookie;
