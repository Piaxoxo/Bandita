# Asset-Liste · BANDITA V2

Stand 10. Dezember 2026. Grundlage: Richtung „Seide und Glas“ (D-017, D-018), Signatur-Objekt Stiletto (D-019), Scroll- und Interaktionskarte in `../04-creative-direction/concepts.md`.

## Lesehilfe

**Art des Assets**
- **3D echt**: ein Modell, das im Browser in Echtzeit gerendert wird (React Three Fiber). Reagiert auf Zeiger, Scroll, Berührung.
- **Bildfolge**: eine vorgerenderte Folge von Bildern oder ein kurzes Video aus dem 3D-Modell. Sieht aus wie 3D, kostet fast nichts, reagiert nur auf Scroll (Bild je Scrollposition). Das ist der Handy-Fallback für die meisten 3D-Objekte.
- **Statisch**: Foto, Illustration, Vektor, ein Bild.

**Herkunft**
- **Prozedural (Three.js)**: entsteht im Code aus Kurven und Formeln. Kein Download, beliebig skalierbar, Material frei.
- **Blender**: muss modelliert werden, weil die Form zu komplex oder zu genau ist. Export als GLB mit Draco.
- **Tripo**: aus Foto oder Prompt erzeugt (von Pia-Alice), dann von uns reduziert.
- **Echt**: vorhandenes Material der Agentur (`project/phases/01-setup/inventory.md`).
- **KI-Bild**: generiert und als solches gekennzeichnet. Nie als Kundenarbeit.

**Tiefenebenen** (vorne nach hinten): E0 Overlays (Körnung, Vignette, Cursor) · E1 Signatur-Objekt · E2 Objekte der Szene · E3 Typografie (echter DOM-Text) · E4 Glas und Band · E5 Bilder und Filme · E6 Raum und Licht.

**Geräte-Stufen**: Stufe A (Desktop, dedizierte GPU oder Apple Silicon) volle Fassung · Stufe B (Laptop, neuere Handys) reduzierte 3D-Fassung · Stufe C (ältere Handys, `prefers-reduced-motion`, Datensparmodus) Bildfolge oder Standbild.

**Budgets** (vorläufig, Phase 5 bestätigt): Startseite gesamt unter 6 MB vor Interaktion, davon 3D unter 2,5 MB; je GLB unter 1,5 MB Draco; Texturen 1024, bei Signatur 2048; 60 fps Stufe A, 30 fps Stufe B; ein WebGL-Kontext je Seite.

---

## Die Sammlung

Eine Familie, nicht ein Haufen. Alle 3D-Objekte teilen vier Materialien (siehe M-01 bis M-04), ein Licht (L-01) und eine Kamera-Logik (Annäherung, nie Umkreisung). Couture (Stiletto, Seide), Glas (Medaillon, Karten, Wand, Cocktailglas), Kunst (Saal, Medaillon als Relief).

| Nr. | Asset | Art | Herkunft | Kapitel | Status |
|---|---|---|---|---|---|
| A-01 | **Stiletto aus rosa Glas** (Signatur) | 3D echt + Bildfolge | prozedural (PoC), Blender (Fein) | 01, 02, 03, 05, 07, Kontakt | PoC gebaut |
| A-02 | Medaillon, Fassung 1 (Porzellan) | 3D echt | Tripo, geliefert | 02, 04, 06 | geliefert |
| A-03 | Medaillon, Fassung 2 (Glas-Hologramm) | 3D echt | Tripo, geliefert | 01 | geliefert, Material offen (F-017) |
| A-04 | Seidenband | 3D echt | prozedural | 02, 04, 06 | zu bauen |
| A-05 | Glaskarten (Beweisstücke) | 3D echt | prozedural | 05 | zu bauen |
| A-06 | Der Saal (Hintergrund Beweisstücke) | Bildfolge/Standbild | Blender oder Three.js-Render | 05 | zu rendern |
| A-07 | Cocktailglas (Coupe) | 3D echt | prozedural (Lathe) oder Tripo | 03 | zu bauen |
| A-08 | Vier Ombra-Cocktails | Statisch, KI-Bild | geliefert (`public/cocktails/*.webp`) | 03 | geliefert, gekennzeichnet |
| A-09 | Zutaten je Cocktail (Chai, Onyx, Pumpkin, Truffle) | Statisch, KI-Bild, Freisteller | zu generieren, gekennzeichnet | 03 | zu generieren |
| A-10 | Kinokamera-Rig | 3D echt | Tripo, geliefert | 02 (Film und Bild) | geliefert |
| A-11 | Bodoni als 3D-Schrift (Dein Name) | 3D echt | prozedural (TextGeometry) | 07 | Typeface vorhanden |
| A-12 | Glaswand (Drei Fragen) | 3D echt | prozedural | 07 | zu bauen |
| A-13 | Explosion in Pink (Kontakt) | 3D echt (Partikel) | prozedural | Kontakt | zu bauen |
| A-14 | Blitz aus dem Logo, 3D | 3D echt | prozedural (SVG-Extrusion) | Menü, Kontakt | Logo-Pfad nötig |
| A-15 | Logo und Wortmarke als Pfade | Statisch, SVG | von Pia-Alice oder Nachbau | überall | fehlt (Pfadversion) |
| A-16 | Illustration als Vektor | Statisch, SVG | von Pia-Alice (F-010) | 2D-Fallbacks | fehlt |
| A-17 | Set-Fotos (Dreh, Rig, Messe, Reel-Still) | Statisch, echt | geliefert (`public/editorial/`) | 02 | geliefert, Bearbeitung offen (F-020) |
| A-18 | Porträts (Pia-Alice, Kollektiv) | Statisch, echt | geliefert (`public/about/team/`) | Das Haus | geliefert |
| A-19 | Beweisstücke: Portfolio-Bilder | Statisch, echt | geliefert (`public/portfolio/**`) | 05, Archiv | geliefert, Freigaben offen (F-003) |
| A-20 | Beweisstücke: Filme und Reels | Bewegtbild, echt | geliefert (`public/video/`, `public/portfolio/video/`) | 05, Archiv | geliefert, 1080p fehlt (F-021) |
| A-21 | Umgebungslicht (Kerzen-HDRI) | 3D (Licht) | prozedural (Lightformer) | alle dunklen Kapitel | zu bauen |
| A-22 | Körnung, Vignette, Scanlinien | Overlay | prozedural (CSS/SVG) | alle | aus Vorschau übernehmbar |
| A-23 | OG-Bilder, Favicon, App-Icon | Statisch | Render aus A-01/A-03 | Meta | zu rendern |
| A-24 | Stiletto-Bildfolge (Handy) | Bildfolge | Render aus A-01 | 01 (Stufe C) | PoC-Render vorhanden |

