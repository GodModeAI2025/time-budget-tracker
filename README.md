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

## WebMCP nutzen

Wähle oben **WebMCP**. Dort siehst du, ob dein Browser die Werkzeuge dieser App registriert hat. WebMCP ist eine experimentelle Schnittstelle für KI-Assistenten. Die App funktioniert auch ohne sie.

1. Öffne diese Seite in einem Browser mit WebMCP und nutze einen kompatiblen Assistenten für den aktuellen Tab.
2. Wähle **Beispiel kopieren**, schließe die Hilfe und füge den Text beim Assistenten ein. Je nach Anbieter können Anfragen und Ergebnisse verarbeitet werden.
3. Falls **Hier testen** angezeigt wird, kannst du die Leseabfrage direkt im Browser ohne KI-Assistenten ausführen. Die Schaltfläche ruft nur das registrierte Werkzeug dieser Seite auf.

- **Projekte und Buchungen zählen** (`get_budget_status`) – „Wie viele Projekte und Zeitbuchungen sind erfasst?“ Das Werkzeug liefert nur die Anzahl der Projekte und Buchungen. Stunden, Stundensätze und Budgets sind nicht enthalten.

[WebMCP in Chrome testen](https://developer.chrome.com/docs/ai/webmcp?hl=de#local_webmcp) · [WebMCP-Spezifikation](https://webmachinelearning.github.io/webmcp/)

Mit Node.js und Playwright prüft `node tests/webmcp-help.cjs` die Hilfe in Chromium und WebKit. Der Test simuliert die WebMCP-Schnittstellen und die Zwischenablage.

## Prüfung und Lizenz

Siehe [lokale Tests](docs/TESTS.md) und [Lizenz](LICENSE).

## Nach einem Tab-Absturz

Öffne dieselbe Seite im selben Browserprofil. Bei einer lokalen HTML-Datei verwende den bisherigen Speicherort. Wenn beim Absturz ein Speichervorgang ausstand, prüft die App die letzte Zwischenkopie. Passt sie zum gespeicherten Ausgangsstand, übernimmt die App die Änderung automatisch.

Sind inzwischen andere Änderungen gespeichert, bleibt der aktuelle Stand erhalten. Klicke **Zwischenstand als JSON sichern** und vergleiche die Datei mit dem aktuellen Inhalt, bevor du etwas verwirfst. **Hinweis schließen** blendet die Meldung vorübergehend aus. **Zwischenstand verwerfen** löscht die betreffende Kopie erst nach Bestätigung.

Bei einer laufenden Stoppuhr zählt die Zeit zwischen dem Start und dem erneuten Öffnen mit. Prüfe nach dem Öffnen Projekt, Notiz und Laufzeit.

Diese Hilfe gilt für Änderungen, die in den Speichervorgang gelangt sind. Offene Dialogentwürfe können verloren gehen. Die Zwischenkopie liegt vorübergehend im lokalen Browserspeicher. Ist dieser voll oder gesperrt, beachte die Warnung. Ohne Web Locks kann nach einem Absturz eine Wartezeit von 30 Sekunden mit erneutem Öffnen nötig sein. Sichere wichtige Daten zusätzlich als Datei. Das Löschen der Browserdaten kann auch die Zwischenkopie entfernen.

## Quellen und Lizenzen

Über **Quellen & Lizenzen** findest du die Lizenztexte auch in der heruntergeladenen HTML-Datei. Das [Quellenverzeichnis](docs/QUELLEN.md) trennt eingebettete Bestandteile, Referenzen, Dienste und Prüfwerkzeuge. Die [Testanleitung](docs/TESTS.md) erklärt die Prüfungen zur Wiederherstellung und zur Offline-Ansicht.
