import { useEffect, useMemo } from 'react';

// Wraps window.Telegram.WebApp so the rest of the app never touches the
// global directly. Falls back gracefully when opened outside Telegram
// (e.g. during local development in a plain browser).
export function useTelegram() {
  const tg = typeof window !== 'undefined' ? window.Telegram?.WebApp : null;

  useEffect(() => {
    if (!tg) return;
    tg.ready();
    tg.expand();
  }, [tg]);

  const user = useMemo(() => tg?.initDataUnsafe?.user || null, [tg]);
  const initData = tg?.initData || '';

  const showBackButton = (onClick) => {
    if (!tg) return;
    tg.BackButton.show();
    tg.BackButton.onClick(onClick);
  };

  const hideBackButton = () => tg?.BackButton.hide();

  const haptic = (style = 'light') => tg?.HapticFeedback?.impactOccurred(style);

  const close = () => tg?.close();

  return { tg, user, initData, showBackButton, hideBackButton, haptic, close };
}

export default useTelegram;