---

## Materialien (gemeinsam für alle 3D-Objekte)

| Nr. | Material | Definition (Three.js, MeshPhysicalMaterial) |
|---|---|---|
| M-01 | **Rosa Glas** | color `#ff6fa3`, transmission 0,88–0,96, thickness 1,5–2,5, ior 1,5, roughness 0,06–0,1, clearcoat 1, attenuationColor `#FB003F`, attenuationDistance 5–6, envMapIntensity 1,6–2,0. Signatur, Karten, Wand, Medaillon im Titel. |
| M-02 | **Creme-Porzellan** | color `#fff4ea`, roughness 0,45, clearcoat 0,8, clearcoatRoughness 0,22, Linien emissiv Pink (emissiveMap aus Textur, Intensität 0,12). Medaillon in hellen Kapiteln. |
| M-03 | **Pink-Lack** | color `#FB003F`, roughness 0,18, clearcoat 1. Innensohle des Stilettos, Absatzkappe, Akzente. |
| M-04 | **Seide** | eigener Shader: Anisotropes Glanzlicht entlang der Bandrichtung, Farbe aus Verlauf Pink → Rosé → Hellrosa, Rückseite dunkler. Fallback: MeshPhysicalMaterial mit sheen 1, sheenColor `#FFB3C8`, sheenRoughness 0,4. |

## Licht (gemeinsam)

| Nr. | Licht | Definition |
|---|---|---|
| L-01 | **Dunkle Kapitel** | Umgebung: RoomEnvironment oder eigener Lightformer-Raum (A-21). Key: warmweiß `#fff1e6` von oben rechts, Stärke 2,2–2,4. Fill: Rosé `#FF5C9E` von links, 1,4–1,6. Kerze: Punktlicht Koralle `#FF8A5B` unten, Abfall 2. Tone Mapping ACES, Exposure 1,05. |
| L-02 | **Helle Kapitel** | Umgebung gedämpft (0,7–0,9). Key: `#fff6ea` von oben links, 2,4. Fill: Rosé 0,9 von rechts unten. Keine Kerze. Exposure 1,1. Schatten weich, nur von Objekten auf das Band. |

---

## Asset-Blätter

### A-01 · Stiletto aus rosa Glas · Signatur-Objekt

