import React from 'react';
import Icon from '@/components/ui/AppIcon';

const reviews = [
{
  name: 'Kovács Réka',
  role: 'Visszatérő vendég',
  rating: 5,
  text: 'Detti vágta a hajam legutóbb és nagyon profin megcsinálta! Hozzám tényleg kötél idegek kellenek és ő ezt megugrotta — kedves, figyelmes, türelmes és ügyes lány! Mindenkinek csak ajánlani tudom!',
  date: '8 hónapja',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_14da91c34-1763294780479.png",
  avatarAlt: 'Smiling woman with brown hair, professional headshot on light background'
},
{
  name: 'Molnár Judit',
  role: 'Műköröm vendég',
  rating: 5,
  text: 'Modern környezet, kedves személyzet! Minden adott a szépüléshez — fodrászat, szolárium, műköröm, flabelos, pedikűr, massázs. Csak ajánlani tudom!',
  date: '9 éve',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c11f9ce7-1772095556595.png",
  avatarAlt: 'Happy woman with blonde hair, friendly smile, outdoor portrait'
},
{
  name: 'Tóth Borbála',
  role: 'Relaxáció csomag',
  rating: 5,
  text: 'Fantasztikus élmény volt! A masszázs után teljesen feltöltve mentem haza. A személyzet kedves, a környezet elegáns és tiszta. Biztosan visszajövök!',
  date: '3 hónapja',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1558a25b8-1772750122229.png",
  avatarAlt: 'Young woman with dark hair smiling warmly, studio portrait'
},
{
  name: 'Varga Eszter',
  role: 'Pedikűr vendég',
  rating: 5,
  text: 'Minden alkalommal elégedetten megyek haza. Profi szakemberek, prémium termékek, barátságos légkör. A legjobb szalon a kerületben!',
  date: '5 hónapja',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_11287cdb4-1772690426652.png",
  avatarAlt: 'Elegant woman with dark hair, professional portrait, warm smile'
},
{
  name: 'Nagy Éva',
  role: 'Rendszeres vendég',
  rating: 5,
  text: 'A párom szeret ide járni és engem is meggyőzött. Az infra trainer kezelés csodálatos, és az egész szalon hangulata nagyon kellemes és barátságos.',
  date: '1 éve',
  avatar: "https://images.unsplash.com/photo-1573497161374-439a30d308db",
  avatarAlt: 'Cheerful woman with glasses and curly hair, casual portrait'
}];


function StarRow({ rating }: {rating: number;}) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) =>
      <svg
        key={s}
        className={`w-4 h-4 ${s <= rating ? 'star-filled' : 'text-gray-200'}`}
        fill="currentColor"
        viewBox="0 0 20 20">

          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )}
    </div>);

}

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 md:py-24 overflow-hidden" style={{ background: 'var(--secondary)' }}>
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
          <div>
            <span className="section-label mb-3">Vendégeink mondják</span>
            <h2 className="font-display font-semibold text-deep-brown mt-3" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', lineHeight: 1.1 }}>
              Amit <span className="text-champagne italic">ők mondanak</span> rólunk
            </h2>
          </div>
          {/* Summary */}
          <div className="glass-card rounded-2xl px-6 py-4 flex items-center gap-5 shadow-sm">
            <div className="text-center">
              <p className="font-display font-bold text-4xl text-champagne leading-none">4.8</p>
              <StarRow rating={5} />
              <p className="text-xs text-mid-brown mt-1">121 vélemény</p>
            </div>
            <div className="h-12 w-px bg-border" />
            <div className="space-y-1">
              {[5, 4, 3].map((stars, i) =>
              <div key={stars} className="flex items-center gap-2">
                  <span className="text-xs text-mid-brown w-2">{stars}</span>
                  <div className="w-20 h-1.5 rounded-full bg-border overflow-hidden">
                    <div
                    className="h-full rounded-full bg-champagne"
                    style={{ width: `${[90, 7, 3][i]}%` }} />

                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Horizontal scroll */}
        <div className="flex overflow-x-auto gap-5 pb-4 no-scrollbar snap-x snap-mandatory -mx-5 px-5 reveal reveal-delay-1">
          {reviews.map((review) =>
          <div
            key={review.name}
            className="min-w-[300px] sm:min-w-[360px] glass-card rounded-2xl p-6 snap-center hover:shadow-lg transition-all duration-300 flex-shrink-0">

              {/* Quote icon */}
              <div className="text-champagne/40 mb-3">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-mid-brown font-light italic leading-relaxed text-sm mb-5">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                    <img
                    src={review.avatar}
                    alt={review.avatarAlt}
                    className="w-full h-full object-cover"
                    loading="lazy" />

                  </div>
                  <div>
                    <p className="font-semibold text-deep-brown text-sm">{review.name}</p>
                    <p className="text-xs text-mid-brown">{review.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <StarRow rating={review.rating} />
                  <p className="text-xs text-mid-brown mt-1">{review.date}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Google CTA */}
        <div className="text-center mt-8 reveal reveal-delay-2">
          <a
            href="https://g.co/kgs/madiszepsegszalon"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex">

            <Icon name="StarIcon" size={16} variant="outline" className="text-champagne" />
            Összes vélemény megtekintése Google-on
          </a>
        </div>
      </div>
    </section>);

}