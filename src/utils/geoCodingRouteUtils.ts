export type LatLng = { lat: number; lng: number }

export const GEO_CITY_COORDS: Record<string, LatLng> = {
  Bangalore: { lat: 12.9716, lng: 77.5946 },
  Kanigiri: { lat: 15.4021, lng: 79.9933 },
  Nellore: { lat: 14.4426, lng: 79.9865 },
  Hyderabad: { lat: 17.385, lng: 78.4867 },
  Porumamilla: { lat: 15.5167, lng: 78.8667 },
  Proddutur: { lat: 14.7502, lng: 78.5482 },
  Kadapa: { lat: 14.4673, lng: 78.8242 },
  Chennai: { lat: 13.0827, lng: 80.2707 },
  Hosur: { lat: 12.7409, lng: 77.8253 },
  Rayachoti: { lat: 14.0551, lng: 78.7511 },
}

const ROUTE_WAYPOINTS: Record<string, LatLng[]> = {
  'Bangalore-Porumamilla': [
    { lat: 12.7409, lng: 77.8253 },
    { lat: 12.5186, lng: 78.2137 },
    { lat: 13.2172, lng: 79.1003 },
    { lat: 14.0551, lng: 78.7511 },
  ],
  'Bangalore-Proddutur': [
    { lat: 12.7409, lng: 77.8253 },
    { lat: 13.1007, lng: 78.5773 },
    { lat: 14.0551, lng: 78.7511 },
  ],
  'Bangalore-Nellore': [
    { lat: 12.7409, lng: 77.8253 },
    { lat: 13.2172, lng: 79.1003 },
  ],
  'Kanigiri-Bangalore': [
    { lat: 15.2184, lng: 79.1168 },
    { lat: 14.7502, lng: 78.5482 },
    { lat: 14.0551, lng: 78.7511 },
  ],
  'Hyderabad-Bangalore': [
    { lat: 16.5162, lng: 79.9988 },
    { lat: 15.8281, lng: 78.0373 },
    { lat: 14.4673, lng: 78.8242 },
  ],
  'Kadapa-Bangalore': [
    { lat: 14.7502, lng: 78.5482 },
    { lat: 14.0551, lng: 78.7511 },
  ],
  'Nellore-Bangalore': [
    { lat: 14.4426, lng: 79.9865 },
    { lat: 13.2172, lng: 79.1003 },
  ],
  'Bangalore-Kadapa': [
    { lat: 12.7409, lng: 77.8253 },
    { lat: 13.2172, lng: 79.1003 },
  ],
  'Chennai-Bangalore': [
    { lat: 12.7409, lng: 77.8253 },
    { lat: 13.0827, lng: 80.2707 },
  ],
  'Bangalore-Hosur': [{ lat: 12.7409, lng: 77.8253 }],
}

export function normalizeRouteKey(route: string) {
  return route.replace(/\s*-\s*/g, '-')
}

export function parseServiceRoute(route: string) {
  const [source = 'Bangalore', destination = 'Bangalore'] = route.split(' - ')
  return { source: source.trim(), destination: destination.trim() }
}

export function getCityCoord(city: string): LatLng {
  return GEO_CITY_COORDS[city] ?? GEO_CITY_COORDS.Bangalore
}

export function getRouteWaypoints(route: string): LatLng[] {
  const key = normalizeRouteKey(route)
  if (ROUTE_WAYPOINTS[key]) return ROUTE_WAYPOINTS[key]

  const { source, destination } = parseServiceRoute(route)
  return [getCityCoord(source), getCityCoord(destination)]
}

export async function fetchOsrmRoute(coords: LatLng[]): Promise<[number, number][]> {
  if (coords.length < 2) {
    return coords.map((point) => [point.lat, point.lng])
  }

  const coordString = coords.map((point) => `${point.lng},${point.lat}`).join(';')
  const url = `https://router.project-osrm.org/route/v1/driving/${coordString}?overview=full&geometries=geojson`

  try {
    const response = await fetch(url)
    const data = (await response.json()) as {
      code?: string
      routes?: { geometry: { coordinates: [number, number][] } }[]
    }

    if (data.code !== 'Ok' || !data.routes?.[0]?.geometry?.coordinates?.length) {
      throw new Error('OSRM route unavailable')
    }

    return data.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng])
  } catch {
    return coords.map((point) => [point.lat, point.lng])
  }
}