- **Zweck:** Das eine Objekt, das die Startseite zusammenhält. Es macht das Versprechen zur Handlung: Brav war gestern, der Schuh tritt das Wort weg. Es kehrt in fünf Kapiteln wieder und wird so zur Figur, nicht zur Dekoration.
- **Aussehen:** Klassischer Pumps mit spitzer Zehe, tiefem Ausschnitt, Absatz 10,5 cm bei 24 cm Länge, Absatz leicht nach vorn geschwungen, Fersenkappe hoch. Keine Schnalle, kein Logo. Glatt, skulptural, wie ein Ausstellungsstück aus Glas.
- **Material:** M-01 Rosa Glas außen, M-03 Pink-Lack innen (Innensohle, Absatzkappe). Die Lackinnenseite scheint durch das Glas und gibt dem Schuh Tiefe.
- **Licht:** L-01 in dunklen Kapiteln, L-02 in hellen. Zusätzlich ein schmales Kantenlicht in Rosé von hinten, damit die Silhouette auf Ink lesbar bleibt.
- **Tiefenebene:** E1, immer vor der Typografie (E3), nie hinter ihr. Ausnahme Kapitel 07: hinter der Glaswand.
- **Interaktion:** Kapitel 01: folgt dem Zeiger leicht (Neigung bis 8°). Hover: Glanzlicht wandert. Kapitel 05: Klick auf den Schuh blättert das Karussell weiter. Kapitel 07: steht neben dem Namen, kippt beim Tippen. Am Handy: Gyroskop (nach Zustimmung) oder nichts.
- **Animation:** Kapitel 01 (scrollgebunden, 0–100 %): kommt von rechts, drei Schritte über die Headline, tritt die Buchstaben von „Brav“ weg (sie fallen mit Schwerkraft, drehen, verschwinden), geht links hinaus. Kapitel 02: steht auf dem Seidenband, das Band wechselt die Farbe je Leistung. Kapitel 03: stellt den Cocktail ab (Schuh kurz im Bild). Kapitel 05: lehnt an der mittleren Glaskarte. Kapitel 07: steht neben dem Namen. Kontakt: der Schuh tritt in die Explosion (Auslöser). Zwischen den Kapiteln: fliegt im Bogen weiter (Honey-Lab-Prinzip), nie schneller als 0,8 s je Flug, Easing `power3.inOut`.
- **Dateiformat:** Prozedural: kein File, Code `experiments/stiletto/stiletto.js` (PoC). Fein: GLB mit Draco, ein Mesh, 40k–80k Dreiecke, keine Texturen (Materialien im Code). Bildfolge (A-24): WebP, 48 Bilder.
- **Desktop-Umsetzung:** Stufe A: Glas mit Transmission (Rendertarget), Schatten auf das Band, 60 fps. Stufe B: Transmission aus, stattdessen MeshPhysicalMaterial transparent mit Fresnel-Glanz, 30 fps.
- **Handy-Fallback:** Stufe C: Bildfolge A-24, Bild je Scrollposition, Headline-Buchstaben fallen als DOM-Animation (CSS transform), kein WebGL.
- **Optimierung:** Ein Objekt, einmal geladen, über alle Kapitel wiederverwendet (ein Mesh, Position per Scroll). Draco, Mesh unter 1 MB. Transmission nur, wenn `tier === "A"`. Beim Verlassen des Viewports: Rendern pausieren.
- **Herkunft und nächster Schritt:** PoC prozedural (Three.js), damit Form und Bewegung ohne Produktionskosten geprüft werden können. Für die Endfassung empfehle ich **Blender** (Briefing B-01), weil die Zehe, der Ausschnitt und die Fersenkappe bei einem Couture-Objekt sauber sein müssen. Alternative, wenn Pia-Alice einen echten Pumps fotografiert: Tripo aus Foto, dann in Blender nachgearbeitet.

### A-02 · Medaillon, Fassung 1 (Porzellan)

- **Zweck:** Die Banditin als Objekt in hellen Kapiteln. Signatur-Moment „zeichnet sich in Licht“ (Linien leuchten nacheinander).
- **Aussehen:** Flaches Relief, Fläche Creme, Linien der Illustration erhaben in Pink, Haar läuft über den Rand. Render: `../04-creative-direction/previews/banditin-render.png`.
- **Material:** M-02 Creme-Porzellan, Linien emissiv.
- **Licht:** L-02. Kantenlicht Rosé.
- **Tiefenebene:** E2.
- **Interaktion:** Zeiger kippt bis 12°, Licht wandert mit. Hover auf den Linien: Leuchten verstärkt sich.
- **Animation:** Beim ersten Erscheinen leuchten die Linien nacheinander auf (Maske über die emissive Textur, 2,4 s). Sonst ruhig, leichtes Atmen (Rotation ±1°, 6 s).
- **Dateiformat:** GLB Draco, 150k Dreiecke, 1,25 MB (`public/models/banditin.glb`). Ziel: auf 60k reduzieren (gltf-transform simplify), Texturen auf 1024 belassen.
- **Desktop:** 3D echt, Stufe A und B.
- **Handy-Fallback:** Stufe C: WebP-Render (zwei Winkel, Überblendung) oder Vektor-Illustration (A-16) mit CSS-Linienanimation.
- **Optimierung:** Rückseite nie sichtbar (Kamera begrenzt), Backface Culling. Lazy load nach dem Titel.

### A-03 · Medaillon, Fassung 2 (Glas-Hologramm)

