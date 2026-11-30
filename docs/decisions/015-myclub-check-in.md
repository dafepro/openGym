# 015 — MyClub+ check-in shortcut

Supersedes ADR 008. MyClub+ 12.7.0 exports a browsable VIEW handler for
`com.clubautomation.cahybrid`. Target its main activity through that scheme,
scoped to `com.daxko.club.automation.clubbrands`, with the official Play listing
as fallback. iPhone opens the MyClub+ App Store listing. The user opens the
membership code inside MyClub+.

Resolve existing Club Elite preset cards to MyClub+ when displayed, including
restored backups. Preserve custom labels, card IDs and order.

Android 15 Chrome emulator checks confirmed the installed app received the tap
and the missing-app path opened Play. The sideloaded test app required Play
license verification before sign-in.
