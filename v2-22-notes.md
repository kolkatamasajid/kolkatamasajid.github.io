# KMA v2.22 (1 Jan 2027): volunteer tabs restored (my regression)

User report (voice, Hindi): in the volunteer app the Quran / Duas / all tab buttons and the ayah share buttons were missing.
Cause: in v2.20 I added redesign.css to volunteer.html but NOT redesign.js (bottom bar). redesign.css line 27 has `.tabs{display:none}` (the public page replaces the tab row with the bottom bar), so the volunteer tab row disappeared with nothing in its place. Volunteers could not reach Masjid/Jumu'ah/Times/Today/Eid/Duas/Quran. My earlier test only checked "no JS errors" and a screenshot of the Edit screen, so I missed it. Affected v2.20 (second volunteer.html) and v2.21.
Fix: volunteer.html inline style after the redesign link: `.tabs{display:flex!important;flex-wrap:nowrap;gap:4px;border-bottom:0;padding-bottom:4px}` plus `[hidden]{display:none!important}`. Tested signed-in at 390 px: 7 tabs visible (Masjid, Jumu'ah, Times, Today, Eid, Duas, Quran), no horizontal scroll, Quran opens, tapping an ayah shows Save / Mark as last read / Share as text / Share as image / Copy text, Duas opens, no JS errors.
Known small thing: on the volunteer Duas tab the masjid search box still shows (cosmetic, old behaviour not fully checked).
All files v2.22 · 1 Jan 2027 (Code.gs label, index/volunteer/admin, sw.js kma-v2.22, hisn.json?v=2.22). Upload: volunteer.html, index.html, admin.html, sw.js, README.md; paste Code.gs (label only).
LESSON: after any change to volunteer.html, test signed in and check the tab row and each tab, not just errors. Backlog list is in claude/v2-21-notes.md.
