// Everything guests read on the site lives here.
// Edit, commit, and push to main to update the live page.

export interface WeddingEvent {
  label: string
  date: string
  location?: string
  // Where the marker goes on the map, and the link its popup opens.
  pin?: { lat: number; lng: number; mapUrl: string }
}

export interface Hotel {
  name: string
  area: string
  note: string
  website: string
  mapUrl: string
  lat: number
  lng: number
}

export interface SiteContent {
  names: string
  lead: string
  photoAlt: string
  events: WeddingEvent[]
  note: string
  rsvp: { label: string; url: string }
  attire: { heading: string; lead: string; paragraphs: string[] }
  stay: { heading: string; intro: string; websiteLabel: string; linkLabel: string; hotels: Hotel[] }
  map: {
    label: string
    directionsLabel: string
    legend: { wedding: string; hotel: string; home: string }
    // A rough marker for our neighborhood. Never put the real address here:
    // the site and its code are public.
    home?: { name: string; detail: string; lat: number; lng: number }
  }
}

// Builds a Google Maps link from a plain search, e.g. "Cara Hotel Los Angeles".
const map = (search: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(search)}`

export const content: SiteContent = {
  names: 'Jess & Kathy',
  lead: 'are getting married',
  photoAlt: 'Jess and Kathy on the beach at dusk',
  events: [
    {
      label: 'Welcome party',
      date: 'March 18, 2027',
      location: '3406 Manitou Ave, Los Angeles',
      pin: { lat: 34.0720026, lng: -118.2051431, mapUrl: map('3406 Manitou Ave, Los Angeles, CA') },
    },
    {
      label: 'Ceremony',
      date: 'March 19, 2027',
      location: 'Descanso Gardens',
      pin: { lat: 34.2014521, lng: -118.2120856, mapUrl: map('Descanso Gardens, La Cañada Flintridge, CA') },
    },
    {
      label: 'Reception',
      date: 'March 19, 2027',
      location: 'De La Nonna',
      pin: { lat: 34.0450481, lng: -118.237588, mapUrl: map('De La Nonna, Los Angeles, CA') },
    },
  ],
  note: 'More details to come.',
  rsvp: {
    label: 'RSVP',
    url: 'https://docs.google.com/forms/d/e/1FAIpQLSfrWGsr7PeahjrNaB7Ew9JtQsZLWcTtw163108XhrFjM_4yig/viewform',
  },
  attire: {
    heading: 'What should I wear?',
    lead: 'Semi-formal',
    paragraphs: [
      'We invite you to feel inspired by our garden wedding and the beautiful camellia and azalea blooms that will be our backdrop. You’re encouraged to wear bright colors and florals. However, wear what makes you happy!',
      'The weather could be sunny and 90 degrees or cold and rainy, so bring layers and an umbrella.',
    ],
  },
  stay: {
    heading: 'Where to stay',
    intro: 'A few places we like, from closest-to-us to easiest-on-the-wallet.',
    websiteLabel: 'Website',
    linkLabel: 'Map',
    hotels: [
      {
        name: 'Hotel Lucile',
        area: 'Silver Lake',
        note: 'The splurge. A short walk from our house and about 20 minutes’ drive to the venue.',
        website: 'https://www.hotellucile.com/',
        mapUrl: map('Hotel Lucile, 1629 Griffith Park Blvd, Los Angeles, CA 90026'),
        lat: 34.0915873,
        lng: -118.2778692,
      },
      {
        name: 'Cara Hotel',
        area: 'Los Feliz',
        note: 'The nicest stay for the price. About 10 minutes’ drive from us and 25–30 to the venue.',
        website: 'https://www.carahotel.com/',
        mapUrl: map('Cara Hotel, 1730 N Western Ave, Los Angeles, CA 90027'),
        lat: 34.1030628,
        lng: -118.3091688,
      },
      {
        name: 'Hilton Los Angeles North/Glendale',
        area: 'Glendale',
        note: 'Affordable and convenient.',
        website: 'https://www.hilton.com/en/hotels/burhghf-hilton-los-angeles-north-glendale-and-executive-meeting-ctr/',
        mapUrl: map('Hilton Los Angeles North/Glendale & Executive Meeting Ctr'),
        lat: 34.159233,
        lng: -118.256323,
      },
      {
        name: 'Hyatt Place Glendale',
        area: 'Glendale',
        note: 'Affordable and convenient.',
        website: 'https://www.hyatt.com/hyatt-place/en-US/laxzg-hyatt-place-glendale-los-angeles',
        mapUrl: map('Hyatt Place Glendale / Los Angeles'),
        lat: 34.148276,
        lng: -118.2574685,
      },
      {
        name: 'Pasadena Hotel & Pool',
        area: 'Pasadena',
        note: 'Affordable, though the furthest from both the venue and us.',
        website: 'https://www.pasadenahotel.com/',
        mapUrl: map('Pasadena Hotel & Pool, Pasadena, CA'),
        lat: 34.1454586,
        lng: -118.1315026,
      },
    ],
  },
  map: {
    label: 'Map of the wedding places and hotels',
    directionsLabel: 'View on map',
    legend: { wedding: 'Wedding', hotel: 'Hotels', home: 'Us' },
    home: { name: 'Jess & Kathy', detail: 'Silver Lake', lat: 34.096, lng: -118.2745 },
  },
}
