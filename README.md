# ZeitBudget Tracker

Die Stoppuhr erfasst absolute Zeitintervalle, Pausen und Tagesgrenzen. Abrechnung ohne Mindestviertelstunde. Für ältere bereits pausierte Zeiten ohne Beginn ist die ursprüngliche Tagesaufteilung nicht rekonstruierbar.

## Bedienung

Die Warnung beginnt bei 80 Prozent. Bei 100 Prozent ist das Budget erreicht. Erst darüber gilt es als überschritten. Projekte mit Buchungen oder laufender Zeit sind gegen Löschen geschützt. Historische Buchungen behalten ihren Stundensatz. Unbekannte Daten vor der Abrechnung nachtragen. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Die Berichtstabelle und die Liste der Buchungen sind als eigene Bereiche benannt und per Tastatur erreichbar.

Beim Bearbeiten werden die gespeicherten Werte erneut geprüft. Nach Pause und Neustart zeigt die Stoppuhr „Fortsetzen“. Stoppen und buchen übernimmt die erfasste Dauer.

## Browser testen

Wähle oben **Browser testen**. Der Test prüft den Hintergrundprozess für die Zeitmessung und die Sperrfunktion für parallele Buchungen. Er startet keine Stoppuhr und verändert keine Zeiteinträge.

**Bestanden** bedeutet, dass ein kurzer Funktionstest gelungen ist. Bei Einschränkungen findest du neben dem Ergebnis einen Hinweis. Nach einer Änderung der Einstellungen kannst du **Erneut testen** wählen. Die Speicherprobe nutzt eine eigene temporäre Datenbank.

Mit Node.js und Playwright lässt sich der Dialog in Chromium und WebKit über `node tests/browser-check.cjs` prüfen.

## Lokal öffnen

Die Datei `index.html` herunterladen und direkt in einem aktuellen Browser öffnen. Für den Start wird kein Server benötigt. Die Browserdaten hängen vom Profil und vom Speicherort ab. Dateistart und Website können getrennte Bestände haben. Vor einem Browserwechsel wichtige Daten separat sichern.

WebMCP wird abhängig von der Browserunterstützung registriert. Die Offline-Funktionen arbeiten auch ohne diese Schnittstelle.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).
