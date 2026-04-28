import React from 'react';
import Icon from '@/components/ui/AppIcon';

const hours = [
  { day: 'Hétfő – Péntek', time: 'Kérjük hívjon az aktuális nyitvatartásért' },
  { day: 'Szombat', time: '+36 30 859 7515' },
  { day: 'Vasárnap', time: 'Zárva' },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-5">
        <div className="text-center mb-12 reveal">
          <span className="section-label mb-3 justify-center">Kapcsolat</span>
          <h2 className="font-display font-semibold text-deep-brown mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Látogass el <span className="text-champagne italic">hozzánk</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Info cards */}
          <div className="space-y-4 reveal">
            {/* Phone */}
            <div className="glass-card rounded-2xl p-6 flex items-center gap-5 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-champagne/15 flex items-center justify-center flex-shrink-0">
                <Icon name="PhoneIcon" size={22} variant="outline" className="text-champagne" />
              </div>
              <div>
                <p className="text-xs font-semibold text-mid-brown uppercase tracking-wider mb-1">Telefon</p>
                <a href="tel:+36308597515" className="font-display font-semibold text-deep-brown text-xl hover:text-champagne transition-colors">
                  +36 30 859 7515
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="glass-card rounded-2xl p-6 flex items-center gap-5 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-champagne/15 flex items-center justify-center flex-shrink-0">
                <Icon name="MapPinIcon" size={22} variant="outline" className="text-champagne" />
              </div>
              <div>
                <p className="text-xs font-semibold text-mid-brown uppercase tracking-wider mb-1">Cím</p>
                <p className="font-semibold text-deep-brown">Mádi u. 175, 1108 Budapest</p>
                <p className="text-sm text-mid-brown">X. kerület, Kőbánya</p>
              </div>
            </div>

            {/* Facebook */}
            <div className="glass-card rounded-2xl p-6 flex items-center gap-5 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-champagne/15 flex items-center justify-center flex-shrink-0">
                <Icon name="GlobeAltIcon" size={22} variant="outline" className="text-champagne" />
              </div>
              <div>
                <p className="text-xs font-semibold text-mid-brown uppercase tracking-wider mb-1">Facebook</p>
                <a
                  href="https://facebook.com/madiszalon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-deep-brown hover:text-champagne transition-colors"
                >
                  facebook.com/madiszalon
                </a>
                <p className="text-xs text-mid-brown">1 048 kedvelés · 241 bejelentkezés</p>
              </div>
            </div>

            {/* Hours */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-champagne/15 flex items-center justify-center flex-shrink-0">
                  <Icon name="ClockIcon" size={22} variant="outline" className="text-champagne" />
                </div>
                <p className="font-semibold text-deep-brown">Nyitvatartás</p>
              </div>
              <div className="space-y-2">
                {hours?.map((h) => (
                  <div key={h?.day} className="flex justify-between items-center text-sm">
                    <span className="text-mid-brown font-medium">{h?.day}</span>
                    <span className="text-deep-brown font-semibold text-xs">{h?.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="reveal reveal-delay-2 space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg h-80 lg:h-[420px] bg-muted relative">
              <iframe
                title="Mádi Szépségszalon helyszín"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2697.8!2d19.1700!3d47.4700!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4741dc3b5b5b5b5b%3A0x0!2zTcOhZGkgdS4gMTc1LCBCdWRhcGVzdCwgMTEwOA!5e0!3m2!1shu!2shu!4v1714300000000!5m2!1shu!2shu"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* CTA card */}
            <div
              className="rounded-2xl p-6 text-center"
              style={{ background: 'linear-gradient(135deg, var(--champagne) 0%, var(--champagne-dark) 100%)' }}
            >
              <p className="font-display font-semibold text-white text-xl mb-1">Mádi Szépségszalon</p>
              <p className="text-white/80 text-sm mb-4">Modern környezet és közvetlen személyzet</p>
              <a
                href="tel:+36308597515"
                className="inline-flex items-center gap-2 bg-white text-champagne font-semibold text-sm px-6 py-3 rounded-full hover:bg-white/90 transition-all"
              >
                <Icon name="PhoneIcon" size={16} variant="solid" />
                Hívás most
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}