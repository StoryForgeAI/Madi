'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function FloatingPhone() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href="tel:+36308597515"
      className={`fixed bottom-6 right-5 z-50 md:hidden flex items-center gap-2.5 px-5 py-3.5 rounded-full shadow-2xl transition-all duration-500 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
      style={{ background: 'linear-gradient(135deg, #C9956A 0%, #A67850 100%)' }}
      aria-label="Hívás most"
    >
      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
        <Icon name="PhoneIcon" size={16} variant="solid" className="text-white" />
      </div>
      <span className="text-white font-semibold text-sm">Hívás most</span>
    </a>
  );
}