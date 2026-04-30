# Seelenfarben Radial Navigation

Kleine Hugo-kompatible Demo für eine interaktive SVG-Kreisnavigation.

## Dateien

```text
layouts/partials/seelenfarben-radial-nav.html
assets/css/seelenfarben-radial-nav.css
assets/js/seelenfarben-radial-nav.js
```

## Einbau in Hugo

1. Dateien in dein Hugo-Projekt kopieren.
2. CSS im Head einbinden:

```go-html-template
{{ $radialCss := resources.Get "css/seelenfarben-radial-nav.css" | minify | fingerprint }}
<link rel="stylesheet" href="{{ $radialCss.RelPermalink }}">
```

3. JS vor `</body>` einbinden:

```go-html-template
{{ $radialJs := resources.Get "js/seelenfarben-radial-nav.js" | minify | fingerprint }}
<script src="{{ $radialJs.RelPermalink }}" defer></script>
```

4. Partial auf der Startseite einfügen:

```go-html-template
{{ partial "seelenfarben-radial-nav.html" . }}
```

## Navigation anpassen

Die Menüpunkte sind aktuell in `assets/js/seelenfarben-radial-nav.js` im Array `items` definiert.

## Hinweis

Die Demo nutzt bewusst eine generierte Aquarell-Kreisoptik per CSS/SVG. Das echte Logo kann später als Bild in den Mittelkreis oder unter die SVG-Hotspots gelegt werden.
