/**
 * When each submission falls relative to the work programme.
 * before: N working days before work starts
 * during: N working days after work starts
 * end:    N working days before the end of the programme
 */
export type Timing = { when: 'before' | 'during' | 'end'; days: number }

export const timing: Record<string, Timing> = {
  // 00 Pre-Construction
  'p0-1': { when: 'before', days: 1 },
  'p0-2': { when: 'before', days: 14 },
  'p0-3': { when: 'before', days: 10 },
  'p0-4': { when: 'before', days: 14 },

  // 01 Design Development
  'p1-1': { when: 'before', days: 14 },
  'p1-2': { when: 'before', days: 18 },
  'p1-3': { when: 'before', days: 10 },
  'p1-4': { when: 'before', days: 12 },

  // 02 Construction
  'p2-1': { when: 'during', days: 7 },
  'p2-2': { when: 'during', days: 14 },
  'p2-3': { when: 'during', days: 21 },
  'p2-4': { when: 'during', days: 1 },

  // 03 Handover
  'p3-1': { when: 'end', days: 20 },
  'p3-2': { when: 'end', days: 14 },
  'p3-3': { when: 'end', days: 7 },
}