- **Zweck:** Die Banditin im Titel, neben dem Stiletto, als Zeichen, das bleibt, wenn der Schuh weitergeht.
- **Aussehen:** Dasselbe Motiv, glatter, flacher. Als Glas: die Linien brechen das Licht, dazu Scanlinien und Flackern in Pink (Overlay, E0). Render: `../04-creative-direction/previews/banditin-2-render.png`, Vorschau `AB-desktop.png`.
- **Material:** M-01 Rosa Glas, emissiveMap aus der Textur, Intensität 0,3.
- **Licht:** L-01.
- **Tiefenebene:** E2, hinter dem Stiletto (E1), vor der Headline (E3). Die Headline bricht durch das Glas.
- **Interaktion:** Zeiger kippt bis 12°; beim Hover flackert das Hologramm kurz (0,3 s).
- **Animation:** Dreht sich beim Laden aus dem Dunkel in den Raum (1,8 s), Linien leuchten nacheinander. Beim Scrollen bleibt es am rechten Rand, wird kleiner und verschwindet ins Menü (dort ersetzt es die Wortmarke als Icon). 
- **Dateiformat:** GLB Draco, 1,25 MB (`public/models/banditin-relief-2.glb`). Ziel 60k Dreiecke.
- **Desktop:** Stufe A: Transmission. Stufe B: transparentes Material ohne Transmission.
- **Handy-Fallback:** Stufe C: WebP-Render auf Ink mit CSS-Scanlinien.
- **Optimierung:** Wie A-02. Nur ein Medaillon je Kapitel geladen.
- **Offen:** F-017 Glas oder Porzellan im Titel.

### A-04 · Seidenband

- **Zweck:** Das Band, das helle Kapitel verbindet und je Leistung die Farbe wechselt (Pink, Teal, Koralle, Gelb). Der Stiletto steht darauf.
- **Aussehen:** Ein breites Band (Verhältnis Breite:Dicke 40:1), das in weichen S-Kurven durch das Kapitel läuft, sich dreht und dabei Licht fängt. Kanten leicht geweitet (Stoff, kein Plastik).
- **Material:** M-04 Seide.
- **Licht:** L-02, ein zusätzliches Streiflicht entlang des Bands für den Glanz.
- **Tiefenebene:** E4, teils vor, teils hinter Fotos (das Band läuft durch das Bild).
- **Interaktion:** Zeiger erzeugt eine leichte Welle im Band (Verschiebung der Kurve, gedämpft). Hover auf eine Leistung: Band färbt sich auf ihre Farbe um (0,6 s).
- **Animation:** Beim Scrollen läuft das Band weiter (Kurve wird entlang des Pfads verschoben), ständig leichtes Wogen (Noise auf den Kontrollpunkten, Amplitude 2 % der Breite, 4 s).
- **Dateiformat:** Prozedural: TubeGeometry mit flachem Querschnitt entlang einer CatmullRom-Kurve, 400 Segmente. Kein File.
- **Desktop:** Stufe A/B: 3D echt. Shader-Variante (A) oder sheen-Material (B).
- **Handy-Fallback:** Stufe C: SVG-Pfad mit Verlauf (wie in `AB2.html`), CSS-Animation des Verlaufs, Farbwechsel per CSS-Variable.
- **Optimierung:** Ein Band je Kapitel, Geometrie wird aktualisiert statt neu gebaut.

### A-05 · Glaskarten (Beweisstücke)

- **Zweck:** Das Karussell aus fünf Glaskarten im Bogen (Sculpture-Gallery-Prinzip), jede Karte ein Beweisstück.
- **Aussehen:** Hochformat 4:5, Ecken 24 px, mattes rosa Glas, gekörnt; darin das Bild oder der Film, leicht unscharf, scharf nur in der Mitte. Unter der Karte Nummer und Titel (echter DOM-Text).
- **Material:** M-01 mit roughness 0,25 (matter) und Körnung über die Normal Map (prozeduraler Noise 512).
- **Licht:** L-01, Saal (A-06) als Umgebung.
- **Tiefenebene:** E4 (Karten), E5 (Bilder darin).
- **Interaktion:** Pfeile, Tastatur (← →), Wischen, Klick auf eine seitliche Karte rückt sie in die Mitte. Klick auf die Mitte öffnet das Beweisstück. Hover: Karte hebt sich 2 cm, Licht wandert.
- **Animation:** Beim Wechsel rücken alle Karten eine Position im Bogen weiter (0,7 s, `power2.inOut`), die neue Mitte wächst auf 1,25, der Titel überblendet, die Punkte wandern. Beim Scrollen in das Kapitel: Kamera nähert sich (Annäherung, keine Umkreisung).
- **Dateiformat:** Prozedural (RoundedBox oder ExtrudeGeometry mit Shape). Bilder: WebP 800 × 1000, Filme: MP4 H.264 720 × 900, Poster WebP.
- **Desktop:** Stufe A: Transmission mit Videotextur. Stufe B: transparentes Glas ohne Transmission, Bilder statt Filme.
- **Handy-Fallback:** Stufe C: CSS-3D-Karussell (perspective, rotateY), gleiche Logik, Glas als backdrop-filter.
- **Optimierung:** Nur die mittlere Karte spielt Video, Nachbarn zeigen Poster. Fünf Karten im Speicher, nicht alle Beweisstücke.

### A-06 · Der Saal (Hintergrund Beweisstücke)

