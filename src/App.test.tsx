import { readFileSync } from 'node:fs'
import { render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'
import { content, type SiteContent } from './content'

// The page tests use their own wording, so editing src/content.ts never
// breaks them. The checks on the real content are at the bottom.
const sample: SiteContent = {
  names: 'Ada & Grace',
  lead: 'are throwing a party',
  photoAlt: 'Ada and Grace laughing',
  events: [
    { label: 'Picnic', date: 'June 1, 2030' },
    {
      label: 'Dinner',
      date: 'June 2, 2030',
      location: 'The Old Mill',
      pin: { lat: 51.5, lng: -0.1, mapUrl: 'https://example.com/mill' },
    },
  ],
  note: 'Bring a sweater.',
  rsvp: { label: 'Reply', url: 'https://example.com/form' },
  attire: { heading: 'What to put on', lead: 'Fancy-ish', paragraphs: ['Wear a hat.', 'Bring a coat.'] },
  stay: {
    heading: 'Places to sleep',
    intro: 'Three inns we like.',
    websiteLabel: 'Site',
    linkLabel: 'Show map',
    hotels: [
      { name: 'The Fox', area: 'Old Town', note: 'Fancy and close.', website: 'https://fox.example.com', mapUrl: 'https://example.com/fox', lat: 51.51, lng: -0.12 },
      { name: 'The Hen', area: 'Riverside', note: 'Cheap and cheerful.', website: 'https://hen.example.com', mapUrl: 'https://example.com/hen', lat: 51.52, lng: -0.09 },
    ],
  },
  map: {
    label: 'Map of everything',
    directionsLabel: 'Directions',
    legend: { wedding: 'Party', hotel: 'Inns', home: 'Hosts' },
    home: { name: 'Ada & Grace', detail: 'Hilltop', lat: 51.49, lng: -0.11 },
  },
}

const eventItems = () => within(screen.getByRole('list', { name: 'Events' })).getAllByRole('listitem')

test('header shows the names and lead, without dates or venue', () => {
  render(<App site={sample} />)
  const header = screen.getByRole('banner')
  expect(within(header).getByRole('heading', { level: 1 })).toHaveTextContent('Ada & Grace')
  expect(within(header).getByText('are throwing a party')).toBeInTheDocument()
  expect(header).not.toHaveTextContent('June')
  expect(header).not.toHaveTextContent('The Old Mill')
})

test('lists each event once with its date and location', () => {
  render(<App site={sample} />)
  const items = eventItems()
  expect(items).toHaveLength(2)
  expect(items[0]).toHaveTextContent('Picnic')
  expect(items[0]).toHaveTextContent('June 1, 2030')
  expect(items[1]).toHaveTextContent('Dinner')
  expect(items[1]).toHaveTextContent('June 2, 2030')
  expect(items[1]).toHaveTextContent('The Old Mill')
})

test('an event without a location renders only its label and date', () => {
  render(<App site={sample} />)
  const [picnic, dinner] = eventItems()
  expect(picnic.children).toHaveLength(2)
  expect(dinner.children).toHaveLength(3)
})

test('the RSVP link opens its URL in a new tab', () => {
  render(<App site={sample} />)
  const link = screen.getByRole('link', { name: 'Reply' })
  expect(link).toHaveAttribute('href', 'https://example.com/form')
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})

test('shows the photo with alt text and the note', () => {
  render(<App site={sample} />)
  expect(screen.getByAltText('Ada and Grace laughing')).toBeInTheDocument()
  expect(screen.getByText('Bring a sweater.')).toBeInTheDocument()
})

test('the hotels section lists each hotel with its area, note and map link', () => {
  render(<App site={sample} />)
  const section = screen.getByRole('region', { name: 'Places to sleep' })
  expect(within(section).getByText('Three inns we like.')).toBeInTheDocument()
  const items = within(section).getAllByRole('listitem')
  expect(items).toHaveLength(2)
  expect(items[0]).toHaveTextContent('The Fox')
  expect(items[0]).toHaveTextContent('Old Town')
  expect(items[0]).toHaveTextContent('Fancy and close.')
  const link = within(items[1]).getByRole('link', { name: 'Show map: The Hen' })
  expect(link).toHaveAttribute('href', 'https://example.com/hen')
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})

test('the attire section shows its heading, dress code and every paragraph, before the hotels', () => {
  render(<App site={sample} />)
  const section = screen.getByRole('region', { name: 'What to put on' })
  expect(within(section).getByText('Fancy-ish')).toBeInTheDocument()
  expect(within(section).getByText('Wear a hat.')).toBeInTheDocument()
  expect(within(section).getByText('Bring a coat.')).toBeInTheDocument()
  const hotels = screen.getByRole('region', { name: 'Places to sleep' })
  expect(section.compareDocumentPosition(hotels) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})

test('each hotel links to its own website in a new tab', () => {
  render(<App site={sample} />)
  const link = screen.getByRole('link', { name: 'Site: The Fox' })
  expect(link).toHaveAttribute('href', 'https://fox.example.com')
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})

test('the hotels section comes after the RSVP link', () => {
  render(<App site={sample} />)
  const rsvp = screen.getByRole('link', { name: 'Reply' })
  const section = screen.getByRole('region', { name: 'Places to sleep' })
  expect(rsvp.compareDocumentPosition(section) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
})

test('the map marks events with a pin, the hosts and every hotel, each kind differently', () => {
  render(<App site={sample} />)
  const map = screen.getByRole('region', { name: 'Map of everything' })
  expect(map.querySelectorAll('.map-pin')).toHaveLength(4)
  expect(within(map).getByTitle('Dinner')).toHaveClass('map-pin-wedding')
  expect(within(map).getByTitle('Ada & Grace')).toHaveClass('map-pin-home')
  expect(within(map).getByTitle('The Fox')).toHaveClass('map-pin-hotel')
  expect(within(map).getByTitle('The Hen')).toHaveClass('map-pin-hotel')
  expect(within(map).queryByTitle('Picnic')).not.toBeInTheDocument()
})

test('the map has a legend naming each kind of marker', () => {
  render(<App site={sample} />)
  const section = screen.getByRole('region', { name: 'Places to sleep' })
  for (const name of ['Party', 'Inns', 'Hosts']) {
    expect(within(section).getByText(name)).toBeInTheDocument()
  }
})

test('the real content never puts a street address on the home marker', () => {
  const home = content.map.home
  expect(JSON.stringify(home ?? {})).not.toMatch(/\d{3,}\s+\w+/)
})

test('with no site given, the page shows the real content', () => {
  render(<App />)
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(content.names)
})

test('the real content is complete and the RSVP link is a Google Form', () => {
  expect(content.names).not.toBe('')
  expect(content.photoAlt).not.toBe('')
  expect(content.events.length).toBeGreaterThan(0)
  for (const event of content.events) {
    expect(event.label).not.toBe('')
    expect(event.date).not.toBe('')
  }
  expect(content.stay.hotels.length).toBeGreaterThan(0)
  for (const hotel of content.stay.hotels) {
    expect(hotel.name).not.toBe('')
    expect(hotel.area).not.toBe('')
    expect(hotel.website).toMatch(/^https:\/\/\S+$/)
    expect(hotel.mapUrl).toMatch(/^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=\S+$/)
  }
  expect(content.rsvp.url).toMatch(/^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]{20,}\/viewform$/)
})

test('index.html hides the site from search and sets up link previews', () => {
  const html = readFileSync('index.html', 'utf8')
  expect(html).toContain('<meta name="robots" content="noindex"')
  expect(html).toContain('<title>Jess &amp; Kathy</title>')
  expect(html).toContain('property="og:image" content="https://jessandkathy.com/og.jpg"')
})

test('index.html links a favicon that exists', () => {
  const html = readFileSync('index.html', 'utf8')
  expect(html).toContain('<link rel="icon" type="image/svg+xml" href="/favicon.svg"')
  expect(html).toContain('<link rel="apple-touch-icon" href="/apple-touch-icon.png"')
  expect(readFileSync('public/favicon.svg', 'utf8')).toContain('<svg')
  expect(readFileSync('public/apple-touch-icon.png').length).toBeGreaterThan(0)
})
