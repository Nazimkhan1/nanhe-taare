# Nanhe Taare — information-security program and data-retention policy

Written program required by the amended COPPA Rule (16 CFR 312.8 and 312.10, in force since 22 Apr 2026). The public version for parents is `privacy.html`. Review this file at least once a year, and whenever the app starts storing anything new.

Owner: NextGrade administrator (contact@nextgrade.in). Last review: 29 Nov 2026.

## 1. What we hold
| Where | What | From whom |
|---|---|---|
| Device localStorage (never sent to us) | child nickname, avatar, age band, language, settings, stars, seen sets, coloured pictures | entered on the device |
| Firebase Auth (project `nanhe-taare-cb8ca`) | parent's Google uid, name, email | parent (18+), after parental gate + consent tick |
| Firestore `families/{uid}` | `settings`, `updatedAt`, `expireAt` | parent's device |
| Firestore `families/{uid}/children/c1` | `avatar, ageBand, lang, stars, stickers, done, streak, createdAt, updatedAt, expireAt` | parent's device |

Never stored in the cloud: child name, photo, audio, location, free text, contact details, device IDs, analytics or ad IDs.

## 2. Safeguards
- **Data minimisation:** `firestore.rules` accepts only the fields above (`hasOnly`) and only for the signed-in parent's own uid; everything else is denied. Deploy rules with `firebase deploy --only firestore:rules` after every change.
- **No third-party SDKs in the kids area:** no analytics, ads, crash reporting or social SDKs. The Firebase SDK is downloaded only after a parent taps login behind the parental gate. Google Analytics is OFF in the Firebase project.
- **Parental gate** (multiplication question) in front of the parents' screen, login, export/delete, and saving/sharing a picture (the share sheet leaves the app). The children's area has no outbound links.
- **Transport:** HTTPS only (GitHub Pages + nextgrade.in, both enforce HTTPS). The service worker never caches Firebase traffic.
- **Access:** only the NextGrade admin Google account is an owner of the Firebase project and the GitHub repo. That account must have 2-step verification on. No service-account keys are created or committed. `firebase-config.js` holds only public web config.
- **Change control:** new data fields need (1) a rules change, (2) an update of this file and `privacy.html`, (3) fresh parental consent if the use is new.

## 3. Retention and deletion
- Device data: until the parent taps "Reset everything" or clears app data.
- Cloud data: every save sets `expireAt = now + 24 months`. A **Firestore TTL policy** on the field `expireAt` (collection groups `families` and `children`) deletes documents that have not been used for 24 months. Firebase Auth users with no data are removed in the yearly review.
- On request: the in-app "Delete all cloud data" deletes both documents and the Auth user immediately. Email requests to contact@nextgrade.in are handled within 30 days, after confirming the requester owns the account.
- Backups: we keep none outside Firestore.

## 4. Incidents
If a leak is suspected: rotate access (revoke sessions in Firebase Auth, lock rules to `false`), find the scope, and notify affected parents and authorities as the law requires (FTC; US state breach laws; India DPDP Board).

## 5. Yearly checklist
- [ ] Rules still match section 1; test that another uid cannot read a family.
- [ ] TTL policy still active; delete orphan Auth users.
- [ ] No new third-party requests in the kids area (check DevTools → Network).
- [ ] `privacy.html` effective date and contents still true.
- [ ] Admin account 2-step verification on.
