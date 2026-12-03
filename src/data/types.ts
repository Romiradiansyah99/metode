export interface CrewLine {
  role: string
  qty: number
  unit: string
}

export interface HoldPoint {
  code: string
  description: string
  witness: 'Hold' | 'Witness' | 'Review'
}

export interface MethodTemplate {
  id: string
  discipline: string
  activity: string
  summary: string
  references: string[]
  sequence: string[]
  crew: CrewLine[]
  equipment: string[]
  materials: string[]
  hazards: { hazard: string; control: string }[]
  holdPoints: HoldPoint[]
  durationDays: number
  productivityNote: string
}
