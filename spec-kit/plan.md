# Umsetzungsplan (Plan) – Zeiterfassung & Projektbudget-Tracker

1. **House Design System & Print-CSS:** Topbar, 3 Ansichten, Timer-Bühne, native `<dialog>`-Formulare und druckfertiger Stundenzettel.
2. **Persistenz & Inline-Web-Worker:** `IndexedDB` + `localStorage`-Fallback sowie Blob-Web-Worker für präzise Timer-Ticks im Hintergrund.
3. **Wochen-Timesheet & Zeiteinträge:** Dynamische Kalenderwochen-Berechnung (Mo–So), manuelle Buchung und Echtzeit-Summen.
4. **Projektbudgets & Ampel-Logik:** Auslastungsberechnung, Umsatzberechnung (abrechenbar vs. intern) und farbcodierte Warnbalken.
5. **Auswertung, CSV/JSON & Multi-Tab-Sync:** Filterbare Stundenzettel-Ansicht, CSV-Export, JSON-Merge und `BroadcastChannel`.
