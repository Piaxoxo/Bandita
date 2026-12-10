# Produktionsbriefings · Phase 6

Für alles, was nicht im Code entsteht. Nummern beziehen sich auf `asset-inventory.md`.

## B-01 · Stiletto, Feinmodell (Blender) · für A-01

**Ziel:** Ein Pumps aus einem Stück, sauber genug für Nahaufnahmen aus Glas. Keine Nähte, keine Schnallen, kein Logo. Couture, nicht Katalog.

**Maße (cm):** Länge 24, Absatz 10,5 (gemessen von der Standfläche bis zur Sohle hinten), Ballenbreite 8,4, Taille 6, Fersenbreite 5,5. Zehe spitz, Spitze 0,5 breit, leicht aufgebogen (Toe Spring 0,3). Ausschnitt (Vamp) endet bei 12,5 von der Spitze, Fersenkappe beginnt bei 16,5, Kappenhöhe hinten 5,5. Absatz: Ansatz 2,5 × 2,5, Spitze Ø 0,9, Absatz schwingt 0,9 nach vorn.

**Schritte:**
1. Sohlenumriss als Bézier-Kurve in der Draufsicht (Profilpunkte aus `experiments/stiletto/stiletto.js`, Funktion `halfWidth`). Kurve in ein Mesh wandeln, extrudieren 0,7, Kanten mit Bevel 0,15 (3 Segmente).
2. Sohle an die Sprengung anlegen: Simple-Deform (Bend) oder Lattice entlang der x-Achse mit der Kurve `soleY` (flach bis zum Ballen, dann Anstieg auf 10,5).
3. Oberteil: aus der Sohle die Außenkante kopieren, nach oben extrudieren und mit Proportional Editing formen: Zehenbox 3,9 hoch am Ballen, zum Ausschnitt auslaufend; Fersenkappe 5,5 hoch, zum Ausschnitt auslaufend. Solidify 0,12. Subdivision 2.
4. Ausschnitt (Topline) glätten: Kante mit Bevel 0,08, damit das Glas eine Kante zum Brechen hat.
5. Absatz: Zylinder, 24 Seiten, oben 2,5 breit, unten 0,9; Kurve nach vorn mit Simple-Deform (Bend 6°). Kappe als eigenes Objekt, 0,5 hoch.
6. Innensohle: aus der Sohlenoberfläche, 0,9 skaliert, als eigenes Objekt (bekommt Lack, nicht Glas).
7. Alles joinen außer Innensohle und Kappe (drei Objekte: `shoe_glass`, `shoe_lacquer`, `heel_tip`). Normalen prüfen (alle nach außen).
8. Decimate auf 60k Dreiecke gesamt, Shade Smooth mit Auto Smooth 40°.
9. Export: glTF Binary, Apply Modifiers, keine Materialien nötig (Materialien im Code), Y up, Maßstab 1 Einheit = 1 cm. Dann `gltf-transform draco in.glb out.glb`.

**Abnahme:** Von drei Seiten rendern (vorn, Dreiviertel, hinten), Silhouette gegen Referenz prüfen, Kanten müssen Licht fangen. Datei unter 1 MB.

**Blender-Skript (Start, erzeugt die Sohle und den Absatz nach den Formeln; Oberteil bleibt Handarbeit):**

```python
import bpy, bmesh, math

L, HEEL, BALL = 24.0, 10.5, 7.5

def half_width(x):
    t = x / L
    s = min(max((t - 0) / 0.42, 0), 1); s = s * s * (3 - 2 * s)
    toe = (s ** 0.55) * 4.2
    waist = 1 - 0.28 * math.exp(-((t - 0.62) / 0.13) ** 2)
    heel = math.sqrt(max(0, 1 - ((t - 0.86) / 0.14) ** 2)) if t > 0.86 else 1
    return max(0.05, toe * waist * heel)

def sole_y(x):
    if x <= BALL: return 0.15 * (1 - x / BALL) ** 2
    t = (x - BALL) / (L - BALL); s = t * t * (3 - 2 * t)
    return HEEL * (s ** 1.35)

def make_sole(name="shoe_sole", thick=0.7, n=96):
    bm = bmesh.new()
    top, bot = [], []
    for i in range(n + 1):
        x = L * i / n; w = half_width(x); y = sole_y(x)
        top.append([bm.verts.new((x, -w, y)), bm.verts.new((x, w, y))])
        bot.append([bm.verts.new((x, -w, y - thick)), bm.verts.new((x, w, y - thick))])
    for i in range(n):
        bm.faces.new((top[i][0], top[i][1], top[i+1][1], top[i+1][0]))
        bm.faces.new((bot[i][1], bot[i][0], bot[i+1][0], bot[i+1][1]))
        bm.faces.new((top[i][1], bot[i][1], bot[i+1][1], top[i+1][1]))
        bm.faces.new((bot[i][0], top[i][0], top[i+1][0], bot[i+1][0]))
    bm.faces.new((top[0][0], bot[0][0], bot[0][1], top[0][1]))
    bm.faces.new((top[n][1], bot[n][1], bot[n][0], top[n][0]))
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    bev = ob.modifiers.new("Bevel", "BEVEL"); bev.width = 0.15; bev.segments = 3
    return ob

def make_heel(name="shoe_heel"):
    hx = L - 2.6; top = sole_y(hx) - 0.6
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=1.25, radius2=0.42, depth=top, location=(hx, 0, top / 2))
    ob = bpy.context.object; ob.name = name
    bend = ob.modifiers.new("Bend", "SIMPLE_DEFORM"); bend.deform_method = "BEND"; bend.angle = math.radians(6); bend.deform_axis = "Y"
    return ob

make_sole(); make_heel()
# Oberteil (Zehenbox, Fersenkappe) von Hand: Kante der Sohle extrudieren, siehe Schritt 3.
```

