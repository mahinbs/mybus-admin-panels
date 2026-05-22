import type { ArrivalStop } from '../../data/arrivalReportsMock.ts'

export const STOP_MARKER_COLORS: Record<ArrivalStop['statusTone'], string> = {
  early: '#16A34A',
  late: '#DC2626',
  neutral: '#16A34A',
  warning: '#D97706',
}

export function stopPositions(stops: ArrivalStop[]): [number, number][] {
  return stops.map((s) => [s.lat, s.lng])
}
