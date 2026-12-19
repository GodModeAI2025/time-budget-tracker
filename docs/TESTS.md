# Test- & Verifikationsplan – Zeiterfassung & Projektbudget-Tracker

| ID | Prüfbereich | Vorgehen | Erwartetes Ergebnis | Status |
|---|---|---|---|---|
| T1 | Live-Stoppuhr & Reload | Stoppuhr starten, Seite neu laden, nach 5 Sek. buchen | Timer läuft nahtlos weiter; Buchung erscheint im Timesheet | Manueller Prüffall |
| T2 | Wochen-Timesheet | Zwischen Wochen blättern und manuellen Eintrag anlegen | Tages- und Wochensummen aktualisieren sich sofort | Manueller Prüffall |
| T3 | Budget-Ampel | Stunden auf Projekt mit > 80 % und ≥ 100 % Auslastung prüfen | Warn- und Überschreitungs-Badges sowie Burn-Balken zeigen korrekten Status | Manueller Prüffall |
| T4 | Stundenzettel-Export | Projekt filtern, CSV exportieren, Druckvorschau öffnen | Saubere CSV-Datei und druckfertiger A4-Stundenzettel | Manueller Prüffall |
| T5 | Multi-Tab-Sync | Zweiten Tab öffnen und Timer im ersten Tab starten | Zweiter Tab zeigt laufenden Timer synchron an | Manueller Prüffall |
| T6 | Syntax & Zero-CDN | Script-Syntax prüfen; HTML auf externe CDN-Links prüfen | 0 Syntaxfehler, 0 externe Ressourcen | Manueller Prüffall |

## Zeitintervalle an lokaler Mitternacht teilen

Die Stoppuhr erfasst absolute Zeitintervalle, Pausen und Tagesgrenzen. Abrechnung ohne Mindestviertelstunde. Für ältere bereits pausierte Zeiten ohne Beginn ist die ursprüngliche Tagesaufteilung nicht rekonstruierbar.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Dunkle Stoppuhr und lesbare Zeitspalten

Die Stoppuhr verwendet eine deckende Oberfläche im Dunkelmodus. Wochen- und Berichtstabellen behalten lesbare Spalten in lokalen Scrollbereichen.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Projektkarten auf schmalen Geräten einpassen

Das Budgetraster berücksichtigt den Platz innerhalb der Karte. Die Prüfung umfasst die Projektansicht bei 320 Pixeln Breite.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Speicherfehler in ZeitBudget sichtbar machen

Die Anwendung meldet fehlgeschlagene Schreibvorgänge und weist vor dem Verlassen auf ungesicherte Änderungen hin. Ein Testdouble simuliert die gleichzeitige Verweigerung von IndexedDB und localStorage.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Historische Zeiten und Stundensätze vor Projektlöschung schützen

Die WebMCP-Registrierung beschreibt Eingabe und Ausgabe. Testdoubles prüfen beide API-Profile, Vorrang bei gleichzeitiger Verfügbarkeit und Betrieb ohne Schnittstelle. Verknüpfte Projekte bleiben erhalten. Bei älteren Sicherungen mit fehlenden Projekten sind die Buchungen über die ursprüngliche Kennung auffindbar. Unbekannte Sätze müssen ergänzt werden.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Budgetgrenzen präzisieren und Projektaktionen beschriften

Die Warnung beginnt bei 80 Prozent. Bei 100 Prozent ist das Budget erreicht. Erst darüber gilt es als überschritten. Projekte mit Buchungen oder laufender Zeit sind gegen Löschen geschützt. Historische Buchungen behalten ihren Stundensatz. Unbekannte Daten vor der Abrechnung nachtragen. Die Bedienung mit Tastatur und kleinen Bildschirmen wird durch angepasste Beschriftungen und Rückmeldungen unterstützt.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Stundenzettel per Tastatur scrollbar machen

Die Berichtstabelle und die Liste der Buchungen sind als eigene Bereiche benannt und per Tastatur erreichbar.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.

## Parallele Buchungen und Projekte erhalten

Beim Bearbeiten werden die gespeicherten Werte erneut geprüft. Nach Pause und Neustart zeigt die Stoppuhr „Fortsetzen“. Stoppen und buchen übernimmt die erfasste Dauer.

Mit Node.js und Playwright, installierten Browsern Chromium und WebKit, node tests/verify.cjs im Projektordner ausführen. Die Prüfung verwendet eine temporäre Kopie mit lokalem Testzugriff, getrennte Browserkontexte und synthetische Daten. Die WebMCP-Profile werden durch Testdoubles bereitgestellt. Die Prüfung ersetzt keine Abnahme auf physischen Geräten.
