'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function RouteProgressBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    setVisible(true);
    setWidth(35);
    const t1 = setTimeout(() => setWidth(82), 90);
    const t2 = setTimeout(() => setWidth(100), 260);
    const t3 = setTimeout(() => {
      setVisible(false);
      setWidth(0);
    }, 450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none">
      <div
        className="h-full jc-shimmer-bar transition-all duration-200 ease-out shadow-[0_0_10px_rgba(107,33,214,0.6)]"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}
