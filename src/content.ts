// Everything guests read on the site lives here.
// Edit, commit, and push to main to update the live page.

export interface WeddingEvent {
  label: string
  date: string
  location?: string
}

export interface Hotel {
  name: string
  area: string
  note: string
  mapUrl: string
}

export interface SiteContent {
  names: string
  lead: string
  photoAlt: string
  events: WeddingEvent[]
  note: string
  rsvp: { label: string; url: string }
  stay: { heading: string; intro: string; linkLabel: string; hotels: Hotel[] }
}

// Builds a Google Maps link from a plain search, e.g. "Cara Hotel Los Angeles".
const map = (search: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(search)}`

export const content: SiteContent = {
  names: 'Jess & Kathy',
  lead: 'are getting married',
  photoAlt: 'Jess and Kathy on the beach at dusk',
  events: [
    { label: 'Welcome party', date: 'March 18, 2027' },
    { label: 'Ceremony & reception', date: 'March 19, 2027', location: 'Descanso Gardens' },
  ],
  note: 'More details to come.',
  rsvp: {
    label: 'RSVP',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSfrWGsr7PeahjrNaB7Ew9JtQsZLWcTtw163108XhrFjM_4yig/viewform',
  },
  stay: {
    heading: 'Where to stay',
    intro: 'A few places we like, from closest-to-us to easiest-on-the-wallet.',
    linkLabel: 'View on map',
    hotels: [
      {
        name: 'Hotel Lucile',
        area: 'Silver Lake',
        note: 'The splurge. A short walk from our house and about 20 minutes’ drive to the venue.',
        mapUrl: map('Hotel Lucile, 1629 Griffith Park Blvd, Los Angeles, CA 90026'),
      },
      {
        name: 'Cara Hotel',
        area: 'Los Feliz',
        note: 'The nicest stay for the price. About 10 minutes’ drive from us and 25–30 to the venue.',
        mapUrl: map('Cara Hotel, 1730 N Western Ave, Los Angeles, CA 90027'),
      },
      {
        name: 'Hilton Los Angeles North/Glendale',
        area: 'Glendale',
        note: 'Affordable and convenient.',
        mapUrl: map('Hilton Los Angeles North/Glendale & Executive Meeting Ctr'),
      },
      {
        name: 'Hyatt Place Glendale',
        area: 'Glendale',
        note: 'Affordable and convenient.',
        mapUrl: map('Hyatt Place Glendale / Los Angeles'),
      },
      {
        name: 'Pasadena Hotel & Pool',
        area: 'Pasadena',
        note: 'Affordable, though the furthest from both the venue and us.',
        mapUrl: map('Pasadena Hotel & Pool, Pasadena, CA'),
      },
    ],
  },
}
