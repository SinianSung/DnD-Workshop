# Runenschild: Übergabe an ein anderes Projekt

Tägliches Logikrätsel für D&D-Runden. Die Spieler wählen sechs Runen auf einem Zwergenschild in der richtigen Reihenfolge an. Ein Lied mit sechs Strophen liefert die Hinweise. Bei der richtigen Folge teilt sich der Schild und zeigt einen Lösungscode.

## Inhalt

- `spielerseite/`: die Seite für die Spieler (`index.html`, `raetsel.js`, `schild.webp`)
- `spielleiterbuch/`: Lösung, Code, Lied und Tipps zu jedem Datum

Beides sind einfache HTML-Seiten ohne Build-Schritt und ohne Server. Schriften kommen von Google Fonts.

Bestehende Seiten auf claude.ai:

- Spieler: https://claude.ai/artifact/BFLcqcKH6bFrFQQEmh6KUD
- Spielleiter: https://claude.ai/artifact/KAEGKa8t7UiiNgtw8UyTpd

## Beim Einbauen beachten

- `raetsel.js` muss in beiden Ordnern gleich sein, sonst stimmen die Lösungen nicht überein.
- Das Spielleiterbuch gehört nicht auf eine öffentliche Website, ausser hinter einen Zugangsschutz.
- Bei neuer Adresse der Spielerseite in `spielleiterbuch/index.html` die Konstante `SEITE` anpassen.
- `#tag-2027-01-08` am Ende der Adresse legt das Rätsel auf einen Tag fest. Sonst gilt das heutige Datum in der Schweiz.

## Bauplan für weitere Rätsel im gleichen Stil

Regeln:

- Ein Rätsel ist ein Gegenstand aus der Zwergenwelt, gezeigt als Bild. Angeklickt wird direkt im Bild.
- Das Datum bestimmt die Lösung (Tagesnummer, gemischt, modulo Anzahl Lösungen). Hinweise und Code entstehen daraus.
- Es gibt immer genau eine Lösung, und kein Hinweis ist überflüssig. Das wird für alle Lösungen durchgerechnet.
- Ein Fehler verrät nicht, was falsch war. Tipps kommen nach 3, 5 und 8 Fehlversuchen, der letzte ist stark.
- Der Lösungscode hat die Form ZWERGENNAME-123.
- Das Spielleiterbuch zeigt zu jedem Datum die Lösung.

Gestaltung:

- Hintergrund `#0d1013`, Flächen `#1a1e21`, Text `#f1ebe2`, Nebentext `#c5bdb1`
- Bronze `#dca05c` für Zwischentitel, Runenlicht `#9bf7e8` für Aktives, Rot `#ff6a4d` für Fehler
- Titel in Grenze Gotisch, Text in Grenze
- Hinweise als gereimte Zweizeiler, Schweizer Rechtschreibung (ss statt ß)

Neue Bilder:

- Quadratisch, frontal, 1024 x 1024 Pixel, gleiche rostige Zwergenhalle
- Symbole klar getrennt und nicht überdeckt, keine Schrift im Bild
- Die Leuchtformen werden in Bildkoordinaten nachgezeichnet (Liste `R` in `raetsel.js`). Ein neues Bild braucht darum neue Koordinaten.
