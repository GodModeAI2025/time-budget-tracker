# Technische Architektur – Zeiterfassung & Projektbudget-Tracker

- **Web-Worker-Timer:** Erzeugt per `new Blob(['setInterval(()=>postMessage(Date.now()),500)']) + URL.createObjectURL` einen Hintergrund-Worker, der ungedrosselte Ticks an die UI sendet. Die eigentliche Dauer wird deterministisch aus `accumulatedMs + (Date.now() - startedAt)` berechnet und überlebt Reloads.
- **Persistenz:** `IndexedDB` (`time-budget-tracker-db`) mit `localStorage`-Fallback.
- **Multi-Tab-Sync:** `BroadcastChannel('time-budget-tracker-sync')` hält laufende Stoppuhr, Zeiteinträge und Projekte über alle offenen Tabs synchron.
- **Export:** UTF-8-BOM-CSV (`;`-getrennt) für Abrechnung/Controlling sowie JSON-Vollbackup und UUID-Merge.
