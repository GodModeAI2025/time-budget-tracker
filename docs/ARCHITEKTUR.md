# Technische Architektur – Zeiterfassung & Projektbudget-Tracker

- **Web-Worker-Timer:** Erzeugt per `new Blob(['setInterval(()=>postMessage(Date.now()),500)']) + URL.createObjectURL` einen Hintergrund-Worker, der ungedrosselte Ticks an die UI sendet. Die eigentliche Dauer wird deterministisch aus `accumulatedMs + (Date.now() - startedAt)` berechnet und überlebt Reloads.
- **Persistenz:** `IndexedDB` (`time-budget-tracker-db`) mit `localStorage`-Fallback.
- **Multi-Tab-Sync:** `BroadcastChannel('time-budget-tracker-sync')` hält laufende Stoppuhr, Zeiteinträge und Projekte über alle offenen Tabs synchron.
- **Export:** UTF-8-BOM-CSV (`;`-getrennt) für Abrechnung/Controlling sowie JSON-Vollbackup und UUID-Merge.

## Unterbrechung während des Speicherns

Noch vor der asynchronen Übergabe speichert `pendingEdit` die letzte angenommene Änderung samt Ausgangsstand in einem eigenen Eintrag von `localStorage`. Jeder Tab verwendet eine zufällige Kennung unter `time-budget-tracker:pending:v1:`. Eine neuere Änderung ersetzt in demselben Tab die vorherige. Nach erfolgreicher Übergabe wird nur die zugehörige Zwischenkopie entfernt. Eine gesperrte oder volle Ablage führt zu einem sichtbaren Hinweis. Die Kopie ist wie die regulären Anwendungsdaten im vertrauenswürdigen Browserprofil lesbar.

Beim Start berücksichtigt die App nur verwaiste Einträge. Sie prüft den Besitz per Web Lock oder verwendet ohne diese API einen Zeitabstand von 30 Sekunden. Bereits vorhandene identische Daten brauchen keine erneute Übernahme. Für die automatische Wiederherstellung müssen geladener Stand, Ausgangsstand und aktuelle Daten innerhalb der IndexedDB-Schreibtransaktion übereinstimmen. Sonst bleibt der gespeicherte Stand bestehen und die Zwischenkopie kann als JSON gesichert werden. Die App verspricht keine Wiederherstellung vor dem Auslösen der Speicherlogik, bei Speichermangel oder nach Löschen der Website-Daten.