- **Zweck:** Der unscharfe Raum hinter den Glaskarten: Tiefe, warmes Licht, Museum. Nimmt die Idee aus unserer Erkundung „Der Saal“ auf.
- **Aussehen:** Dunkler Saal mit hohen Fenstern oder Vitrinen, Licht in Koralle und Rosé, alles unscharf (Bokeh), keine lesbaren Details, keine erkennbaren Kunstwerke.
- **Material/Licht:** nur im Render relevant.
- **Tiefenebene:** E6.
- **Interaktion:** Parallax auf den Zeiger (2 %).
- **Animation:** Langsame Lichtverschiebung (zwei Bilder überblenden, 12 s).
- **Dateiformat:** Zwei Standbilder WebP 2560 × 1440 (unter 350 KB) oder ein 8-s-Loop MP4 1920 × 1080 (unter 2 MB).
- **Desktop:** Standbild-Überblendung oder Loop.
- **Handy-Fallback:** Ein Standbild 1280 × 720.
- **Optimierung:** Bokeh im Render, nicht im Browser. Kein eigener WebGL-Aufwand.
- **Herkunft:** **Blender**-Render (Briefing B-02) oder Render aus unserer Three.js-Szene `components/webgl/Saal.tsx` mit Tiefenunschärfe. Kein KI-Bild, damit keine Fremdkunst erscheint.

### A-07 · Cocktailglas (Coupe)

- **Zweck:** Das Glas im Schaustück „Die Bar“, das beim Wechsel kippt, und das Objekt der Leistung Web.
- **Aussehen:** Coupe-Glas, dünnwandig, leer oder mit Flüssigkeit in der Cocktailfarbe.
- **Material:** M-01, transmission 0,98, thickness 0,4 (dünn). Flüssigkeit: eigenes Material, Farbe je Cocktail.
- **Licht:** L-01.
- **Tiefenebene:** E2.
- **Interaktion:** Hover kippt es (bis 10°), Klick wechselt den Cocktail.
- **Animation:** Beim Cocktailwechsel: Glas dreht sich (0,5 s), Flüssigkeit wechselt die Farbe, Zutaten (A-09) fliegen herein.
- **Dateiformat:** Prozedural: LatheGeometry aus einem Profil mit 12 Punkten. Alternativ Tripo (F-018), falls Pia-Alice es liefert.
- **Desktop:** 3D echt.
- **Handy-Fallback:** Die KI-Cocktailbilder (A-08) als Freisteller mit CSS-Kipp.
- **Optimierung:** Ein Glas, Farbe als Uniform.

### A-08 · Vier Ombra-Cocktails (KI-Bilder, gekennzeichnet)

- **Zweck:** Die Bilder des Schaustücks „Die Bar“: Chai, Onyx, Pumpkin, Truffle. Zeigt, wie eine Bar-Website von Bandita aussieht. **Kein Kunde, kein erfundener Name.** Im Kapitel steht sichtbar: „Schaustück. Bilder KI-generiert.“
- **Aussehen:** Freisteller der vier Gläser (`public/cocktails/{chai,onyx,pumpkin,truffle}.webp`).
- **Tiefenebene:** E5, mit 3D-Glas (A-07) davor.
- **Interaktion:** Wechsel per Pfeil, Wischen, Tastatur.
- **Animation:** Beim Wechsel schiebt sich das neue Bild waagrecht herein (Kiwi-Prinzip), die ganze Seite färbt sich um (CSS-Variablen: Chai Gold `#C9924A`, Onyx `#2A1F2E`, Pumpkin Koralle `#FF8A5B`, Truffle Rosé-Braun `#7A4A4A`; Farben noch gegen die Bilder zu prüfen).
- **Dateiformat:** WebP mit Alpha, 1200 px Höhe, unter 150 KB je Bild.
- **Desktop/Handy:** gleich; am Handy ohne 3D-Glas.
- **Optimierung:** Vorladen des nächsten Bilds.

### A-09 · Zutaten je Cocktail (KI-Freisteller, gekennzeichnet)

- **Zweck:** Die „Kiwischeiben“: je Cocktail drei bis vier Zutaten, die um die Headline fliegen.
- **Aussehen:** Chai: Sternanis, Zimtstange, Kardamom. Onyx: Brombeere, schwarze Johannisbeere, Lakritz. Pumpkin: Kürbisspalte, Muskatnuss, Zimt. Truffle: Kakaobohne, Trüffelscheibe, Haselnuss. Hart ausgeleuchtet, Studio, glänzend, auf Schwarz freigestellt.
- **Tiefenebene:** E2 (vor der Headline) und E4 (hinter ihr), je Zutat anders, für Tiefe.
- **Interaktion:** Zeiger-Parallax (Zutaten vorn bewegen sich stärker).
- **Animation:** Fliegen beim Wechsel aus dem Rand herein (0,8 s, versetzt um 80 ms), drehen langsam, schweben (Noise).
- **Dateiformat:** WebP mit Alpha, 600 px, unter 60 KB. 14 Bilder.
- **Desktop/Handy:** 2D-Ebenen in beiden Fällen (bewusst kein 3D, der Effekt lebt von Tempo, nicht von Geometrie). Am Handy zwei Zutaten statt vier.
- **Herkunft:** KI-Bild (Briefing B-03, Prompts), freigestellt mit rembg, gekennzeichnet im Kapitel.

