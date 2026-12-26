import { useMemo } from 'react'
import couple1600 from './assets/couple-1600.jpg'
import couple800 from './assets/couple-800.jpg'
import { content, type SiteContent } from './content'
import PlacesMap, { type Pin } from './PlacesMap'

function pinsFor(site: SiteContent): Pin[] {
  const pins: Pin[] = []
  for (const event of site.events) {
    if (event.pin) {
      pins.push({ kind: 'wedding', name: event.label, detail: event.location, lat: event.pin.lat, lng: event.pin.lng, url: event.pin.mapUrl })
    }
  }
  if (site.map.home) pins.push({ kind: 'home', ...site.map.home })
  for (const hotel of site.stay.hotels) {
    pins.push({ kind: 'hotel', name: hotel.name, detail: hotel.area, lat: hotel.lat, lng: hotel.lng, url: hotel.mapUrl })
  }
  return pins
}

function App({ site = content }: { site?: SiteContent }) {
  const pins = useMemo(() => pinsFor(site), [site])
  return (
    <div className="mx-auto min-h-svh max-w-xl bg-paper pb-16 text-center font-serif text-xl text-navy md:max-w-2xl md:pb-24 md:text-2xl">
      <header>
        <img
          src={couple1600}
          srcSet={`${couple800} 800w, ${couple1600} 1600w`}
          sizes="(min-width: 48rem) 42rem, (min-width: 36rem) 36rem, 100vw"
          width={1600}
          height={1200}
          alt={site.photoAlt}
          className="aspect-4/3 w-full object-cover"
        />
        <h1 className="mt-8 font-script text-[clamp(2.75rem,13vw,5rem)] leading-tight whitespace-nowrap">
          {site.names}
        </h1>
        <p className="text-2xl italic md:text-3xl">{site.lead}</p>
      </header>

      <main className="px-6">
        <div className="mx-auto my-7 h-px w-12 bg-blush" />

        <ul aria-label="Events" className="space-y-6">
          {site.events.map((event) => (
            <li key={event.label}>
              <span className="block text-sm tracking-[0.18em] uppercase md:text-base">{event.label}</span>
              <span className="block text-2xl font-medium md:text-3xl">{event.date}</span>
              {event.location && <span className="block">{event.location}</span>}
            </li>
          ))}
        </ul>

        <p className="mt-6 italic opacity-80">{site.note}</p>

        <a
          href={site.rsvp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-xs bg-navy px-10 py-3 text-lg tracking-[0.2em] text-paper uppercase transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
        >
          {site.rsvp.label}
        </a>

        <section aria-labelledby="attire-heading" className="mt-16 md:mt-20">
          <div className="mx-auto mb-7 h-px w-12 bg-blush" />
          <h2 id="attire-heading" className="text-sm tracking-[0.18em] uppercase md:text-base">
            {site.attire.heading}
          </h2>
          <p className="mt-2 text-2xl font-medium md:text-3xl">{site.attire.lead}</p>
          {site.attire.paragraphs.map((text) => (
            <p key={text} className="mx-auto mt-4 max-w-md leading-snug">
              {text}
            </p>
          ))}
        </section>

        <section aria-labelledby="stay-heading" className="mt-16 md:mt-20">
          <div className="mx-auto mb-7 h-px w-12 bg-blush" />
          <h2 id="stay-heading" className="text-sm tracking-[0.18em] uppercase md:text-base">
            {site.stay.heading}
          </h2>
          <p className="mx-auto mt-2 max-w-md italic opacity-80">{site.stay.intro}</p>

          <PlacesMap pins={pins} label={site.map.label} linkLabel={site.map.directionsLabel} legend={site.map.legend} />

          <ul aria-label={site.stay.heading} className="mt-8 space-y-8">
            {site.stay.hotels.map((hotel) => (
              <li key={hotel.name}>
                <span className="block text-2xl font-medium md:text-3xl">{hotel.name}</span>
                <span className="mt-1 block text-xs tracking-[0.18em] text-blush-deep uppercase md:text-sm">
                  {hotel.area}
                </span>
                <span className="mx-auto mt-2 block max-w-sm leading-snug">{hotel.note}</span>
                <span className="mt-2 flex items-baseline justify-center gap-4">
                  <a
                    href={hotel.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.stay.websiteLabel}: ${hotel.name}`}
                    className="text-base italic underline decoration-blush decoration-1 underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy md:text-lg"
                  >
                    {site.stay.websiteLabel} <span aria-hidden="true">→</span>
                  </a>
                  <span aria-hidden="true" className="text-blush">·</span>
                  <a
                    href={hotel.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.stay.linkLabel}: ${hotel.name}`}
                    className="text-base italic underline decoration-blush decoration-1 underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy md:text-lg"
                  >
                    {site.stay.linkLabel}
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}

export default App
