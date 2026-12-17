import { describe, it, expect } from 'vitest'
import { walkingMinutes, formatDuration } from './duration'

describe('walkingMinutes', () => {
  describe('exemplen i specifikationen', () => {
    it('10 km lätt tar 150 minuter', () => {
      expect(walkingMinutes(10, 'lätt')).toBe(150)
    })

    it('7 km medel tar 135 minuter', () => {
      expect(walkingMinutes(7, 'medel')).toBe(135)
    })

    it('9 km medel tar 180 minuter', () => {
      expect(walkingMinutes(9, 'medel')).toBe(180)
    })

    it('15 km lätt tar 255 minuter, med rast', () => {
      expect(walkingMinutes(15, 'lätt')).toBe(255)
    })

    it('20 km svår tar 480 minuter, med rast', () => {
      expect(walkingMinutes(20, 'svår')).toBe(480)
    })
  })

  describe('grundtempo', () => {
    it('en kilometer lätt tar en kvart', () => {
      expect(walkingMinutes(1, 'lätt')).toBe(15)
    })

    it('noll kilometer tar noll minuter', () => {
      expect(walkingMinutes(0, 'lätt')).toBe(0)
    })
  })

  describe('svårighetsgrad', () => {
    it('medel tar en fjärdedel längre tid än lätt', () => {
      expect(walkingMinutes(4, 'medel')).toBe(75)
    })

    it('svår tar hälften längre tid än lätt', () => {
      expect(walkingMinutes(4, 'svår')).toBe(90)
    })

    it('en saknad svårighetsgrad räknas som lätt', () => {
      expect(walkingMinutes(10, '')).toBe(walkingMinutes(10, 'lätt'))
    })

    it('en okänd svårighetsgrad räknas som lätt', () => {
      expect(walkingMinutes(10, 'extrem')).toBe(150)
    })
  })

  describe('rast', () => {
    it('en guide strax under 15 km får ingen rast', () => {
      // 14,9 × 15 = 223,5 min, uppåt till 225
      expect(walkingMinutes(14.9, 'lätt')).toBe(225)
    })

    it('en guide på exakt 15 km får rast', () => {
      expect(walkingMinutes(15, 'lätt')).toBe(225 + 30)
    })

    it('en guide över 15 km får rast', () => {
      expect(walkingMinutes(16, 'lätt')).toBe(240 + 30)
    })

    it('rasten läggs till efter att svårighetsgraden räknats in', () => {
      // 16 × 15 × 1,25 = 300, plus 30 = 330 (inte (240 + 30) × 1,25)
      expect(walkingMinutes(16, 'medel')).toBe(330)
    })

    it('avrundningen sker efter att rasten lagts till', () => {
      // 15 × 15 × 1,25 = 281,25, plus 30 = 311,25, uppåt till 315
      expect(walkingMinutes(15, 'medel')).toBe(315)
    })

    it('en svår guide på exakt 15 km får både faktor och rast', () => {
      // 15 × 15 × 1,5 = 337,5, plus 30 = 367,5, uppåt till 375
      expect(walkingMinutes(15, 'svår')).toBe(375)
    })
  })

  describe('avrundning', () => {
    it('en tid som redan är en hel kvart ändras inte', () => {
      expect(walkingMinutes(8, 'lätt')).toBe(120)
    })

    it('en tid strax över en hel kvart avrundas uppåt till nästa kvart', () => {
      // 8,1 × 15 = 121,5 min
      expect(walkingMinutes(8.1, 'lätt')).toBe(135)
    })

    it('en tid strax under en hel kvart avrundas uppåt till den kvarten', () => {
      // 8,9 × 15 = 133,5 min
      expect(walkingMinutes(8.9, 'lätt')).toBe(135)
    })

    it('en tid precis över halvvägs till nästa kvart avrundas uppåt', () => {
      // 7 × 15 × 1,25 = 131,25 min
      expect(walkingMinutes(7, 'medel')).toBe(135)
    })

    it('en tid precis under halvvägs till nästa kvart avrundas ändå uppåt', () => {
      // 9 × 15 × 1,25 = 168,75 min
      expect(walkingMinutes(9, 'medel')).toBe(180)
    })

    it('resultatet är alltid en hel kvart', () => {
      for (const km of [0.3, 2.7, 5.5, 12.2, 14.99, 15, 17.3, 23.6]) {
        for (const difficulty of ['lätt', 'medel', 'svår']) {
          expect(walkingMinutes(km, difficulty) % 15).toBe(0)
        }
      }
    })

    it('resultatet är aldrig kortare än den oavrundade tiden', () => {
      expect(walkingMinutes(0.1, 'lätt')).toBe(15)
      expect(walkingMinutes(14.95, 'svår')).toBeGreaterThanOrEqual(14.95 * 15 * 1.5)
    })
  })
})

describe('formatDuration', () => {
  it('visar timmar och minuter', () => {
    expect(formatDuration(150)).toBe('2 h 30 min')
  })

  it('visar en kvart efter hela timmar', () => {
    expect(formatDuration(135)).toBe('2 h 15 min')
  })

  it('visar bara timmar när det inte finns några minuter över', () => {
    expect(formatDuration(180)).toBe('3 h')
  })

  it('visar bara minuter när tiden är under en timme', () => {
    expect(formatDuration(45)).toBe('45 min')
  })

  it('visar exakt en timme som en timme', () => {
    expect(formatDuration(60)).toBe('1 h')
  })

  it('visar strax under en timme som minuter', () => {
    expect(formatDuration(59)).toBe('59 min')
  })
})

describe('gångtiden på guiden', () => {
  it.each([
    [10, 'lätt', '2 h 30 min'],
    [7, 'medel', '2 h 15 min'],
    [9, 'medel', '3 h'],
    [15, 'lätt', '4 h 15 min'],
    [20, 'svår', '8 h'],
  ])('%s km %s står som %s', (km, difficulty, expected) => {
    expect(formatDuration(walkingMinutes(km, difficulty))).toBe(expected)
  })

  it('en tur på 2 timmar och 1 minut står som 2 h 15 min', () => {
    // 121 min = 121/15 km lätt
    expect(formatDuration(walkingMinutes(121 / 15, 'lätt'))).toBe('2 h 15 min')
  })
})