### A-10 · Kinokamera-Rig

- **Zweck:** Objekt der Leistung Film und Bild in Kapitel 02.
- **Aussehen:** Vorhanden (`public/models/kinokamera.glb`, 0,8 MB).
- **Material:** Original-Texturen (JPEG, bleiben), Metall dunkel, ein Akzent in Pink (Rec-Leuchte, emissiv).
- **Licht:** L-02.
- **Tiefenebene:** E2.
- **Interaktion:** Hover dreht die Kamera zum Besucher (sie „filmt“ ihn), Rec-Leuchte geht an.
- **Animation:** Beim Erscheinen: Schwenk aus dem Band heraus (0,9 s).
- **Dateiformat:** GLB Draco, vorhanden. Ziel 80k Dreiecke.
- **Desktop:** 3D echt.
- **Handy-Fallback:** WebP-Render, zwei Winkel.
- **Optimierung:** Lazy load im Kapitel 02.

### A-11 · Bodoni als 3D-Schrift („Dein Name“)

- **Zweck:** Signatur-Moment 2: Der Name des Besuchers in Bodoni hinter Glas, gebrochen und in Pink beleuchtet.
- **Aussehen:** Extrudierte Bodoni Moda 500, Tiefe 8 % der Kapitalhöhe, Kanten gefast.
- **Material:** M-03 Pink-Lack oder Creme-Porzellan; hinter der Glaswand (A-12).
- **Licht:** L-01, zusätzlich Lichtstreifen in Pink, der über die Buchstaben wandert.
- **Tiefenebene:** E3 (hinter E4 Glaswand).
- **Interaktion:** Während des Tippens erscheinen Buchstaben einzeln (jeder fällt 0,3 s aus der Höhe und landet).
- **Animation:** Nach dem letzten Buchstaben: Lichtstreifen fährt einmal durch (1,2 s).
- **Dateiformat:** `public/fonts/bodoni-500*.typeface.json` (vorhanden), TextGeometry zur Laufzeit.
- **Desktop:** 3D echt.
- **Handy-Fallback:** DOM-Text in Bodoni mit CSS-Schatten und `backdrop-filter` als Glas.
- **Optimierung:** Geometrie je Buchstabe cachen; Umlaute und Sonderzeichen prüfen (Typeface-JSON enthält Latin-1?). Zu prüfen in Phase 8.

### A-12 · Glaswand (Drei Fragen)

- **Zweck:** Die Wand, hinter der der Name steht.
- **Aussehen:** Eine Scheibe, die den Bildschirm füllt, mit leichter Welle (Noise), Kante sichtbar.
- **Material:** M-01, transmission 0,97, thickness 0,8, roughness 0,04, Normal Map aus Noise (prozedural).
- **Licht:** L-01.
- **Tiefenebene:** E4.
- **Interaktion:** Zeiger erzeugt eine Lichtbrechung, die ihm folgt (Verschiebung der Normal-Map-UV).
- **Animation:** Beim Scrollen kommt die Wand näher (Annäherung), bis sie den Rahmen füllt.
- **Dateiformat:** Prozedural (PlaneGeometry 64 × 64).
- **Desktop:** Stufe A: Transmission. Stufe B: `backdrop-filter: blur()` auf einem DOM-Element.
- **Handy-Fallback:** `backdrop-filter`, keine 3D.
- **Optimierung:** Die Wand ist die einzige Transmission im Kapitel.

### A-13 · Explosion in Pink (Kontakt)

- **Zweck:** Das Kapitel Kontakt beginnt mit einer Explosion in Pink: die Seite platzt in das Formular.
- **Aussehen:** 4.000 bis 12.000 Partikel (Glasscherben und Seidenfetzen: zwei Sprite-Typen) fliegen aus der Mitte, dahinter füllt Pink den Bildschirm.
- **Material:** Points mit Sprite-Textur (prozedural gezeichnet), additive Mischung.
- **Licht:** keines (unlit).
- **Tiefenebene:** E1 bis E4 (Tiefe durch Größe).
- **Interaktion:** Zeiger lenkt die Partikel ab (Abstoßung, Radius 15 % der Breite).
- **Animation:** Auslöser: der Stiletto tritt in die Mitte (A-01). Explosion 1,4 s, danach schweben die Partikel langsam (Noise) und fallen bei Scroll nach unten weg.
- **Dateiformat:** Prozedural.
- **Desktop:** Stufe A 12.000, Stufe B 4.000 Partikel.
- **Handy-Fallback:** CSS-Radialverlauf, der sich öffnet (clip-path circle), 400 DOM-Partikel entfallen; nur die Farbe explodiert.
- **Optimierung:** Ein BufferGeometry, Positionen im Shader berechnet (Zeit als Uniform), keine CPU-Updates.

