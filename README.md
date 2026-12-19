# Zeiterfassung, Stundenzettel & Projektbudget-Tracker (time-budget-tracker)

Eine vollständig lokal im Browser lauffähige Zeiterfassungs- und Projektbudget-Anwendung mit Reload-sicherer Live-Stoppuhr (Web-Worker-Taktung), Wochen-Timesheet, visueller Budget-Ampel, druckfertigem Kunden-Stundenzettel und Multi-Tab-Synchronisation.

## In einer Minute ausprobieren

1. Öffnen Sie `index.html` direkt per Doppelklick im Browser.
2. Starten Sie oben die **Live-Stoppuhr** für ein Projekt – sie läuft dank Inline-Web-Worker auch im Hintergrund-Tab präzise weiter und überlebt einen Browser-Reload.
3. Prüfen Sie Ihre Wochenstunden im **Wochen-Timesheet**, überwachen Sie die Budget-Auslastung inkl. Warn-Ampel unter **Projekte & Budgets** und drucken Sie unter **Auswertung & Stundenzettel** einen fertigen Kundennachweis als PDF.

## Funktionsumfang

- **Reload-sichere Live-Stoppuhr (Web Worker):** Start, Pause, direktes Buchen als Zeiteintrag, wählbares Projekt, Tätigkeitsbeschreibung und Abrechenbar-Schalter.
- **Wochen-Timesheet & Zeiteinträge:** Übersichtliche Mo–So-Wochenmatrix mit Wochen-Navigation, manuelle Nacherfassung, Bearbeitung und Löschung.
- **Projekte & Budgets:** Stundensätze (€), Stundenbudgets, abrechenbar vs. intern sowie visuelle **Budget-Burn-Balken** mit automatischer Ampel-Warnung (Grün < 80 %, Warnung 80–99 %, Überschritten ≥ 100 %).
- **Auswertung & Stundenzettel-Export:** Projekt- und Zeitraumfilter, KPI-Karten (Gesamtstunden, Abrechenbarkeitsquote, Umsatz), druckfertiger Kunden-Stundenzettel (`@media print`), CSV-Export und JSON-Backup/Merge.
- **Multi-Tab-Sync:** Sofortige Synchronisation von Timer und Zeiteinträgen über `BroadcastChannel('time-budget-tracker-sync')`.

## Abgedeckte Top-100-Business-Kategorien

- **Kalender & Zeitmanagement (#76, #77, #78):** Live-Stoppuhr, Wochen-Timesheet, Stundenzettel-Berichtswesen, Projekt-Stundensätze und Budget-Ampel.

## Datenschutz & Lizenz

- **100 % Local-First:** Persistenz in `IndexedDB` (mit `localStorage`-Fallback), keine CDNs, kein Tracking.
- **Lizenz:** MIT-Lizenz (siehe `LICENSE`).
