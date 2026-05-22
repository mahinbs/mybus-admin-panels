import L from 'leaflet'
import { useEffect, useRef } from 'react'
import type { ArrivalStop } from '../../data/arrivalReportsMock.ts'
import { STOP_MARKER_COLORS, stopPositions } from './arrivalMapUtils.ts'

type ArrivalRouteMapProps = {
  stops: ArrivalStop[]
  routeLabel: string
}

export default function ArrivalRouteMap({ stops, routeLabel }: ArrivalRouteMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const layersRef = useRef<L.LayerGroup | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      zoomControl: true,
      scrollWheelZoom: true,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map)

    layersRef.current = L.layerGroup().addTo(map)
    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
      layersRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    const layerGroup = layersRef.current
    if (!map || !layerGroup) return

    layerGroup.clearLayers()

    if (stops.length === 0) {
      map.setView([14.2, 78.8], 7)
      return
    }

    const positions = stopPositions(stops)

    L.polyline(positions, {
      color: '#9333EA',
      weight: 4,
      opacity: 0.75,
      dashArray: '8 6',
    }).addTo(layerGroup)

    stops.forEach((stop, index) => {
      const color = STOP_MARKER_COLORS[stop.statusTone]

      const marker = L.circleMarker([stop.lat, stop.lng], {
        radius: 9,
        fillColor: color,
        color: '#ffffff',
        weight: 2,
        fillOpacity: 1,
      })

      marker.bindPopup(
        `<div style="min-width:160px;font-family:system-ui,sans-serif">
          <strong>${stop.name}</strong><br/>
          <span style="color:#6b7280;font-size:12px">${stop.subtitle}</span><br/>
          <span style="font-size:12px">${stop.time}</span><br/>
          <span style="font-size:12px;font-weight:600;color:${color}">${stop.statusLabel}</span>
        </div>`,
      )

      marker.bindTooltip(`${index + 1}. ${stop.name}`, {
        permanent: false,
        direction: 'top',
        offset: [0, -8],
      })

      marker.addTo(layerGroup)
    })

    const bounds = L.latLngBounds(positions)
    map.fitBounds(bounds.pad(0.15))

    window.setTimeout(() => map.invalidateSize(), 0)
  }, [stops, routeLabel])

  return <div ref={containerRef} className="h-full min-h-[420px] w-full" />
}
