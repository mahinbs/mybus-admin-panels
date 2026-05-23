import L from 'leaflet'
import { useEffect, useRef, useState } from 'react'
import type { GeoBpDpPoint, GeoHaltPoint } from '../../data/geocodingMock.ts'
import { fetchOsrmRoute } from '../../utils/geoCodingRouteUtils.ts'

type GeoCodingBpDpMapProps = {
  points: GeoBpDpPoint[]
  halts: GeoHaltPoint[]
  selectedPointId: string | null
  mapStyle: 'map' | 'satellite'
  onSelectPoint: (pointId: string) => void
}

export default function GeoCodingBpDpMap({
  points,
  halts,
  selectedPointId,
  mapStyle,
  onSelectPoint,
}: GeoCodingBpDpMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const layersRef = useRef<L.LayerGroup | null>(null)
  const baseLayerRef = useRef<L.TileLayer | null>(null)
  const markerRefs = useRef<Map<string, L.Layer>>(new Map())
  const [routeLoading, setRouteLoading] = useState(true)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      zoomControl: true,
      scrollWheelZoom: true,
    })

    const baseLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map)

    layersRef.current = L.layerGroup().addTo(map)
    baseLayerRef.current = baseLayer
    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
      layersRef.current = null
      baseLayerRef.current = null
      markerRefs.current.clear()
    }
  }, [])

  useEffect(() => {
    const baseLayer = baseLayerRef.current
    if (!baseLayer) return

    baseLayer.setUrl(
      mapStyle === 'satellite'
        ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    )
  }, [mapStyle])

  useEffect(() => {
    const map = mapRef.current
    const layerGroup = layersRef.current
    if (!map || !layerGroup) return

    let cancelled = false
    markerRefs.current.clear()
    layerGroup.clearLayers()
    setRouteLoading(true)

    const boardingPoints = points.filter((point) => point.type === 'BP')
    const droppingPoints = points.filter((point) => point.type === 'DP')
    const routeCoords = [
      ...boardingPoints.map((point) => ({ lat: point.lat, lng: point.lng })),
      ...halts.map((halt) => ({ lat: halt.lat, lng: halt.lng })),
      ...droppingPoints.map((point) => ({ lat: point.lat, lng: point.lng })),
    ]

    const drawMap = async () => {
      const routeLine = await fetchOsrmRoute(routeCoords)
      if (cancelled) return

      L.polyline(routeLine, {
        color: '#2563EB',
        weight: 5,
        opacity: 0.85,
      }).addTo(layerGroup)

      halts.forEach((halt) => {
        L.circleMarker([halt.lat, halt.lng], {
          radius: 5,
          fillColor: '#2563EB',
          color: '#ffffff',
          weight: 2,
          fillOpacity: 1,
        })
          .bindPopup(
            `<div style="min-width:180px;font-family:system-ui,sans-serif">
              <strong>Bus halt point</strong><br/>
              ${
                halt.arrivalTime
                  ? `<span style="font-size:12px">Arrival time: ${halt.arrivalTime}</span><br/>`
                  : ''
              }
              ${
                halt.haltDuration
                  ? `<span style="font-size:12px">Halt duration: ${halt.haltDuration}</span>`
                  : ''
              }
            </div>`,
          )
          .addTo(layerGroup)
      })

      points.forEach((point) => {
        const isSelected = selectedPointId === point.id
        const color = point.type === 'BP' ? '#2563EB' : '#9333EA'

        const marker = L.marker([point.lat, point.lng], {
          icon: L.divIcon({
            className: '',
            html: `<div style="background:${color};color:#fff;font-size:10px;font-weight:700;padding:4px 8px;border-radius:999px;border:2px solid ${isSelected ? '#F59E0B' : '#fff'};box-shadow:0 2px 8px rgba(0,0,0,.25);white-space:nowrap">${point.type}</div>`,
            iconSize: [36, 24],
            iconAnchor: [18, 12],
          }),
        })

        marker.bindPopup(
          `<div style="min-width:200px;font-family:system-ui,sans-serif">
            <strong>${point.name}</strong><br/>
            <span style="color:#6b7280;font-size:12px">${point.address}</span><br/>
            ${
              point.arrivalTime
                ? `<span style="font-size:12px">Arrival time: ${point.arrivalTime}</span><br/>`
                : ''
            }
            ${
              point.haltDuration
                ? `<span style="font-size:12px">Halt duration: ${point.haltDuration}</span>`
                : ''
            }
          </div>`,
        )

        marker.on('click', () => onSelectPoint(point.id))
        marker.addTo(layerGroup)
        markerRefs.current.set(point.id, marker)
      })

      const bounds = L.latLngBounds(routeLine)
      map.fitBounds(bounds.pad(0.12))
      window.setTimeout(() => map.invalidateSize(), 0)
      setRouteLoading(false)
    }

    void drawMap()

    return () => {
      cancelled = true
    }
  }, [points, halts, selectedPointId, onSelectPoint])

  useEffect(() => {
    const map = mapRef.current
    const marker = selectedPointId ? markerRefs.current.get(selectedPointId) : null
    if (!map || !marker || !(marker instanceof L.Marker)) return

    map.panTo(marker.getLatLng(), { animate: true })
    marker.openPopup()
  }, [selectedPointId])

  return (
    <div className="relative h-full min-h-[320px] w-full">
      {routeLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-surface/70 text-sm font-medium text-ink-muted">
          Loading route…
        </div>
      )}
      <div ref={containerRef} className="h-full min-h-[320px] w-full" />
    </div>
  )
}