Alternative Route, falls Pia-Alice einen echten Pumps hat: Foto von der Seite, Dreiviertel und oben, auf hellem Grund, **Tripo** erzeugen, in Blender säubern (Decimate, Normalen, Innensohle trennen). Schneller, aber die Form ist dann der Schuh aus dem Schrank, nicht das Couture-Stück.

## B-02 · Der Saal, Render (Blender) · für A-06

**Ziel:** Zwei Standbilder und ein 8-Sekunden-Loop eines dunklen Saals, unscharf, warm. Kein erkennbares Kunstwerk, kein realer Ort.

**Szene:** Raum 30 × 12 × 9 m, Boden dunkler Stein (Roughness 0,3), Wände Ink `#1A1216`, drei hohe Fenster rechts (Area Lights warmweiß 3000 K, 400 W), links Rosé-Streifenlicht `#FF5C9E` (Area 2 × 0,2 m, 150 W), vorn unten Kerze Koralle `#FF8A5B` (Point 40 W). Fünf Sockel in der Tiefe (Zylinder), darauf nichts oder abstrakte Glasformen (Icosphere, Glass BSDF rosé). Kamera 35 mm, f/1.4, Fokus auf 1 m (alles dahinter unscharf), Höhe 1,4 m.

**Render:** Cycles, 512 Samples, Denoise, 2560 × 1440. Bild 1: Licht aus den Fenstern. Bild 2: Fenster gedimmt, Kerze stärker. Loop: Kamera 20 cm nach vorn, Kerze flackert (Noise auf der Stärke), 192 Frames bei 24 fps, Export MP4 H.264 CRF 20, dann `ffmpeg -vf scale=1920:-2` unter 2 MB.

**Abnahme:** Nichts Lesbares, nichts Erkennbares. Nur Licht und Tiefe.

## B-03 · Zutaten-Bilder (KI, gekennzeichnet) · für A-09

Generiert, freigestellt (rembg isnet-general-use), als KI-Bild gekennzeichnet im Kapitel und in `delivered.md`. Niemals als Foto ausgegeben.

**Grundprompt (EN, für Bildmodelle):**
`studio product photography of a single [OBJECT], isolated on pure black background, hard directional key light from top right, glossy surface with specular highlights, slight pink rim light, ultra sharp, high detail, centered, no text, no props, no shadow on background`

**Objekte (14):**
- Chai: `star anise pod`, `cinnamon stick`, `three green cardamom pods`
- Onyx: `single ripe blackberry`, `cluster of blackcurrants`, `piece of black liquorice`
- Pumpkin: `wedge of raw pumpkin with skin`, `whole nutmeg seed`, `cinnamon stick` (zweite Variante), `pumpkin seed`
- Truffle: `single roasted cocoa bean`, `thin slice of black truffle`, `single hazelnut without shell`, `dark chocolate shard`

**Negativ:** `text, watermark, hands, plate, bowl, multiple objects, blur, soft light`.

**Nachbearbeitung:** 1024 × 1024, Freistellen, auf 600 px Kante beschneiden, WebP Qualität 82, unter 60 KB. Dateiname `public/bar/zutaten/{cocktail}-{objekt}.webp`. Eintrag in `delivered.md` mit Kennzeichnung „KI-Bild“.

## B-04 · Illustration als Vektor · für A-16

**Bitte an Pia-Alice:** Die Originaldatei der Illustration (AI, EPS, SVG oder PDF mit Pfaden) vom Gestalter. Falls es sie nicht gibt: Wir zeichnen manuell nach (Illustrator, Pfade mit Strichstärke, keine Flächen, kein Auto-Trace). Dafür brauchen wir die Freigabe, weil die Linien die Marke sind (D-003). Abnahme: Überlagerung mit `public/about/illustration.webp`, Abweichung unter 1 px bei 1254 px Breite.

## B-05 · Fotos am Set · für A-17

**Bitte an Pia-Alice (beim nächsten Dreh):** 10 bis 15 Fotos, Querformat 3:2 und Hochformat 4:5, RAW oder JPEG in voller Auflösung. Motive: Hände an der Kamera, Pia-Alice beim Regie-Gespräch, Monitor mit Bild, Licht-Setup, Kaffee auf der Kiste, ein Detail in Pink (Nagellack, Lippen, Klebeband, Mikrofon-Windschutz). Schwarzweiß wird in der Bearbeitung entschieden, also farbig fotografieren. Jede abgebildete Person gibt ihr Einverständnis für die Website.

## B-06 · Film in 1080p · für A-20

**Bitte an Pia-Alice:** Ein fertiger Film 16:9 in 1920 × 1080 oder 4K (MP4 H.264 oder ProRes), 30 bis 90 Sekunden, mit Kundenfreigabe. Erst damit kann die Archivseite ein Beweisstück in voller Größe zeigen. Ohne diesen Film bleiben die Reels (Hochformat) in den Glaskarten.

## B-07 · Tripo-Objekte (optional) · für A-07

Nur falls gewünscht (F-018): „a single empty coupe cocktail glass, thin crystal, isolated, no background“. Export GLB, von uns reduziert auf 20k Dreiecke und Draco. Fällt weg, wenn das prozedurale Glas reicht (empfohlen).
