'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  const blobRef1 = useRef<HTMLDivElement>(null);
  const blobRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      if (blobRef1.current) {
        blobRef1.current.style.transform = `translate(${x * 0.6}px, ${y * 0.6}px)`;
      }
      if (blobRef2.current) {
        blobRef2.current.style.transform = `translate(${-x * 0.4}px, ${-y * 0.4}px)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16"
      style={{ background: 'linear-gradient(160deg, #FBF8F5 0%, #F5EDE5 50%, #FBF8F5 100%)' }}>

      {/* Atmospheric blobs */}
      <div
        ref={blobRef1}
        className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none transition-transform duration-700"
        style={{
          background: 'radial-gradient(circle, rgba(232,196,176,0.45) 0%, transparent 70%)',
          filter: 'blur(60px)'
        }} />

      <div
        ref={blobRef2}
        className="absolute -bottom-10 -right-10 w-[600px] h-[600px] rounded-full pointer-events-none transition-transform duration-700"
        style={{
          background: 'radial-gradient(circle, rgba(201,149,106,0.3) 0%, transparent 70%)',
          filter: 'blur(80px)'
        }} />

      <div
        className="absolute top-1/3 left-1/2 w-[400px] h-[400px] rounded-full pointer-events-none animate-blob"
        style={{
          background: 'radial-gradient(circle, rgba(244,213,200,0.35) 0%, transparent 65%)',
          filter: 'blur(50px)',
          transform: 'translateX(-50%)'
        }} />


      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-7 text-center lg:text-left">
            {/* Rating badge */}
            <div className="animate-fade-up inline-flex items-center gap-3 glass-card px-4 py-2.5 rounded-full shadow-sm mx-auto lg:mx-0">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) =>
                <svg key={s} className="w-3.5 h-3.5 star-filled" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                )}
              </div>
              <span className="text-xs font-bold text-champagne">4.8 / 5</span>
              <span className="text-xs text-mid-brown font-medium">121 Google értékelés</span>
            </div>

            {/* Headline */}
            <div className="animate-fade-up-delay-1">
              <h1 className="font-display font-semibold leading-[0.9] tracking-tight text-deep-brown">
                <span
                  className="block"
                  style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}>

                  Luxury
                </span>
                <span
                  className="block text-outline-champagne"
                  style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}>

                  Beauty
                </span>
                <span
                  className="block text-champagne italic"
                  style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}>

                  Experience
                </span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="animate-fade-up-delay-2 text-base md:text-lg text-mid-brown font-light leading-relaxed max-w-md mx-auto lg:mx-0">
              Hajápolás, műköröm, massázs, szolárium, pedikűr, testformálás és teljes szépségápolás — egy modern szalonban.
            </p>

            {/* CTAs */}
            <div className="animate-fade-up-delay-3 flex flex-wrap items-center gap-3 justify-center lg:justify-start">
              <a href="#contact" className="btn-primary">
                <Icon name="CalendarDaysIcon" size={17} variant="outline" />
                Időpontfoglalás
              </a>
              <a href="tel:+36308597515" className="btn-outline">
                <Icon name="PhoneIcon" size={17} variant="outline" />
                Hívás most
              </a>
            </div>

            {/* Trust badges */}
            <div className="animate-fade-up-delay-3 flex flex-wrap items-center gap-4 justify-center lg:justify-start pt-2">
              {[
              { icon: 'ShieldCheckIcon', text: 'Prémium termékek' },
              { icon: 'SparklesIcon', text: 'Professzionális csapat' },
              { icon: 'HeartIcon', text: '121 elégedett vendég' }].
              map((b) =>
              <div key={b.text} className="flex items-center gap-1.5 text-xs text-mid-brown font-medium">
                  <Icon name={b.icon as any} size={14} variant="outline" className="text-champagne" />
                  {b.text}
                </div>
              )}
            </div>
          </div>

          {/* Right: Arch image composition */}
          <div className="relative flex justify-center items-end h-[480px] lg:h-[580px]">
            {/* Main arch image */}
            <div className="relative mask-arch overflow-hidden shadow-2xl z-10 w-64 sm:w-72 lg:w-80 h-[420px] lg:h-[500px]">
              <AppImage
                src="https://images.unsplash.com/photo-1633681117637-6ee57a2160d5"
                alt="Elegant salon interior with warm lighting, champagne and beige tones, professional styling chairs"
                fill
                className="object-cover"
                priority />

              {/* Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>

            {/* Floating glass card: rating */}
            <div className="absolute -left-4 top-16 glass-card rounded-2xl p-4 shadow-lg z-20 animate-float hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-champagne/20 flex items-center justify-center">
                  <Icon name="StarIcon" size={20} variant="solid" className="text-champagne" />
                </div>
                <div>
                  <p className="font-display font-semibold text-xl text-deep-brown leading-none">4.8</p>
                  <p className="text-xs text-mid-brown">Google Rating</p>
                </div>
              </div>
            </div>

            {/* Floating glass card: services */}
            <div className="absolute -right-2 bottom-20 glass-card rounded-2xl p-4 shadow-lg z-20 animate-float-delayed hidden sm:block">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
                <span className="text-xs font-semibold text-mid-brown uppercase tracking-wide">9 Szolgáltatás</span>
              </div>
              <p className="text-sm font-display text-deep-brown font-medium">Minden igényre</p>
            </div>

            {/* Spinning circular text */}
            <div className="absolute -bottom-4 left-0 z-20 animate-spin-slow w-24 h-24 hidden md:block">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <path id="heroCircle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                </defs>
                <text className="fill-champagne" style={{ fontSize: '10.5px', fontFamily: 'var(--font-dm-sans)', fontWeight: 600, letterSpacing: '0.18em', fill: 'var(--champagne)' }}>
                  <textPath href="#heroCircle">
                    SZÉPSÉG • ELEGANCIA • RELAXÁCIÓ •
                  </textPath>
                </text>
              </svg>
            </div>

            {/* Small secondary image */}
            <div className="absolute top-0 right-0 w-28 h-36 rounded-2xl overflow-hidden shadow-lg z-20 hidden lg:block">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_19ff22ea0-1772690996045.png"
                alt="Close-up of nail art with champagne-colored gel polish, elegant manicure"
                fill
                className="object-cover" />

            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 md:h-20" xmlns="http://www.w3.org/2000/svg">
          <path
            fill="var(--secondary)"
            fillOpacity="0.6"
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,20 1440,40 L1440,80 L0,80 Z" />

          <path
            fill="var(--secondary)"
            fillOpacity="1"
            d="M0,60 C360,20 720,80 1080,50 C1260,35 1380,65 1440,60 L1440,80 L0,80 Z" />

        </svg>
      </div>
    </section>);

}