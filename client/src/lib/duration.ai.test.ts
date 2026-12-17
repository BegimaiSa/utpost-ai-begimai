import { describe, it, expect } from 'vitest'
import { walkingMinutes, formatDuration } from './duration'

describe('walkingMinutes', () => {
  it('ger noll minuter för en guide utan längd', () => {
    expect(walkingMinutes(0, 'lätt')).toBe(0)
  })

  it('räknar 15 minuter per kilometer för en lätt guide', () => {
    expect(walkingMinutes(4, 'lätt')).toBe(60)
  })

  it('tar en fjärdedel längre tid för en medelsvår guide än för en lätt', () => {
    expect(walkingMinutes(4, 'medel')).toBe(75)
  })

  it('tar hälften längre tid för en svår guide än för en lätt', () => {
    expect(walkingMinutes(4, 'svår')).toBe(90)
  })

  it('behandlar en okänd svårighetsgrad som lätt', () => {
    expect(walkingMinutes(4, 'okänd')).toBe(60)
  })

  it('behandlar en tom svårighetsgrad som lätt', () => {
    expect(walkingMinutes(4, '')).toBe(60)
  })

  it('lägger till 30 minuters paus för en guide längre än 15 km', () => {
    expect(walkingMinutes(16, 'lätt')).toBe(270)
  })

  it('lägger till paus även för svåra långa guider', () => {
    expect(walkingMinutes(16, 'svår')).toBe(390)
  })

  it('ger alltid en tid som är jämnt delbar med 15 minuter', () => {
    for (const km of [0.3, 2.7, 7.9, 13.3, 21.6]) {
      for (const grad of ['lätt', 'medel', 'svår']) {
        expect(walkingMinutes(km, grad) % 15).toBe(0)
      }
    }
  })
})

describe('formatDuration', () => {
  it('visar noll minuter som "0 min"', () => {
    expect(formatDuration(0)).toBe('0 min')
  })

  it('visar tider under en timme enbart i minuter', () => {
    expect(formatDuration(45)).toBe('45 min')
  })

  it('visar 59 minuter utan timmar', () => {
    expect(formatDuration(59)).toBe('59 min')
  })

  it('visar exakt en timme utan minuter', () => {
    expect(formatDuration(60)).toBe('1 h')
  })

  it('visar timmar och minuter strax över en hel timme', () => {
    expect(formatDuration(61)).toBe('1 h 1 min')
  })

  it('visar timmar och minuter när det blir minuter över', () => {
    expect(formatDuration(150)).toBe('2 h 30 min')
  })

  it('visar hela timmar utan minuter', () => {
    expect(formatDuration(180)).toBe('3 h')
  })

  it('visar tider över tio timmar korrekt', () => {
    expect(formatDuration(615)).toBe('10 h 15 min')
  })
})
