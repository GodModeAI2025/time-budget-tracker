# Produkt-Spezifikation (Spec) – Zeiterfassung & Projektbudget-Tracker

## 1. Ansichten
1. **Zeiterfassung & Wochen-Timesheet (`timesheet`):** Live-Stoppuhr (Start/Pause/Buchen), Mo–So-Wochenmatrix mit Wochenwechsel, Liste der Zeiteinträge, manuelle Nacherfassung.
2. **Projekte & Budgets (`projects`):** Projektverwaltung (Name, Kunde, Stundensatz, Stundenbudget), visuelle Burn-Balken und Ampel-Status (< 80 % / 80–99 % / ≥ 100 %).
3. **Auswertung & Stundenzettel (`reports`):** Filter nach Projekt & Zeitraum, KPI-Übersicht, druckfertiger Kunden-Stundenzettel (`@media print`) und CSV-/JSON-Export.

## 2. Datenmodell (schemaVersion: 1)
Enthält `timer` (`running`, `startedAt`, `accumulatedMs`, `projectId`, `note`, `billable`), `projects[]` und `entries[]` (`id`, `projectId`, `date`, `minutes`, `note`, `billable`, `updatedAt`).
