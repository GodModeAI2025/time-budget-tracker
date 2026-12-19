# Verfassung (Constitution) – Zeiterfassung & Projektbudget-Tracker

## 1. Grundprinzipien
- **Zero-Dependency & Zero-Build:** Reines HTML5, CSS3 und ES2022+ JavaScript in einer eigenständigen `index.html`.
- **Verlässliche Zeitmessung:** Zeitstempel-basierte Berechnung (`Date.now() - startedAt`) kombiniert mit einem Inline-Web-Worker-Taktgeber, damit Hintergrund-Tab-Throttling und Browser-Reloads keine erfasste Zeit verfälschen.
- **Local-First & Datenschutz:** Lokale Speicherung über `IndexedDB` + `localStorage`-Fallback ohne Cloud-Zwang.
- **Lizenz- & Markenreinheit:** 100 % eigener Code unter MIT-Lizenz, keine geschützten Fremdmarken.
