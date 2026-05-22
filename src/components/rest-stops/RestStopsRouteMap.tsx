import L from 'leaflet'
import { useEffect, useRef } from 'react'
import type { RestStopMapPoint } from '../../data/restStopsMock.ts'
import { ROUTE_ENDPOINTS } from '../../data/restStopsMock.ts'

type RestStopsRouteMapProps = {
  source: string
  destination: string
  points: RestStopMapPoint[]
  assignedIds: Set<string>
  onToggleRestStop: (id: string) => void
}

export default function RestStopsRouteMap({
  source,
  destination,
  points,
  assignedIds,
  onToggleRestStop,
}: RestStopsRouteMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const layersRef = useRef<L.LayerGroup | null>(null)
  const handlersRef = useRef<Map<string, () => void>>(new Map())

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
      handlersRef.current.clear()
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    const layerGroup = layersRef.current
    if (!map || !layerGroup) return

    handlersRef.current.forEach((off) => off())
    handlersRef.current.clear()
    layerGroup.clearLayers()

    const srcKey = Object.keys(ROUTE_ENDPOINTS).find(
      (k) => k.toLowerCase() === source.trim().toLowerCase(),
    ) as keyof typeof ROUTE_ENDPOINTS | undefined
    const destKey = Object.keys(ROUTE_ENDPOINTS).find(
      (k) => k.toLowerCase() === destination.trim().toLowerCase(),
    ) as keyof typeof ROUTE_ENDPOINTS | undefined

    const src = srcKey ? ROUTE_ENDPOINTS[srcKey] : ROUTE_ENDPOINTS.Bangalore
    const dest = destKey ? ROUTE_ENDPOINTS[destKey] : ROUTE_ENDPOINTS.Kanigiri

    const routeLine: L.LatLngExpression[] = [
      [src.lat, src.lng],
      ...points.map((p) => [p.lat, p.lng] as L.LatLngExpression),
      [dest.lat, dest.lng],
    ]

    L.polyline(routeLine, {
      color: '#9333EA',
      weight: 4,
      opacity: 0.7,
      dashArray: '10 8',
    }).addTo(layerGroup)

    const endpointIcon = (label: string, color: string) =>
      L.divIcon({
        className: '',
        html: `<div style="background:${color};color:#fff;font-size:11px;font-weight:700;padding:4px 8px;border-radius:4px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.2);white-space:nowrap">${label}</div>`,
        iconSize: [80, 28],
        iconAnchor: [40, 14],
      })

    L.marker([src.lat, src.lng], { icon: endpointIcon(src.label, '#9333EA') }).addTo(
      layerGroup,
    )
    L.marker([dest.lat, dest.lng], { icon: endpointIcon(dest.label, '#9333EA') }).addTo(
      layerGroup,
    )

    points.forEach((point) => {
      const assigned = assignedIds.has(point.id)
      const color = assigned ? '#16A34A' : '#D97706'

      const marker = L.circleMarker([point.lat, point.lng], {
        radius: 10,
        fillColor: color,
        color: '#ffffff',
        weight: 2,
        fillOpacity: 1,
      })

      marker.bindPopup(
        `<div style="min-width:180px;font-family:system-ui,sans-serif">
          <strong>${point.name}</strong><br/>
          <span style="color:#6b7280;font-size:12px">${point.subtitle}</span><br/>
          <span style="font-size:12px;font-weight:600;color:${color}">${assigned ? 'Assigned' : 'Click to assign'}</span>
        </div>`,
      )

      const handler = () => onToggleRestStop(point.id)
      marker.on('click', handler)
      handlersRef.current.set(point.id, () => marker.off('click', handler))

      marker.addTo(layerGroup)
    })

    const bounds = L.latLngBounds(routeLine)
    map.fitBounds(bounds.pad(0.12))
    window.setTimeout(() => map.invalidateSize(), 0)
  }, [source, destination, points, assignedIds, onToggleRestStop])

  return (
    <div
      ref={containerRef}
      className="h-full min-h-[260px] w-full rounded-md sm:min-h-[320px] lg:min-h-[400px]"
    />
  )
}
