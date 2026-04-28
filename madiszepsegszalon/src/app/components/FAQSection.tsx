'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const faqs = [
  {
    q: 'Hogyan foglalhatok időpontot?',
    a: 'Időpontot foglalhatsz telefonon (+36 30 859 7515), Facebookon (facebook.com/madiszalon), vagy személyesen a szalonban. Igyekszünk rugalmas időpontokat biztosítani.',
  },
  {
    q: 'Milyen termékeket használtok?',
    a: 'Kizárólag prémium, bevált márkák termékeit alkalmazzuk — a hajkezeléstől a köröm gélen át a kozmetikai készítményekig. Vendégeink bőre és haja a legjobb kezekben van.',
  },
  {
    q: 'Van-e parkolási lehetőség a szalon közelében?',
    a: 'Igen, a Mádi utca 175 szám közelében ingyenes utcai parkolás érhető el. Tömegközlekedéssel is könnyen megközelíthető vagyunk Budapest X. kerületéből.',
  },
  {
    q: 'Mi az Infra Trainer kezelés?',
    a: 'Az Infra Trainer egy infravörös sugárzást alkalmazó testedzési módszer, amely segít az anyagcserét felgyorsítani, a zsírégetést fokozni, és az izmokat tónusban tartani — mindezt kényelmes, relaxált körülmények között.',
  },
  {
    q: 'Szükséges-e előzetes bejelentkezés?',
    a: 'Előzetes bejelentkezés ajánlott, különösen hétvégén és ünnepnapokon. Ez biztosítja, hogy a számodra megfelelő időpontban tudjunk fogadni és teljes figyelmet szenteljünk neked.',
  },
  {
    q: 'Milyen nyitvatartással működtök?',
    a: 'Nyitvatartási időnkért kérjük, hívj minket a +36 30 859 7515 számon, vagy nézd meg aktuális időpontjainkat Facebook oldalunkon.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-24" style={{ background: 'var(--secondary)' }}>
      <div className="max-w-4xl mx-auto px-5">
        <div className="text-center mb-12 reveal">
          <span className="section-label mb-3 justify-center">GYIK</span>
          <h2 className="font-display font-semibold text-deep-brown mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Gyakran ismételt <span className="text-champagne italic">kérdések</span>
          </h2>
        </div>

        <div className="space-y-3 reveal reveal-delay-1">
          {faqs?.map((faq, i) => (
            <div
              key={i}
              className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === i ? 'shadow-md' : 'hover:shadow-sm'}`}
            >
              <button
                className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span className="font-semibold text-deep-brown text-sm md:text-base">{faq?.q}</span>
                <span
                  className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIndex === i ? 'bg-champagne text-white rotate-180' : 'bg-muted text-mid-brown'
                  }`}
                >
                  <Icon name="ChevronDownIcon" size={14} variant="outline" />
                </span>
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 md:px-6 md:pb-6 pt-0">
                  <div className="h-px bg-border mb-4" />
                  <p className="text-mid-brown font-light text-sm leading-relaxed">{faq?.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}