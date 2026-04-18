import { useEffect } from 'react';
import { useAuthStore } from '@entities/user/store';
import { usePetStore } from '@entities/pet/store';
import { useChatStore } from '@entities/chat/store';

export function useAppInit() {
  const isReady = useAuthStore((s) => s.isReady);

  useEffect(() => {
    useAuthStore.getState().init();
    usePetStore.getState().init();
  }, []);

  useEffect(() => {
    if (isReady) {
      useChatStore.getState().init();
    }
  }, [isReady]);
}
