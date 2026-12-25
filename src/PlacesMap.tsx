import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export type PinKind = 'wedding' | 'hotel' | 'home'

export interface Pin {
  kind: PinKind
  name: string
  detail?: string
  lat: number
  lng: number
  url?: string
}

interface Props {
  pins: Pin[]
  label: string
  linkLabel: string
  legend: Record<PinKind, string>
}

// Wedding places are drawn last so they sit on top of nearby hotels.
const order: PinKind[] = ['hotel', 'home', 'wedding']
const size: Record<PinKind, number> = { wedding: 26, hotel: 16, home: 22 }

function popup(pin: Pin, linkLabel: string) {
  const box = document.createElement('div')
  box.className = 'map-popup'
  const name = document.createElement('strong')
  name.textContent = pin.name
  box.append(name)
  if (pin.detail) {
    const detail = document.createElement('span')
    detail.textContent = pin.detail
    box.append(detail)
  }
  if (pin.url) {
    const link = document.createElement('a')
    link.href = pin.url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.textContent = `${linkLabel} →`
    box.append(link)
  }
  return box
}

function PlacesMap({ pins, label, linkLabel, legend }: Props) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!box.current || pins.length === 0) return
    const map = L.map(box.current, {
      scrollWheelZoom: false,
      // On phones a one-finger drag scrolls the page; pinch moves the map.
      dragging: !L.Browser.mobile,
    })
    map.attributionControl.setPrefix(false)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map)

    const sorted = [...pins].sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind))
    for (const pin of sorted) {
      const px = size[pin.kind]
      L.marker([pin.lat, pin.lng], {
        title: pin.name,
        alt: `${legend[pin.kind]}: ${pin.name}`,
        icon: L.divIcon({
          className: `map-pin map-pin-${pin.kind}`,
          iconSize: [px, px],
          popupAnchor: [0, -px / 2],
        }),
      })
        .bindPopup(popup(pin, linkLabel))
        .addTo(map)
    }
    map.fitBounds(L.latLngBounds(pins.map((pin) => [pin.lat, pin.lng])), { padding: [28, 28] })

    return () => {
      map.remove()
    }
  }, [pins, linkLabel, legend])

  const kinds = order.filter((kind) => pins.some((pin) => pin.kind === kind)).reverse()

  return (
    <figure className="mt-8">
      <div
        ref={box}
        role="region"
        aria-label={label}
        className="h-80 w-full rounded-xs border border-navy/15 md:h-96"
      />
      <figcaption className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs tracking-[0.14em] uppercase md:text-sm">
        {kinds.map((kind) => (
          <span key={kind} className="inline-flex items-center gap-2">
            <span aria-hidden="true" className={`map-pin map-pin-${kind} map-pin-key`} />
            {legend[kind]}
          </span>
        ))}
      </figcaption>
    </figure>
  )
}

export default PlacesMap
