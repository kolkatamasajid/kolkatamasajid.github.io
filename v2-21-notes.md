# KMA v2.21 (1 Jan 2027): Quran text fix

User report: "the Quran does not have all the punctuations."
Cause: my v2.19 quran.json was built from a Tanzil download WITHOUT pause marks (waqf signs U+06D6-06DB, ~4,359) and sajdah signs (U+06E9, 15 places). Only 5 of U+06DC were there.
Fix: re-downloaded Tanzil Uthmani v1.1 via tanzil.net/pub/download/index.php (quranType=uthmani, marks=true, sajdah=true, alef=true, tatweel OFF, outType=txt-2). New quran.json = 6236 ayahs, 0 mismatches vs that file; copyright notice block now says 2007-2027 (taken verbatim). Rub-el-hizb signs not included (Tanzil default).
Second bug found while testing (existed since v2.19): Tanzil puts the Basmala at the start of ayah 1 of every surah except 1 and 9, so the reader showed it twice (header + ayah 1). JSON kept verbatim; the app strips the Basmala from ayah 1 at display time with `qAy(s,a)` (reader, share text, image card, Saved list). In surahs 95 and 97 the Tanzil Basmala has a shadda on the ba, so qAy cuts at the word "ar-Raheem" instead of comparing with the Fatiha text. Tested all 112 surahs.
Labels: all files v2.21 · 1 Jan 2027 (Code.gs, index, volunteer, admin, sw.js kma-v2.21, hisn.json?v=2.21). What's new on index: pause signs/sajdah marks shown + recap of new look.
Files to upload: quran.json, index.html, volunteer.html, admin.html, sw.js, README.md; Code.gs paste (label only). redesign.css/js unchanged from v2.20.
Note: Amiri Quran places some marks high/floating at big sizes (font design); not changed.