### A-14 · Blitz aus dem Logo, 3D

- **Zweck:** Das Logo-Element als dickes Objekt für das Menü-Icon (Hover) und als Partikelquelle der Explosion.
- **Aussehen:** Extrudierter Blitz, Kanten gefast, 1,5 cm dick bei 10 cm Höhe.
- **Material:** M-03 Pink-Lack; im Menü Creme.
- **Licht:** L-01/L-02.
- **Tiefenebene:** E1 (Menü, über allem).
- **Interaktion:** Hover im Menü: der Blitz dreht sich einmal um die Hochachse (0,6 s).
- **Animation:** Keine Dauerbewegung.
- **Dateiformat:** Prozedural aus SVG-Pfad (SVGLoader + ExtrudeGeometry). **Braucht A-15** (Logo als Pfade).
- **Desktop:** 3D echt im Menü nur Stufe A; sonst SVG.
- **Handy-Fallback:** SVG mit CSS-Rotation.
- **Optimierung:** eine Geometrie, 2k Dreiecke.

### A-15 · Logo und Wortmarke als Pfade

- **Zweck:** Saubere SVGs ohne eingebettetes PNG und ohne Google-Fonts-Text, für Menü, Footer, OG, 3D-Extrusion.
- **Aussehen:** Identisch mit dem Original (D-003).
- **Dateiformat:** SVG, Pfade, viewBox, ohne Schrift-Import. Farben als `currentColor`.
- **Herkunft:** von Pia-Alice (Original-Datei des Gestalters) oder Nachbau durch uns nach Vorlage (nur mit Freigabe, D-003).
- **Desktop/Handy:** gleich.
- **Optimierung:** unter 8 KB, SVGO.

### A-16 · Illustration als Vektor

- **Zweck:** 2D-Fallbacks des Medaillons (Linien, die sich zeichnen, per CSS `stroke-dashoffset`), Sticker, Druck.
- **Dateiformat:** SVG, Pfade, Strichstärke als Linie (nicht als Fläche), damit die Zeichenanimation geht.
- **Herkunft:** von Pia-Alice (F-010). Falls nicht vorhanden: Nachzeichnen in Illustrator (manuell, kein Auto-Trace, weil die Linien die Marke sind). Briefing B-04.
- **Status:** fehlt.

### A-17 · Set-Fotos (echt)

- **Zweck:** Kapitel 02 Am Set: Bandita bei der Arbeit. Schwarzweiß mit einem Objekt in Pink (Konzept A).
- **Vorhanden:** `public/editorial/set-dreh.jpg`, `set-rig.jpg`, `set-messe-rowa.jpg`, `reel-happy-place.jpg`.
- **Bearbeitung:** Schwarzweiß-Umwandlung (Kontrast hoch, Körnung leicht), ein Objekt pro Bild in Pink maskiert (Kamera-Leuchte, Mikrofon, Lippen; Auswahl mit Pia-Alice, F-020). Masken als separater Kanal (WebP mit Alpha), damit der Hover das Objekt färbt.
- **Tiefenebene:** E5.
- **Interaktion:** Hover: das Pink-Objekt leuchtet auf, Bild bekommt leichte Tiefe (Parallax 3 %).
- **Animation:** Schieben sich beim Scrollen asymmetrisch ein (Maske, 0,9 s).
- **Dateiformat:** WebP 1600 px lang, unter 200 KB, plus Masken-WebP.
- **Desktop/Handy:** gleich; am Handy Bilder 1000 px.
- **Offen:** Mehr Fotos vom Set wären gut (Briefing B-05).

### A-18 · Porträts (echt)

- **Zweck:** Das Haus: Pia-Alice und das Kollektiv (Steckbriefe).
- **Vorhanden:** `public/about/team/*.jpg`, `public/about/pia-vineyard.jpg`.
- **Bearbeitung:** Einheitlich Schwarzweiß, ein Pink-Akzent je Porträt nach Wahl der Person.
- **Dateiformat:** WebP 900 × 1125, unter 120 KB.
- **Interaktion:** Hover: Steckbrief klappt auf (DOM).
- **Offen:** Freigabe der Personen (F-007), fehlende Porträts der Film- und KI-Leute.

### A-19 · Beweisstücke: Portfolio-Bilder (echt)

- **Zweck:** Inhalt der Glaskarten und der Archivseite.
- **Vorhanden:** `public/portfolio/**`, 17 Stationen, 34 Bilder unter 1200 px.
- **Bearbeitung:** Nummerierung nach Phase 3 (Beweisstück 001 …), Zuschnitt 4:5 für Karten, Originalformat im Archiv.
- **Dateiformat:** WebP, Karte 800 × 1000, Archiv bis 1600 px.
- **Offen:** Kundenfreigaben (F-003, F-009). Ohne Freigabe erscheint die Station ohne Kundennamen oder gar nicht. Höhere Auflösungen von Pia-Alice erbeten.

