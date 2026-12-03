# Kwast & Kalk

Een Nederlandstalige Coderize-demo voor een fictief schildersbedrijf in Rotterdam. Gebouwd in HTML, CSS en JavaScript; geen build, cookies, trackers of backend. Het formulier valideert de voorbeeldinvoer in de browser en verstuurt of bewaart niets. De foto’s zijn inspiratiebeelden, geen uitgevoerd klantwerk.

## Lokaal bekijken

Open `index.html` in je browser of start `python3 -m http.server 8000` vanuit deze map en bezoek `http://localhost:8000`.

## Designonderzoek

- **Eerste indruk — Lindgaard e.a. (2006).** In drie experimenten beoordeelden deelnemers de visuele aantrekkelijkheid van webpagina’s; de beoordelingen na 50 en 500 ms waren sterk gecorreleerd.[1] Daarom laat de eerste schermweergave meteen het soort vakwerk zien: een herkenbare voordeur, een rustige compositie en een korte kop. Het onderzoek meet visuele aantrekkelijkheid, geen offerteconversie.
- **Visuele hiërarchie — Nielsen Norman Group.** Schaal, contrast en groepering sturen waar het oog eerst naartoe gaat.[2] De grote kop en foto dragen de eerste indruk; de donkere offerteknop is de hoofdroute, het portfolio blijft bereikbaar via een rustige tekstlink.
- **Toegankelijke formulieren — W3C WAI.** Koppel een begrijpelijk label aan elk formulierveld.[3] De demo gebruikt zichtbare, gekoppelde labels, een passend e-mailveld, native validatie en duidelijke feedback zonder te doen alsof er iets is verstuurd.
- **Laadervaring — web.dev Core Web Vitals.** Google beveelt onder andere LCP ≤ 2,5 s en CLS ≤ 0,1 aan, gemeten op het 75e percentiel van echte bezoeken.[4] De demo gebruikt WebP in meerdere formaten, laat beelden onder de vouw later laden en reserveert afbeeldingsruimte. Dit is geen claim over behaalde veldscores.

## Beeld en lettertypes

De inspiratiebeelden zijn gebruikt onder de Unsplash-licentie.[5] De originele fotografen:

- Gevel: [Benjamin Cheng](https://unsplash.com/photos/an-old-brick-building-with-a-green-door-CmbmueHN0lQ).
- Interieur: [Lotus Design N Print](https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-fire-place-qIffpsNK90I).
- Schilder: [David Lembas](https://unsplash.com/photos/a-man-painting-a-wall-with-a-paint-roller-57ldq9age5U).

Fraunces en DM Sans worden lokaal geladen. De SIL Open Font Licenses staan in `assets/`.

## Sources

[1] https://makinggood.ac.nz/media/1265/lindegaardetal_2006_attention.pdf
[2] https://www.nngroup.com/articles/visual-hierarchy-ux-definition
[3] https://www.w3.org/WAI/tutorials/forms/labels
[4] https://web.dev/articles/vitals
[5] https://unsplash.com/license
