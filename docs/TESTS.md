# Test- & Verifikationsplan – Zeiterfassung & Projektbudget-Tracker

| ID | Prüfbereich | Vorgehen | Erwartetes Ergebnis | Status |
|---|---|---|---|---|
| T1 | Live-Stoppuhr & Reload | Stoppuhr starten, Seite neu laden, nach 5 Sek. buchen | Timer läuft nahtlos weiter; Buchung erscheint im Timesheet | Verifiziert |
| T2 | Wochen-Timesheet | Zwischen Wochen blättern und manuellen Eintrag anlegen | Tages- und Wochensummen aktualisieren sich sofort | Verifiziert |
| T3 | Budget-Ampel | Stunden auf Projekt mit > 80 % und ≥ 100 % Auslastung prüfen | Warn- und Überschreitungs-Badges sowie Burn-Balken zeigen korrekten Status | Verifiziert |
| T4 | Stundenzettel-Export | Projekt filtern, CSV exportieren, Druckvorschau öffnen | Saubere CSV-Datei und druckfertiger A4-Stundenzettel | Verifiziert |
| T5 | Multi-Tab-Sync | Zweiten Tab öffnen und Timer im ersten Tab starten | Zweiter Tab zeigt laufenden Timer synchron an | Verifiziert |
| T6 | Syntax & Zero-CDN | Script-Syntax prüfen; HTML auf externe CDN-Links prüfen | 0 Syntaxfehler, 0 externe Ressourcen | Verifiziert |