### A-20 · Beweisstücke: Filme und Reels (echt)

- **Zweck:** Bewegte Beweisstücke in den Glaskarten.
- **Vorhanden:** `public/video/reel-*.mp4` (540 × 960), `cocktail.mp4` (640 × 866), `portfolio/video/deutschland-gta.mp4` (1280 × 720), `portugal-reel-0{1,2}.mp4` (720 × 1280), `portfolio/hotel/reel.mp4`.
- **Dateiformat:** MP4 H.264 für Karten (720 × 900, 6 s Loop, stumm, unter 1,5 MB) und WebM VP9 als Alternative; Poster WebP.
- **Desktop:** Videotextur im Glas (Stufe A), sonst `<video>` im DOM.
- **Handy-Fallback:** Poster, Video erst bei Tipp.
- **Offen:** Ein Film in 1080p 16:9 für die Archivseite (F-021).

### A-21 · Umgebungslicht (Kerzen-HDRI)

- **Zweck:** Die Reflexionen im Glas (Stiletto, Karten, Medaillon): warm, mit zwei bis drei Lichtflecken, nicht das neutrale Studio.
- **Aussehen:** Dunkler Raum mit einem warmen Fenster oben rechts, einem Rosé-Streifen links, einer Kerze unten.
- **Dateiformat:** Prozedural (drei Lightformer in einem Environment, PMREM), kein File. Alternative: kleines HDR 512 × 256 aus Blender (unter 200 KB).
- **Desktop/Handy:** gleich (einmal berechnet).

### A-22 · Körnung, Vignette, Scanlinien (Overlays)

- **Zweck:** Der Filmlook der dunklen Kapitel, die Hologramm-Anmutung des Medaillons.
- **Dateiformat:** CSS/SVG (feTurbulence), wie in den Vorschauen. Keine Bilddatei.
- **Tiefenebene:** E0.
- **Optimierung:** `pointer-events: none`, `will-change` sparsam, auf dem Handy Körnung 4 % statt 8 %.

### A-23 · OG-Bilder, Favicon, App-Icon

- **Zweck:** Vorschaubilder für Links und Social, Icons.
- **Aussehen:** OG: Stiletto auf Ink mit „Brav war gestern.“, 1200 × 630. Favicon: Medaillon-Marke in Pink, 32/180/512.
- **Herkunft:** Render aus A-01 und A-03 (Playwright-Screenshot der Szene), dann WebP/PNG.
- **Dateiformat:** PNG 1200 × 630 unter 300 KB; ICO/PNG/SVG für Icons.

### A-24 · Stiletto-Bildfolge (Handy-Fallback des Signatur-Objekts)

- **Zweck:** Stufe C sieht den Schuh gehen, ohne WebGL.
- **Aussehen:** 48 Bilder des PoC-Laufs auf transparentem Hintergrund (nur der Schuh), die Headline bleibt DOM-Text.
- **Dateiformat:** WebP-Sequenz 48 × (600 × 400), gesamt unter 900 KB, oder ein MP4 mit Alpha (HEVC) für iOS plus WebM VP9 mit Alpha für Android.
- **Desktop:** nicht genutzt.
- **Handy-Fallback:** Bild je Scrollposition (Canvas 2D), Buchstaben fallen per CSS.
- **Herkunft:** Render aus A-01 mit transparentem Hintergrund (Playwright, `alpha: true`). Der jetzige PoC-Render (`experiments/stiletto/stiletto-poc.mp4`) ist der Nachweis, nicht die Lieferung.

---

## Prozedural oder Blender: die Entscheidung

| Prozedural (Three.js) | Blender |
|---|---|
| A-04 Seidenband, A-05 Glaskarten, A-07 Cocktailglas, A-11 3D-Schrift, A-12 Glaswand, A-13 Explosion, A-14 Blitz, A-21 Licht, A-22 Overlays; A-01 Stiletto als PoC | A-01 Stiletto (Feinmodell), A-06 Der Saal (Render) |

Regel: Alles, was aus Kurven, Formeln oder Text entsteht, bleibt im Code. Nur die zwei Objekte, bei denen die Form selbst die Botschaft ist (der Schuh, der Raum), gehen nach Blender. Tripo bleibt für alles, was Pia-Alice selbst liefern möchte (F-018).

## Was fehlt und von wem es kommt

| Von Pia-Alice | Von uns |
|---|---|
| Logo und Wortmarke als Pfade (A-15), Illustration als Vektor (A-16), Kundenfreigaben (A-19), ein Film in 1080p (A-20), Freigabe der Fotoauswahl (A-17), fehlende Porträts (A-18), optional Tripo-Cocktailglas (A-07) | Stiletto Feinmodell (A-01), Saal-Render (A-06), Zutaten-KI-Bilder (A-09), alle prozeduralen Objekte, Bildfolgen, OG-Bilder |
