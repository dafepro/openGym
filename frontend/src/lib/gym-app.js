const androidPackage = 'com.daxko.club.automation.clubbrands'
export const MY_CLUB = {
  label: 'MyClub+',
  url: `https://play.google.com/store/apps/details?id=${androidPackage}`,
  ios: 'https://apps.apple.com/us/app/myclub/id6790865566'
}
const myClubIntent = `intent://#Intent;scheme=com.clubautomation.cahybrid;package=${androidPackage};S.browser_fallback_url=${encodeURIComponent(MY_CLUB.url)};end`

// Old backups and existing cards keep their ID, position and user-chosen label.
export function currentGymAppCard(card) {
  if (card?.kind !== 'app' || card.provider !== 'club-elite') return card
  const oldDefault = ['Club Elite +', 'Club Elite+'].includes(card.label)
  return { ...card, provider: 'myclub', url: MY_CLUB.url, label: oldDefault ? MY_CLUB.label : card.label }
}
export function gymAppUrl(value) {
  try {
    const u = new URL(value)
    return u.protocol === 'https:' && !u.username && !u.password ? u.href : null
  } catch {
    return null
  }
}
export function gymAppDestination(card, agent = navigator.userAgent) {
  if (currentGymAppCard(card).provider === 'myclub')
    return /android/i.test(agent) ? myClubIntent : /iphone|ipad|ipod/i.test(agent) ? MY_CLUB.ios : MY_CLUB.url
  return gymAppUrl(card.url)
}
