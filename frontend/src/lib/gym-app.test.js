import { expect, it } from 'vitest'
import { currentGymAppCard, gymAppUrl, gymAppDestination, MY_CLUB } from './gym-app.js'
it('keeps dynamic gym codes external and refuses unsafe links', () => {
  for (const url of [
    'javascript:alert(1)',
    'data:text/html,test',
    'https://user:pass@example.com/',
    'http://example.com/'
  ])
    expect(gymAppUrl(url)).toBe(null)
  expect(gymAppDestination({ kind: 'app', provider: 'myclub' }, 'iPhone')).toBe(MY_CLUB.ios)
  expect(gymAppDestination({ provider: 'custom', url: 'https://gym.example/checkin' }, 'Android')).toBe(
    'https://gym.example/checkin'
  )
})
it('launches only the official Android package with an encoded official store fallback', () => {
  const link = gymAppDestination(
    { kind: 'app', provider: 'myclub', url: 'https://evil.example/' },
    'Mozilla/5.0 (Linux; Android 15)'
  )
  expect(link).toBe(
    `intent://#Intent;scheme=com.clubautomation.cahybrid;package=com.daxko.club.automation.clubbrands;S.browser_fallback_url=${encodeURIComponent(MY_CLUB.url)};end`
  )
  expect(decodeURIComponent(link.match(/S.browser_fallback_url=([^;]+)/)[1])).toBe(MY_CLUB.url)
  expect(gymAppDestination({ kind: 'app', provider: 'myclub' }, 'Macintosh')).toBe(MY_CLUB.url)
  for (const url of [link, 'trainerize://widget.dash.open'])
    expect(gymAppDestination({ provider: 'custom', url }, 'Android')).toBe(null)
})

it('retains a personal label and card ID when resolving a restored Club Elite shortcut', () => {
  const saved = {
    id: 'gym-2',
    kind: 'app',
    provider: 'club-elite',
    label: 'My local gym',
    url: 'https://www.clubfitness.us/app/'
  }
  expect(currentGymAppCard(saved)).toEqual({ ...saved, provider: 'myclub', url: MY_CLUB.url })
  expect(gymAppDestination(saved, 'iPad')).toBe(MY_CLUB.ios)
  const custom = { ...saved, provider: 'custom' }
  expect(currentGymAppCard(custom)).toBe(custom)
  expect(gymAppDestination(custom, 'Android')).toBe(custom.url)
})
