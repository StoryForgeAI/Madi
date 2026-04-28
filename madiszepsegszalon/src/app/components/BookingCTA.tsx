import React from 'react';
import Icon from '@/components/ui/AppIcon';

export default function BookingCTA() {
  return (
    <section
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #2C1A0E 0%, #4A2C1A 40%, #C9956A 100%)',
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(232,196,176,0.2) 0%, transparent 70%)', filter: 'blur(50px)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(201,149,106,0.25) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 mb-8 reveal">
          <span className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
          <span className="text-xs font-semibold text-champagne uppercase tracking-widest">Időpontfoglalás</span>
        </div>

        <h2 className="font-display font-semibold text-white mb-5 reveal reveal-delay-1" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.05 }}>
          Készen állsz arra, hogy<br />
          <span className="text-champagne italic">gyönyörűnek érezd magad?</span>
        </h2>
        <p className="text-white/70 font-light text-base md:text-lg max-w-xl mx-auto mb-10 reveal reveal-delay-2">
          Foglald le időpontodat még ma és élvezd a prémium szépségápolást Budapest X. kerületében.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 reveal reveal-delay-3">
          <a
            href="tel:+36308597515"
            className="flex items-center gap-2.5 px-8 py-4 rounded-full bg-champagne text-white font-semibold text-sm tracking-wide transition-all duration-300 hover:bg-champagne-dark hover:shadow-2xl hover:-translate-y-1"
          >
            <Icon name="PhoneIcon" size={18} variant="solid" />
            Hívás: +36 30 859 7515
          </a>
          <a
            href="https://facebook.com/madiszalon"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-8 py-4 rounded-full border-2 border-white/30 text-white font-semibold text-sm tracking-wide transition-all duration-300 hover:bg-white/10 hover:-translate-y-1"
          >
            <Icon name="CalendarDaysIcon" size={18} variant="outline" />
            Facebook foglalás
          </a>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12 reveal reveal-delay-4">
          {[
            { icon: 'ShieldCheckIcon', text: 'Biztonságos foglalás' },
            { icon: 'ClockIcon', text: 'Rugalmas időpontok' },
            { icon: 'StarIcon', text: '4.8★ értékelt szalon' },
          ].map((b) => (
            <div key={b.text} className="flex items-center gap-2 text-white/60 text-xs font-medium">
              <Icon name={b.icon as any} size={14} variant="outline" className="text-champagne" />
              {b.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}