# Classroom-Manager

CLASSROOM-MANAGER – BEDIENUNGSANLEITUNG
Stand: 02.01.2027 · Version 2.121
Untertitel: Die lokale Unterrichts- & Notenverwaltung

Kurzfassung: Der „?“-Button oben rechts öffnet die Hilfe mit Suche (Kapitel „Neu“: die letzten zehn neuen Funktionen); dieselben Texte stehen
in der Kurzanleitung („Classroom-Manager – Kurzanleitung.pdf“). Diese Anleitung beschreibt
alles ausführlicher. Ganz unten folgt der Änderungsverlauf aller Versionen.

STARTEN
Empfohlen ist die Nutzung als Web-App (Webadresse, z. B. GitHub Pages), am iPad als App auf
dem Home-Bildschirm, am Mac im Dock. Alternativ Classroom-Manager.html per Doppelklick öffnen.
Alle Eingaben und importierten Dateien werden lokal im Browser verarbeitet – ohne Cloud, ohne Konto.
Startansicht: War die App vor weniger als zwei Stunden in Benutzung, öffnet sie den zuletzt
benutzten Manager, sonst den Unterrichts-Manager.
Bereiche: Hinter dem Zahnrad unter „Bereiche“ lassen sich Sitzplan, Unterricht und Latein ein- und ausschalten;
„Noten“ ist immer da. Auf neuen Geräten sind Unterricht und Latein zuerst aus. Ausblenden löscht nichts.
Pontes-Bibliothek: Mit „Latein“ erscheint darunter „Importieren …“; danach steht dort, was geladen ist (Lernvokabular,
Wiederholungsvokabular, Grammatik, lateinische Texte), und „Exportieren …“ gibt es an Kollegen weiter.
Kopfzeile: Unterrichts-Manager und Noten-Manager (Umschalter in der Mitte), rechts „?“ (Hilfe),
„Rückgängig“ und „Backup“. Die Versionsnummer steht neben dem Titel.
Datenschutz (Augen-Symbol neben „?“): Vorführmodus – Namen werden unscharf, Bewertungen unleserlich und in
Zufallsfarben ohne Bezug zur echten Bewertung angezeigt. Drucken, Export, Backup und Kopieren sind gesperrt;
Daten werden nicht verändert. Der Modus endet mit dem Schließen der App oder per erneutem Klick.

NAVIGATION
Die Leiste unter der Kopfzeile zeigt den Ort: Fach › Klasse › Halbjahr › Quartal › Bereich.
Der Pfeil links (oder ein Klick auf die Leiste) klappt das vollständige Auswahlmenü auf.
Rechts in der Leiste steht dezent das aktuelle Schuljahr (z. B. „Schuljahr 2026/27“).
Auf kleinen Bildschirmen lassen sich Navigationsleisten horizontal wischen.

DATEN UND BACKUP
Daten werden im Browserprofil des jeweiligen Geräts gespeichert, nicht in der HTML-Datei.
„Backup“ öffnet den Backup-Dialog:
• Aufklappbare Bereiche mit Kurzstatus: „Speicherort“ (nur Chrome/Edge am Mac/PC: Downloads, jedes Mal
  fragen oder fester Ordner), „Speicher“, „Automatische Sicherung“, „Daten prüfen“.
  Es ist immer nur ein Bereich offen.
• Darunter das Dateiformat: JSON (reine Sicherungsdatei, Standard) oder Excel (XLSX: alle
  Bewertungstabellen plus eingebettetes Backup; lässt sich ebenfalls wiederherstellen).
• „Speichern“, „Wiederherstellen“, „Schließen“. Wiederherstellen ersetzt alle Daten nach Bestätigung.
• Schnell-Backup: Der kleine Download-Knopf rechts neben „Backup“ speichert sofort ein JSON-Backup
  (am gewählten Speicherort); ein grüner Haken bestätigt es. Klappt das nicht, öffnet sich der Backup-Dialog.
• Schnell-Wiederherstellen (⬆ ganz rechts): lädt das neueste Backup – am Mac in Chrome/Edge automatisch aus dem
  festen Ordner bzw. dem Ordner der automatischen Sicherung, sonst (Safari, iPad) über die Dateiauswahl. Rückfrage mit
  Datum des Backups.
• Jede Wiederherstellung lässt sich rückgängig machen: Vorher wird der aktuelle Stand im Browser gesichert. Danach
  erscheint oben „… wiederhergestellt · Rückgängig“; im Backup-Dialog bleibt „Letzte Wiederherstellung rückgängig
  machen“ bis zur nächsten Wiederherstellung.
• „Speicher“ (aufklappbar): zeigt, wie voll der Browserspeicher ist und welcher Bereich den meisten
  Platz braucht. Ab 85 % erscheint oben in der App eine Warnung („Backup öffnen“ · „Später“).
Das Backup enthält Fächer, Klassen, Namen, Geschlechtsangaben, Bewertungen, Hausaufgaben,
Material, Abwesenheiten, Sitzpläne, Räume, Historie und Raumvorlagen.
Ein orangefarbener Punkt am Backup-Button erinnert, wenn das letzte Backup älter als 7 Tage ist.
Automatische Sicherung: Am Desktop in Chrome/Edge kann ein Ordner gewählt werden; die App
speichert Änderungen dann selbstständig mit Datum und Uhrzeit (in Safari nicht verfügbar).
Safari/iPad: Safari kann Daten löschen, wenn eine Webseite 7 Tage nicht geöffnet wurde. Als App auf
dem Home-Bildschirm bzw. im Dock gilt das nicht. Trotzdem regelmäßig sichern. Große Datenmengen
werden beim Speichern automatisch verkleinert (leere, nicht zugeordnete Seiten entfallen), damit der
begrenzte Safari-Speicher reicht.
Daten prüfen: findet doppelte Bereiche, verwaiste Seiten, Zeilen ohne Namen und doppelte Namen und
behebt, was eindeutig ist; alles andere wird als Hinweis gemeldet.
Der globale „Rückgängig“-Button (orange, wenn etwas zurückgenommen werden kann) nimmt gespeicherte
Änderungen zurück. Dieser Verlauf ersetzt kein Backup.
Neue Version: Die Web-App prüft beim Öffnen, beim Zurückkehren ins Fenster und alle 30 Minuten, ob auf dem Server
eine neuere Version liegt. Dann erscheint oben „Neue Version … verfügbar“ mit „Jetzt aktualisieren“ (lädt sofort neu,
Daten bleiben erhalten) und „Später“. Ohne Klick wird nie neu geladen. Die einzelne HTML-Datei prüft nicht.
Gerät oder Speicherort wechseln (Ordner, Einzeldatei, Webadresse): vorher Backup speichern, danach
wiederherstellen – Daten werden je Speicherort getrennt gespeichert.
Fehlerprotokoll … (unter „Daten prüfen“): zeigt die zuletzt aufgezeichneten Fehlermeldungen dieses Geräts (ohne Schülerdaten)
zum Kopieren – hilfreich, wenn etwas nicht funktioniert. Reagiert der Noten- oder Unterrichts-Manager nicht, lädt die App
ihn einmal neu; Backup speichern und Wiederherstellen funktionieren notfalls auch ohne ihn (direkt über den Gerätespeicher).
Alle Daten löschen … (unter „Daten prüfen“): entfernt nach Rückfrage alle Daten dieses Geräts – auf Wunsch
zuerst ein Backup, zur Bestätigung „LÖSCHEN“ eintippen. Andere Geräte und Backup-Dateien bleiben erhalten.

ZWEI GERÄTE
Daten werden je Gerät getrennt gespeichert. Um auf einem anderen Gerät mit dem aktuellen Stand weiterzuarbeiten:
Backup speichern und auf dem anderen Gerät „Wiederherstellen“ (ersetzt dort alle Daten). Der frühere
Geräte-Abgleich (AirDrop-Zusammenführen) wurde in Version 7.49 entfernt.

SCHULJAHR, ARCHIV UND STUNDENPLAN
Klick auf „Schuljahr 2026/27“ rechts in der Navigationsleiste öffnet ein Menü:
• Stundenplan …: Stundenzeiten einmal eintragen (änderbar, „+ Stunde“, Minus entfernt). Welche Klasse wann Unterricht
  hat, erkennt die App selbst: Bewertungen, Hausaufgaben-Einträge und Abwesenheiten zum heutigen Datum werden der
  laufenden Stunde zugeordnet – auch Eingaben in der Pause direkt danach (bis zum Beginn der nächsten Stunde).
  Ab zwei verschiedenen Tagen mit derselben Klasse in derselben Stunde (und mehrheitlich) gilt sie als erkannt und
  erscheint im Stundenplan blau markiert; der Raum wird mitgelernt. Eigene Einträge haben immer Vorrang, „—“ schaltet
  eine erkannte Stunde ab. Beobachtungen der letzten 12 Wochen werden berücksichtigt.
  Während einer eingetragenen Stunde (ab 10 Minuten vorher) wählt die App beim Öffnen bzw. nach einer Pause von
  mindestens 10 Minuten automatisch Fach, Klasse und Raum und zeigt den Unterrichts-Manager. Jede Stunde wird nur
  einmal automatisch gewählt; danach gilt die eigene Auswahl. Der Hinweis unten bietet „Rückgängig“.
  Der Stundenplan ist im Backup enthalten.
• Archiv eines früheren Schuljahres öffnen …: zeigt die Übersichten eines Archivs (wie Quartals- und
  Halbjahresübersicht) nur zum Lesen, mit Personensuche und Drucken. Die aktuellen Daten bleiben unverändert.
• Schuljahr abschließen …: Jedes Schuljahr wird getrennt gehalten, damit die App schlank bleibt.
  1. Das ganze Schuljahr wird als Archivdatei gespeichert, optional mit Passwort (AES-Verschlüsselung im Browser;
     ohne Passwort ist das Archiv nicht lesbar).
  2. Nach einer Kontrollfrage („Datei vorhanden?“) werden Noten, Hausaufgaben, Abwesenheiten und Sitzplan-Verläufe
     entfernt.
  3. Angehakte Klassen gehen mit Schülerliste, Sitzplan und Räumen ins neue Schuljahr; die neue Bezeichnung wird
     vorgeschlagen (6e → 7e) und ist änderbar. Nicht angehakte Klassen werden entfernt. Jahrgang 11–13 erhält
     Notenpunkte. Jede Klasse beginnt mit „1. Halbjahr“.
  Danach auf einem zweiten Gerät einmal komplett übertragen (Backup → Wiederherstellen).
Ein Archiv kann auch über „Wiederherstellen“ vollständig geladen werden (ersetzt die aktuellen Daten).

SCHÜLERÜBERSICHT UND FEHLZEITEN
„Schülerübersicht“ (links in der Aktionszeile des Noten-Managers, vor „＋ Schüler:in“) zeigt links die Klasse mit der Zahl der Fehltage (sortierbar nach Name oder Fehltagen, Suche),
rechts das Profil der gewählten Person: Fehltage mit Datum und alle Übersichtswerte aus allen Fächern, Halbjahren
und Quartalen (Mittelwerte, fehlende Hausaufgaben, sonstige Mitarbeit, Klausuren, Selbsteinschätzung,
Quartals- und Halbjahresnoten) in hellen Notenfarben; die Einzelwerte sind aufklappbar. „Drucken“ erstellt ein Blatt
(z. B. für Elternsprechtag oder Zeugniskonferenz). Fehltage stammen aus der Abwesenheit im Unterrichts-Manager
(je Klasse, Person und Datum).

FÄCHER, KLASSEN UND QUARTALE
Im aufgeklappten Menü mit „+ Fach“ und „+ Klasse“ anlegen. Klassen stehen vor Kursen; innerhalb der
Gruppen wird alphabetisch mit natürlicher Zahlenfolge sortiert (6b vor 10a).
„+ Klasse“ legt eine Klasse mit 1. Halbjahr und 1. Quartal an. Weitere Halbjahre und Quartale werden
über ihre Plus-Buttons ergänzt. Ein neues Quartal startet ohne Rubriken; Mitarbeit, Hausaufgaben,
Tests, Klausuren und Übersichtsseiten werden bei Bedarf hinzugefügt.
Namen beim Anlegen: einfügen oder aus einer Datei übernehmen (Excel, CSV, TXT, JSON oder Klassenlisten-PDF
der Schule, eine Seite je Klasse mit „5a; Lehrkraft“ und „Nachname, Vorname (m/w)“). Beim PDF wählt die App
die Seite zum eingegebenen Klassennamen (sonst Auswahl), übernimmt Namen und Geschlecht und vergleicht die
Anzahl mit der Fußzeile „weiblich / männlich / divers“. Die Geschlechter verbessern zugleich die
Vorschläge („Gelernte Namen“).
Kurslisten der Oberstufe („Kursliste EK1e28 - Erdkunde Kurs 1 …“, Zeilen „1 Nachname, Vorname P3“):
„EK1e28“ findet den Kurs über den Kurscode, „11a“ im Fach Erdkunde die Seite „Erdkunde 11a“; ohne
eindeutigen Treffer erscheint die Auswahl. Notensystem → Notenpunkte; das Geschlecht wird aus dem Vornamen
vorgeschlagen (unbekannte und mehrdeutige Namen bleiben leer) und nicht gelernt. Kontrolle über die
lückenlose Nummerierung. Das PDF wird nur auf dem Gerät gelesen; der PDF-Leser (pdf.js, Mozilla,
Apache-2.0) wird erst beim Import geladen.
Die Quartalsauswahl gilt gemeinsam für die Rubriken. Klausuren gehören zu dem Quartal, in dem sie
angelegt wurden. Die Stifte bzw. Zahnräder öffnen die Verwaltung der jeweiligen Navigationszeile
(Umbenennen, Entfernen über das rote Minus; Löschen von Eintragungen wird bestätigt).
Gleichnamige Klassen teilen ihre Namen fachübergreifend („8d“ = „Klasse 8d“). Bewertungen bleiben je
Fach getrennt.
Beim Klassenwechsel bleibt die Rubrik erhalten, sofern sie in der Zielklasse vorhanden ist; Halbjahr
und Quartal werden nach Möglichkeit beibehalten.

BEZEICHNUNG EINER MITARBEITSSPALTE
Unter jedem Datum der mündlichen Mitarbeit steht ein Feld „Bezeichnung“ (z. B. „Kurzvortrag“
oder „Exkursion“). Leer bleibt nur ein blasser Platzhalter. Die Bezeichnung erscheint in der
Quartalsübersicht, der Schülerübersicht, im Excel-Export („MM · 03.11.2026 · Kurzvortrag“), in der
kompakten Ansicht und in der Schnelleingabe des Unterrichts-Managers. Gewichtung und Berechnung
bleiben unverändert; stärker zählen lässt sich die Spalte über ihr Prozentfeld.

NOTENSYSTEM PRO KLASSE ODER KURS
Beim Anlegen oder später über „Klassen bearbeiten“ zwischen „Noten“ (1–6) und „Notenpunkte“ (0–15)
wählen. Jahrgänge 11–13 werden als Notenpunkte vorausgewählt. Die Einstellung gilt fächerübergreifend.
Die Bezeichnung schriftlicher Arbeiten folgt dem Notensystem: Klassenarbeit(en) bzw. Klausur(en).
Oberstufe: Mitarbeit ++ = 14, + = 11, o = 8, - = 5, -- = 2, --- = 0; Zeichenanzeige 13–15 = ++,
12 = ++/+, 11 = +, 9–10 = +/o, 8 = o, 6–7 = o/-, 5 = -, 3–4 = -/--, 2 = --, 1 = --/---, 0 = ---.

NAMEN ANLEGEN UND IMPORTIEREN
Beim Anlegen einer Klasse Namen ins Textfeld kopieren oder Dateien (XLSX, CSV, TSV, TXT, JSON)
übernehmen; bei XLSX ist das Tabellenblatt wählbar. Empfohlen: ein Name pro Zeile, „Nachname, Vorname“.
Spalten „Nachname“, „Vorname“ und optional „Geschlecht“/„Gender“ werden erkannt.
„+ Schüler:in“ ergänzt eine Person; nach Eingabe des Namens sortiert sie sich alphabetisch ein. „Geschlecht“ öffnet die Klassenliste mit m/w-Feldern;
Für Personen ohne Angabe schlägt die App anhand einer lokalen Liste häufiger Vornamen m oder w vor
(gestrichelt markiert, „Vorschlag“). Uneindeutige Namen (z. B. Kim, Luca) und unbekannte Namen erhalten keinen
Vorschlag. Vorschläge werden erst mit „Speichern“ übernommen und lassen sich vorher per Klick ändern; ohne Auswahl
bleibt das Feld leer (keine automatische Zuordnung mehr). Die App lernt dazu: Unbekannte Vornamen, für die du m/w
wählst, werden gemerkt; korrigierte Vorschläge und widersprüchliche Angaben machen einen Namen „nicht eindeutig“
(kein Vorschlag mehr). Uneindeutige Namen wie Kim werden nicht gelernt. „Gelernte Namen (n)“ unten im Dialog zeigt
die Liste zum Ändern, Hinzufügen und Löschen. Gespeichert werden nur Vorname und m/w (im Backup).
Die Klassenliste gilt in allen Fächern und im Sitzplan.
Bei Namensfeldern schlägt der Browser keine Kontakte vor.

BEWERTUNGEN AUS EXCEL
„Import …“ übernimmt XLSX-Listen mit mündlichen Bewertungen und fehlenden Hausaufgaben (Spalten
„Nachname“, „Vorname“ und Datumsspalten wie 21.8. oder 21.8.2026). Vor Übernahme Tabellenblatt, Jahr,
Halbjahr und Quartal prüfen. HA = fehlende Hausaufgabe. Leere Zellen überschreiben nichts; vorhandene
abweichende Bewertungen bleiben, sofern Überschreiben nicht aktiviert wird.
Selbsteinschätzung und Quartalsnote: Excel-Zellen kopieren, erstes Zielfeld anklicken, einfügen.

ANSICHT UND AKTIONSLEISTEN (NOTEN-MANAGER)
Obere Zeile: Seitentitel links; rechts alle Anzeige-Schalter – je nach Seite „1. Quartal“, „Zeichen“ bzw.
„Noten“, „Tendenzen“, dann „Schraffuren“, „Kompaktansicht“ – und „Drucken“ (auch auf den Übersichten).
Zweite Zeile, nur Buttons: links „Schülerübersicht“, „+ Schüler:in“, „Geschlecht“; rechts „Import …“,
„Notenspiegel“, „Eingaben löschen“ (entfernt nach Bestätigung die Eintragungen der Seite; Namen und
Spalten bleiben). Im Tabellenkopf bleiben nur Schalter einer Spalte (z. B. Dezimal/Tendenz/Gerundet beim
Mittel, Prozent/Verhältnis bei der Gewichtung).
Schraffuren zeigen Zwischenstufen (z. B. 2–3) als gestreifte Notenfarben; die Einstellung gilt auch im
Unterrichts-Manager.
Der Schalter „1. Quartal“ blendet im 2. Quartal die Spalten des 1. Quartals zum Vergleich ein (nur lesend).

MÜNDLICHE MITARBEIT UND TESTS
Datum und Gewichtung im Spaltenkopf bearbeiten; Minus entfernt eine Spalte, Plus ergänzt eine.
Leere Termine werden beim Quartalsmittel nicht mitgerechnet. Gewichtungen ergeben zusammen 100 %.
Zeichen ↔ Noten per Schalter. Zuordnung: ++ = 1, ++/+ = 1,5, + = 2, +/o = 2,5, o = 3, o/- = 3,5,
- = 4, -/-- = 4,5, -- = 5, --/--- = 5,5, --- = 6. x = abwesend. 1-2 bzw. 1/2 = 1,5.
Enter wechselt zum Feld darunter. Das Quartalsmittel hat einen eigenen Schalter Dezimal/Tendenz.
Bei Tests schaltet ein Schalter im Tabellenkopf die Gewichtung zwischen Prozent und Verhältnis um.

HAUSAUFGABEN UND MATERIAL
Status als Symbol: ✓ erledigt, ✗ fehlt (rot), E entschuldigt, A abwesend, – nicht geprüft.
Ein Tipp aufs Symbol öffnet die Auswahl der fünf Symbole; Pfeiltasten und Esc funktionieren.
„Fehlend“ zählt fehlende Hausaufgaben übers ganze Halbjahr (im 2. bzw. 4. Quartal zählt das 1. bzw. 3. mit;
die Zelle nennt beim Darüberfahren den Anteil aus früheren Quartalen); ab 3 ist die Zahl rot. Ein Klick darauf öffnet eine
bearbeitbare Eltern-Mail (3 = erste Nachricht, ab 4 Folgenachricht; „Text kopieren“, nichts wird
versendet). Material wird getrennt gezählt und verändert keine Note.
Im Sitzplan werden fehlende Hausaufgaben und fehlendes Material übers ganze Halbjahr gezählt (siehe
„Hinweise am Tisch“ beim Unterrichts-Manager).

KOMPAKTANSICHT
Schmale Spalten, geneigte Überschriften, farbige Felder wie in der normalen Ansicht – zum Lesen; zum
Bearbeiten den Schalter ausschalten. Die Namensspalte bleibt beim Scrollen sichtbar; Antippen einer
Zeile hebt sie hervor. Eine Legende erklärt die Zeichen.

TESTS
Fortschritt (Klassenarbeiten): Button „Fortschritt“ blendet einen Balken „x / y korrigiert“ ein (Rot → Grün, klebt oben).
Notengrenzen (Tests und Klassenarbeiten): einklappbarer Kasten mit Kurzinfo, bunter Skala mit Schiebern und zweispaltiger
Tabelle; bei Klassenarbeiten sind die Schieber bei „Manuell“ beweglich.
Klassenarbeiten/Klausuren: Der Reiter „Klassenarbeiten“ (Oberstufe „Klausuren“) öffnet eine Übersicht aller Arbeiten des
Halbjahres (Datum, Thema, Note, Durchschnitt, Klassenschnitt). „Öffnen ›“ führt zur jeweiligen Arbeit, „Klassenarbeiten-Übersicht“ zurück.
Je Arbeit lässt sich ein Gewicht einstellen (z. B. 2 = zählt doppelt); der Durchschnitt rechnet dann gewichtet.
Lange Themen werden in der Übersicht gekürzt (Teil vor einer Klammer, einem Doppelpunkt oder Gedankenstrich);
der volle Titel erscheint beim Darüberfahren. „−“ entfernt eine Arbeit, „＋ Klassenarbeit“ (gestrichelter Kasten
im Kopf der rechten Spalte) legt eine neue an.
Sperren: Das Schloss auf der Seite einer Klassenarbeit, Klausur oder eines Tests sperrt die Eingaben nach der
Rückgabe; Ansehen, Notenspiegel und Drucken bleiben möglich. Gesperrte Arbeiten tragen in den Übersichten ein 🔒.
Tendenzen: Der Umschalter mit drei Symbolen (Aus | Schraffur | Rahmen) rechts über den Ergebnissen markiert
Tendenzen wie 2− gar nicht, schraffiert oder eingerahmt. 4 Notenpunkte bleiben immer schraffiert (nicht bestanden).
„＋ Test“ (gestrichelter Kasten im Kopf der rechten Spalte der Tests-Übersicht) öffnet „Test erstellen“: Name und Bewertungsart (Noten, Notenpunkte, Bewertungszeichen).
Variante „Rohpunkte und Ergebnis auf einer Detailseite“: Datum, maximale Rohpunkte, Prozentgrenze und
abgeleitete Punkteskala (auch halbe Punkte und A/B-Gruppen); mit „Manuell“ werden die Punktgrenzen
selbst festgelegt – mit dem Regler „Notengrenzen“ in Prozent (links ++, rechts ---; bei A/B ein Regler für beide
Gruppen, darunter die Punkte je Gruppe; Umschalter „Automatisch | Manuell“, darunter „Fachvorgabe wiederherstellen“).
Die Gruppe A/B wechselt per Klick auf das Feld. Rohpunkte: Enter schließt die Eingabe ab; ist keine weitere
Ziffer möglich (z. B. „19“ bei max. 21), wird sie automatisch abgeschlossen (kein Sprung in eine andere Zeile). Die Tests-Übersicht erhält eine verknüpfte Ergebnisspalte; der Button
„Tests-Übersicht“ führt zurück.

KLASSENARBEITEN UND KLAUSUREN
Eine gemeinsame Seite je Arbeit: Name, Datum und Thema (Feld neben dem Datum), zuerst die Ergebnisse,
darunter aufklappbar Übersetzung, Punkte bzw. weitere Berechnungsbereiche.
Rohpunkte/Fehler werden über die Notengrenzen umgerechnet; „+ Teilnoten“ blendet Teilnoten ein;
„Tendenzen“ wechselt zwischen Dezimal- und Plus-/Minusnoten (Drittelschritte, 1+ = 2/3).
Ganze Noten: Mitte zur besseren Note (bis 1,50 eine 1). Notenpunkte haben ihre eigene Rundung.
„Notenspiegel“: Verteilung und Durchschnitt, eigene Druckfunktion. Die Notengrenzen lassen sich mit
Schiebern verschieben; werden nur ganze Noten angezeigt (ohne Tendenzen), erscheinen auch nur deren Schieber.
Fachspezifische Notengrenzen: Zahnrad bei „Fächer umbenennen“ (Prozentwerte je Note, Tendenzen, 1+,
Gewichtung von Klausuren und sonstigen Leistungen).
Das Fenster heißt „Bewertungsgrenzen“. Reiter „Klassenarbeiten“: Gewichtung (% | x:y), Notengrenzen für Rohpunkte oder
Fehler mit Regler „Grenzen verschieben“ (Grenzen zwischen ganzen Noten) und Tabelle Note | Anteil | Beispiel. Reiter „Klausuren“
(Oberstufe, Notenpunkte): Standard KMK (4 Punkte ab 40 %), gleicher Aufbau mit Griffen an 13|12, 10|9, 7|6, 4|3, 1|0. Reiter „Tests“: Fachvorgabe für Tests mit Bewertungszeichen (alle Klassen, auch Oberstufe) –
Grenze für ausreichend, halbe Punkte, auf Wunsch eigene Prozentgrenzen je Zeichen; „Grenzen verschieben“ zeigt sie als Regler zum Ziehen. Neue Tests folgen der Vorgabe;
auf der Testseite zeigt ein Hinweis „Fachvorgabe“ oder „eigene Werte“ (umschaltbar). Bestehende Tests behalten ihre Werte.

QUARTALSNOTE UND HALBJAHRESNOTE
„+ Quartalsnote“ legt eine Übersicht an: Mitarbeit, Hausaufgaben (mit Fehlzähler), Material,
Tests, sonstige Mitarbeit, Klausuren, Selbsteinschätzung und Quartalsnote. Oben das Verhältnis
Mitarbeit/Tests (Vorgabe 80/20, Summe 100 %). Pfeil rechts/links wechselt zwischen
Selbsteinschätzung und Quartalsnote.
Halbjahresnote: Quartalsnote 1, Eintragungen des 2. Quartals, sonstige Mitarbeit (zu gleichen Teilen
aus beiden Quartalen), Klausuren, berechneter Vorschlag und eigene Halbjahresnote. Standard:
sonstige Mitarbeit 50 %, Klausuren zusammen 50 % (manuell änderbar).

DRUCKEN UND EXPORTIEREN
„Drucken“ steht auf jeder Tabellenseite. Der Dialog bietet PDF, DOCX und XLSX (aktuelle Seite) sowie
Farbig, Schwarz/weiß und – für Latein-Klassenarbeiten – Minimalistisch bzw. Notengrenzen.
PDF und Farbig sind vorausgewählt; Ausgabe in A4 hoch, lange Listen über mehrere Seiten.
Überschrift und Dateiname enthalten die Klasse.
„Leere Klassenliste erstellen“ (unten im Druckdialog): Namen links, 1–30 leere Spalten (Vorgabe 10).
Excel mit allen Bewertungstabellen aller Klassen: Backup-Dialog, Format „Excel“, „Speichern“.

UNTERRICHTS-MANAGER (SITZPLAN)
Fach und Klasse werden in der Navigation gewählt.
Linke Leiste (☰ in der Zoomleiste blendet sie ein/aus; am iPad hochkant standardmäßig eingeklappt,
quer eingeblendet – der Zustand wird je Lage gemerkt): Raum
(„+ Raum“, Stift zum Umbenennen, darunter „Tischanordnung …“), Datum, gespeicherte Sitzpläne („Version
löschen“, „Tag bereinigen“) und die Reiter Verteilung · Paare · Tabu · Anker.
Das Datum bestimmt, auf welcher Mitarbeitsseite Bewertungen landen.
Sitzplanmodus: Klick setzt/entfernt einen Tisch, Rechtsklick setzt das Pult (iPad/iPhone: tippen bzw. lange drücken). „Tischanordnung …“ bietet
Vorlagen (auswählen und „Anwenden“). Im Sitzplanmodus
erscheint das vollständige Raster (10 × 10, A–J); sonst werden leere Randreihen ausgeblendet.
Leere Rasterfelder sind helle Flächen mit feiner Strichlinie.
Bewertungsmodus: kurzer Klick auf einen Namen öffnet die Schnelleingabe (Mitarbeit, Hausaufgabe
fehlt, Material fehlt, abwesend); erneuter Klick auf die gewählte Bewertung löscht sie. Namen lassen
sich per Ziehen verschieben oder tauschen.
Zoomleiste (eine Zeile): ☰, −, Regler, +, „Einpassen“, „100 %“, Schalter „Bewertungen“, „Klassenansicht“.
Ist sie zu schmal, erscheint rechts „Mehr ▾“ mit zuerst „Klassenansicht“, dann „Bewertungen“, „100 %“, „Einpassen“.
Buttonreihe unter dem Plan (eine Zeile): ganz links „Schüler zuweisen“ │ „Perspektive“, „Schüler finden“, „Zufallsauswahl“,
„Zufallsgruppen“ │ „↓ Rollen ↑“ │ „Drucken“, „Mehr ▾“ (Vorlage speichern, Zurücksetzen …) …
ganz rechts „Verteilen“. Ist der Platz zu knapp, stehen zuerst „Drucken“, dann „Rollen“, „Zufallsgruppen“,
„Zufallsauswahl“ und „Perspektive“ oben im Menü „Mehr“. Auf dem iPhone bricht die Reihe notfalls um.
• Verteilen: setzt alle Schüler nach den Regeln der Seitenleiste auf die Tische.
• Schüler zuweisen: eine einzelne Person an einen freien Tisch setzen.
• Schüler finden: zeigt den Platz einer Person; Esc oder ein Klick daneben beendet die Suche.
• Zufallsgruppen: teilt die Klasse in Gruppen ein, ohne die Sitzordnung zu ändern – nach Anzahl Gruppen oder
  Gruppengröße, Abwesende ausgelassen, Tabu-Paare getrennt, optional gemischt m/w; „Neu mischen“, „Groß zeigen“, „Drucken“.
• Rollen: verschiebt alle Reihen nach vorn bzw. hinten (Anker und Pult bleiben; nicht im Gruppenmodus).
• Perspektive: dreht den Plan um 180 Grad (Sicht der Klasse); Namen bleiben lesbar.
Bewertungen (Schalter): blendet Bewertungsfarben, fehlende Hausaufgaben und die Hinweise an den
Plätzen ein oder aus; im Gruppenmodus erscheinen dann die Gruppenfarben.
Hinweise am Tisch (gezählt wird übers Halbjahr: im 2. bzw. 4. Quartal zählt das 1. bzw. 3. mit, mit dem
neuen Halbjahr beginnt es bei 0):
• Roter Rahmen: Hausaufgabe fehlt am gewählten Datum; ab der dritten fehlenden im Halbjahr wird er mit
  jeder weiteren dicker (höchstens doppelt so stark).
• Oranges „M“ unten links: Material fehlt am gewählten Datum; ab dem 3. Mal im Halbjahr steht dort die Anzahl.
• Getönter Tisch mit „0/3“, „1/3“ oder „2/3“ (Akzentfarbe): weniger als 3 mündliche Noten im Halbjahr.
  Erscheint erst, wenn mindestens eine Person schon 3 hat und die letzte mündliche Bewertung in der
  Lerngruppe 2 Stunden her ist.
In der Klassenansicht und bei ausgeschaltetem Schalter „Bewertungen“ sind die Hinweise unsichtbar.
Klassenansicht: vor dem Spiegeln per AirPlay/Beamer wählen. Bewertungen, Abwesenheiten,
Schnelleingabe, Einstellungen und der Noten-Manager werden ausgeblendet, Plätze sind nicht anklickbar.
„Klassenansicht beenden“ stellt alles wieder her.

ZOOM UND MOBILE GERÄTE
Der Plan wird mit 100 % gezeigt und nur verkleinert, wenn er zu breit ist; auf iPad und iPhone wird zusätzlich
eingepasst, wenn er zu hoch ist. Am Mac zählt nur die Breite (nach unten wird gescrollt).
Manuell 10–150 %. Bei Drehung des iPads wird neu angepasst. Menüs und Buttons werden nicht gezoomt.
Auf dem aufgeklappten iPhone Duo im Querformat bleibt die Seitenleiste sichtbar.

IPHONE
Das iPhone ist eine schlanke Version für den Unterricht: bewerten, nachschauen, die laufende Stunde finden.
Eingetragen werden mündliche Noten, Hausaufgaben und Material im Unterricht; im Noten-Manager nur
Selbsteinschätzung, Quartalsnote und Notizen. Tests, Klassenarbeiten, neue Seiten und Schülerlisten am Mac oder iPad.
Hochkant und quer verhalten sich gleich (quer steht die Leiste links). iPad und Mac bleiben unverändert.
Kopfzeile: App-Symbol (Farbgestaltung), Lerngruppe (antippen = Auswahl-Blatt mit Fach und Klasse; quer mit Fach),
  Datenschutzmodus 👁, Backup speichern ⬇ | neuestes Backup wiederherstellen ⬆, Rückgängig.
Leiste: Unterricht · Noten · Aktuell · Hilfe (Versionsnummer in der Hilfe).
Unterricht: nur der Sitzplan im Bewertungsmodus, ohne Knöpfe und Seitenleiste. Oben das Datum („Heute ▾“ –
  antippen zum Nachtragen, ein anderer Tag erscheint orange) und „⇅ Perspektive“; ein Tipp aufs Pult dreht ebenfalls.
  Ein Tisch öffnet das Bewertungsfenster als Blatt; „Weiter ›“ / „‹ Zurück“ gehen Tisch für Tisch durch die Reihen.
  Passt der Plan nicht aufs Display, werden leere Reihen und Spalten zu schmalen Gängen.
  Plätze tauschen, freie Tische zuweisen und Tische bearbeiten geht nur am Mac oder iPad.
Noten: Halbjahr und Quartal ergeben sich aus dem Datum (bei mehreren Halbjahren oben umschaltbar). Gezeigt wird die
  Quartalsübersicht als eine Karte pro Person, alphabetisch. Oben: „1. Quartal“ (blendet das 1. Quartal bei allen
  Karten ein/aus) und Aus / Schraffiert / Rahmen (Darstellung der Tendenzen),
  darunter Dezimal / Tendenz / Gerundet (Darstellung der errechneten Werte wie Ø und Sonstige Mitarbeit; bei Notenpunkten
  Dezimal / Ganze Punkte). Fehlt die Quartalsübersicht, bietet
  ein Hinweis „Quartalsübersicht anlegen“, „Andere Klasse wählen“ oder ✕ (schließen).
Karte: oben die Quartalsnote (bis zur Eingabe heller der errechnete Wert), mit eingeblendetem 1. Quartal links davon
  dessen Quartalsnote. Darunter Sonstige Mitarbeit mit Anteil, eingerückt Mündliche Mitarbeit und Tests (Anteil an der
  Gesamtnote, z. B. 40 % und 10 %, jeweils mit allen Einzelnoten als farbige Kästchen mit Datum und dem Ø rechts),
  fehlende Hausaufgaben und Material (rote Kästchen, rechts die Summe; zugeklappt nur das aktuelle Quartal, mit
  „1. Quartal“ das ganze Halbjahr), ganz unten die Klassenarbeit mit Anteil. Noten des 1. Quartals stehen vor denen
  des 2. Quartals, getrennt durch einen gestrichelten Strich. Selbsteinschätzung und Quartalsnote werden im
  Detailblatt eingetragen (Karte antippen).
Hinweise über den Karten, z. B. „5 · 3× HA fehlend“ (3× oder öfter im Halbjahr) oder „Ohne mündliche Note“ (im
  Quartal): antippen zeigt nur diese Personen, nochmal antippen wieder alle.
Detailblatt: Ein Tipp auf eine Karte zeigt alle Einträge der Person; ‹ › oder seitlich wischen = nächste Person,
  nach unten wischen = schließen. Oben eine Notiz (z. B. „Elterngespräch“); sie steht gelb in der Karte unter dem
  Namen und am Mac in der Quartalsübersicht (Symbol neben dem Namen, orange = Notiz vorhanden, Klick = bearbeiten).
  Notizen gelten je Fach und Klasse und sind in Backup und Rückgängig enthalten.
  Erinnerung: Über den Seiten des Noten-Managers (iPhone: über den Karten) steht „📝 2 Notizen in dieser Klasse“ –
  antippen zeigt die Liste mit „Bearbeiten“ und „✓ Erledigt“. Im Sitzplan hat der Tisch einen orangenen Punkt,
  und der Notiztext steht oben im Bewertungsfenster (ausgeblendet in Klassenansicht und Datenschutzmodus).
Aktuell: Läuft laut Stundenplan gerade eine Stunde (ab 10 Minuten vorher), öffnet „Aktuell“ direkt deren Sitzplan mit
  Raum und heutigem Datum. Sonst erscheint ein Blatt mit „Zuletzt unterrichtet“ (öffnet die Lerngruppe mit dem Datum
  dieser Stunde zum Nachtragen) und den Stunden von heute und dem nächsten Schultag. Der Stundenplan wird am Mac
  eingetragen und kommt per Backup aufs iPhone; beim Wiederherstellen zeigt die Abfrage, ob er im Backup enthalten ist.
Datenschutzmodus: auch in den Karten, im Detailblatt und im Stundenplan-Blatt (Namen unscharf, Noten mit
  Zufallsfarben); der Hinweis steht über der unteren Leiste.
Mac und iPhone aktuell halten: am Gerät mit dem neuesten Stand ⬇ (Backup in den festen Ordner, z. B. iCloud Drive),
  am anderen Gerät ⬆ und das neueste Backup wählen. Ein älteres Backup ersetzt neuere Einträge.

SITZREGELN, RÄUME, HISTORIE UND ABWESENHEIT
Verteilung: einzeln, Zufallspaare, gleichgeschlechtliche oder feste Paare; Reihenfolge und Richtung
wählbar. Tabu-Paare sitzen nicht direkt nebeneinander (bei Gruppen in verschiedenen Gruppen).
Anker sind feste Plätze (im Gruppenmodus ignoriert, bleiben gespeichert). Namensvorschläge erscheinen
ab dem ersten Buchstaben. „Alle löschen“ entfernt nur die jeweiligen Vorgaben.
Mehrere Räume pro Klasse: Tischanordnung, Verteilung, Anker und Versionen je Raum; vorgewählt wird
der Raum von vor sieben Tagen, sofern vorhanden.
Planänderungen werden als Versionen je Klasse und Datum gespeichert. Nach zwei Stunden ohne Änderung
werden Zwischenschritte auf den letzten Stand reduziert (Gruppeneinteilungen ausgenommen).
„Version löschen“ entfernt die ausgewählte Version, „Tag bereinigen“ die Zwischenstände des Tages.
Abwesenheit gilt je Klasse, Person und Datum fachübergreifend (x bei Mitarbeit, A bei Hausaufgaben)
und zählt nicht als Note oder fehlende Hausaufgabe.

FARBEN, HILFE UND TASTATUR
Ein Klick auf das App-Symbol oben links öffnet neun Farbgestaltungen; das Symbol nimmt die Farbe an
(Doppelklick: es hüpft). Im selben Fenster: Erscheinungsbild Hell | Automatisch | Dunkel
(Automatisch folgt der Systemeinstellung). Nach Eingaben erscheint kurz „Gespeichert ✓“ unter
„Rückgängig“; ab drei Plus-Buttons in einer Navigationszeile bündelt „＋ Hinzufügen ▾“ sie.
„?“ öffnet die Hilfe beim Kapitel des aktiven Managers; Suche oben, Esc leert erst die Suche und
schließt dann. Viele Buttons erklären beim Darüberfahren mit der Maus ihre Funktion.
Bestätigungen und Eingaben erscheinen als eigene Dialoge im Stil der App; Löschen/Entfernen/
Zurücksetzen ist rot hervorgehoben.
Esc schließt Dialoge, Menüs und die Schülersuche; Tab springt weiter, Enter bestätigt.

VERÖFFENTLICHUNG UND QUELLPROJEKT
Zwei Pakete je Version:
• Classroom-Manager_X.YY.zip – die kompakte Web-App im Ordner „Classroom-Manager“, die portable
  Einzeldatei Classroom-Manager.html und die Kurzanleitung (PDF). Zum Veröffentlichen (z. B. GitHub
  Pages) den Inhalt des Ordners hochladen und die alten Dateien ersetzen. Nach dem Hochladen ggf.
  mehrmals neu laden, bis die neue Versionsnummer im Titel steht.
• Classroom-Manager_X.YY_Quellprojekt.zip – das modulare Quellprojekt für die Weiterentwicklung.
Werkzeuge im Quellprojekt:
• python3 tools/bump-version.py X.YY "Änderungstext" – neue Version: Cache-Nummern, Kopfzeile,
  Service Worker, README.
• python3 tools/build-release.py [Zielordner] – kompakte Web-App und Einzeldatei.
• python3 tools/build-single-html.py – nur die Einzeldatei.
• python3 tools/ohne-unterricht.py ZIELORDNER – Fassung ohne den Unterrichts-Manager.
• node tools/server.cjs [Port] – Quellprojekt im Browser ausprobieren.
Aufbau: index.html mit den Dateien im Hauptordner (Kopfleiste, Heute, Backup, Hilfe), schueler/, stundenplan/,
klassenbuch/ und konferenzen/; noten/ (Noten-Manager, darin ipad-tests/ mit den Latein-Tests); sitzplan/; unterricht/.
Der Unterrichts-Manager liegt vollständig in unterricht/: die Ansicht, noten/ (Lerneinheiten mit Abgaben und Auswertung im
Noten-Fenster), seiten/ (Seiten für die Klasse, in der Auslieferung neben index.html), Stil, Hilfe und Demo.
Die Einzeldatei eignet sich zum Weitergeben oder Öffnen per Doppelklick, nicht als Home-Bildschirm-App.

ÄNDERUNGSVERLAUF
Die folgenden Einträge dokumentieren die Entwicklung (ältere Einträge können durch spätere ersetzt sein;
maßgeblich ist die Anleitung oben).

Beispieldaten (4.43): Acht fiktive Lerngruppen in Erdkunde, Geschichte und Latein, Jahrgänge 5–12, mit 210 Schüler:innen. Das vollständige erste Halbjahr umfasst zwei Quartale mit Mitarbeit, Hausaufgaben, Material, Tests, Selbsteinschätzungen, Quartals- und Halbjahresnoten sowie thematisch passenden Klassenarbeiten/Klausuren. Bestehende eigene Daten werden nicht ersetzt.

Beispielarbeiten (4.47): Erdkunde/Geschichte bis Klasse 9 als ein Rohpunktergebnis; Latein bis Klasse 10 mit Übersetzung (Fehler) und Weiteren Aufgaben (Rohpunkte), gewichtet 2:1. Oberstufenklausuren mit drei Rohpunktaufgaben, deren Maximalpunkte der Gewichtung entsprechen (20/45/35 bzw. 20/40/40).

4.50: Sek-I-Beispieltests zeigen Bewertungszeichen. Klausuren in Kursen mit Notenpunkten verwenden auch für Skalen und Teilnoten das Notenpunktesystem; Schulnoten sind beim Anlegen dort gesperrt.

AKTUELLE ANZEIGE UND BEDIENUNG (4.58)
Halbjahresnoten und der zugehörige Plus-Button erscheinen nur im zweiten Quartal; die Berechnung berücksichtigt beide Quartale. Ist die Quartalsnotenseite im ausgewählten Quartal bereits vorhanden, wird „+ Quartalsnoten“ ausgeblendet.

Ergebnisanzeige: Bei Schulnoten schaltet der Ergebnistoggle zwischen Dezimal und Tendenz um (z. B. 2,75 / 3+ oder 2,5 / 2-3), bei Notenpunkten zwischen Dezimal und Gerundet (10,6 / 11). Die Farbe der Mitarbeit- und Testmittelwerte folgt auch bei Dezimalanzeige der zugehörigen Tendenznote: Eine glatte 4 ist orange, eine glatte 2 grün. Plus-/Minusnoten und Zwischenstufen werden schraffiert dargestellt.

Abwesenheit wird einheitlich als A angezeigt, auch bei mündlicher Mitarbeit und in bisherigen x-Einträgen. Alte x-Eingaben werden weiterhin erkannt. Der lange Strich — bedeutet kein Eintrag; beides zählt nicht zum Mittelwert. Das rote × kennzeichnet fehlende Hausaufgaben oder fehlendes Material.

Beispiel-Selbsteinschätzungen: In der Sek. I ganze Noten, Plus-/Minusnoten oder Zwischenstufen wie 3-4; in der Oberstufe auch halbe Notenpunkte wie 13,5. Eigene Eingaben werden dadurch nicht verändert.

Sitzplan – Richtung: Erste Zeile „von oben“ / „von unten“, zweite Zeile „von links“ / „von rechts“. Standardmäßig sind „von unten“ und „von rechts“ ausgewählt.

Startverhalten (seit 6.20): War die App vor weniger als zwei Stunden noch offen, startet sie im zuletzt benutzten Manager; sonst im Unterrichts-Manager.

Testmittel (4.60): Dreistufiger Schalter für Schulnoten: links Dezimal (2,75), mittig Tendenz (3+), rechts Gerundet (3). Auswahl wird je Testübersicht gespeichert; die zugrunde liegenden Werte bleiben unverändert.

4.61: Das Testmittel nutzt einen kompakten Schiebeschalter mit drei Rastpositionen: Dezimal / Tendenz / Gerundet. Die aktuelle Darstellung steht neben dem Schalter.

4.81: Standard für den dreistufigen Testmittel-Schalter ist Tendenz, sofern noch keine Position gewählt wurde. Eine gewählte Position bleibt pro Testübersicht gespeichert.

Sek I: Kompakter Dreifachschalter für mündliche Mitarbeit, Testmittel und Klassenarbeitsergebnisse (Dezimal / Tendenz / Gerundet). Tendenz ist die Voreinstellung; die Auswahl bleibt pro Seite erhalten. In der Oberstufe: Dezimal oder ganze Notenpunkte.

Dreifachschalter: Klick in die Mitte wechselt zyklisch zur nächsten Stellung; Ziehen und Tastatur bleiben verfügbar.

Beim Start öffnet jede Klasse die zuletzt gewählte Ansicht. Liegt seit dem letzten Besuch ein Quartals-
oder Halbjahreswechsel (Datum „Beginn …“ beim Stift neben dem Halbjahr), springt sie ins aktuelle Quartal.
Im 2. Quartal blendet der Schalter „1. Quartal“ die bisherigen Eintragungen als schreibgeschützten Vergleich ein und wieder aus; aktuelle Berechnungen bleiben unverändert.

Vorquartalsvergleich: Die schreibgeschützten Q1-Spalten erscheinen direkt links vor den bearbeitbaren Einträgen aus Q2 in derselben Tabelle.

Sitzplan: Effizientere Suche beim Geschlechterwechsel. Unmögliche Verteilungen werden mit Personenzahl und verfügbaren passenden Plätzen erklärt; der vorhandene Plan bleibt erhalten.

Ist der vollständige Geschlechterwechsel nicht möglich, erlaubt die Verteilung schrittweise gleichgeschlechtliche Nachbarschaften und meldet die Anzahl der Ausnahmen. Anker, feste Paare und Tabus bleiben verbindlich.

Belegung: Gleichgeschlechtliche Zufallspaare anhand der gespeicherten Geschlechter. Ankerplätze bleiben fest; ohne passenden Partner oder ohne Geschlechtsangabe wird einzeln platziert. Bei Geschlecht im Wechsel wechseln die gleichgeschlechtlichen Paare: mm–ww–mm–ww.

„Start“ verteilt die Schüler auch im Bewertungsmodus auf die gesetzten Tische.

Vereinfachte Optionen: Sitzverteilung und Reihenfolge. Der Wechsel heißt je nach Belegung „Abwechselnd m/w“ oder „Abwechselnd mm/ww“.

Richtungen entsprechen den Beschriftungen: Von unten beginnt in der untersten Reihe, von rechts am rechten Reihenende. Ohne Auswahl gilt oben beziehungsweise links.

4.82: Gleichgeschlechtliche Zufallspaare beginnen am gewählten Reihenanfang mit vollständigen Paaren. Einzelne Restpersonen werden am anderen Ende platziert; Ankerplätze bleiben fest.

4.83: Die Sitzplansuche platziert gleichgeschlechtliche Paare gemeinsam und vermeidet unnötige Ausnahmen beim Wechsel mm/ww.

4.84: Beim Stift neben dem Halbjahr lässt sich „Beginn 2. Quartal“ festlegen. Das Datum gilt übergreifend für gleich benannte Halbjahre aller Klassen und Fächer. Neue mündliche Bewertungen aus Sitzplan und Noten-Manager werden anhand ihres Bewertungsdatums dem passenden Quartal zugeordnet; fehlende Quartalsseiten werden angelegt. Ohne Stichtag bleibt die manuelle Auswahl erhalten. Bestehende Bewertungen werden nicht nachträglich umsortiert.

4.85: Beginn des Halbjahres direkt neben dem Halbjahresnamen im Bearbeitungsfenster. Der Beginn des ersten zugehörigen Quartals wird übernommen und dort schreibgeschützt angezeigt; der Beginn des zweiten zugehörigen Quartals wird in der Quartalszeile festgelegt. Im zweiten Halbjahr lauten die Standardbezeichnungen 3. und 4. Quartal.

4.86: Quartals- und Halbjahresname sowie Beginn stehen im Bearbeitungsfenster nebeneinander ohne Überlagerung.

4.87: Der zuletzt ausgewählte gespeicherte Sitzplan wird pro Klasse und Raum beim erneuten Öffnen wiederhergestellt, auch wenn neuere Versionen vorhanden sind. Das aktuelle Unterrichtsdatum bleibt beim Start unverändert. Die automatische Historienbereinigung schützt die gemerkte Version.

4.88: Sitzplan-Bewertungsbuttons übertragen das gewählte Mitarbeitssymbol eindeutig, sodass es in Oberstufenkursen nicht als niedrige Notenpunktzahl fehlinterpretiert wird. Hausaufgabe-fehlt erhält mehr Platz, Material-fehlt wird schmaler.

4.89: Einzelne mündliche Bewertungen werden in Oberstufenkursen ausschließlich als Mitarbeitssymbole eingegeben und angezeigt. Der Notenpunkte/Zeichen-Schalter entfällt dort; Mittelwerte und Abschlussnoten behalten die Notenpunkteberechnung. Vorhandene Bewertungen bleiben erhalten.

Tests mit A-/B-Gruppen: Beim Erstellen eines Rohpunktetests können zwei Gruppen aktiviert werden. Jede Gruppe besitzt eigene maximale Rohpunkte, Notengrenzen und Einstellungen für halbe Punkte und Tendenzen. Die Gruppe wird pro Schüler:in gewählt; die Ergebnisse erscheinen gemeinsam in der Tests-Übersicht.

Die Test-Erstellung beginnt mit der Gruppenauswahl „Ganze Klasse“ (Standard) oder „A- & B-Gruppen“. A-/B-Gruppen verwenden die Rohpunkte-Detailseite.

Test-Erstellung: Das Namensfeld steht vor der Gruppenauswahl. Die Zufallsauswahl im Sitzplan bleibt auch nach dem Neuaufbau aktiv, sofern anwesende Personen platziert sind; die ausgewählte Person wird sichtbar umrandet.

Ein Klick auf den zufällig ausgewählten Tisch entfernt im Bewertungsmodus die Zufallsmarkierung. Ein weiterer Klick öffnet wieder die Bewertung.

Auch der letzte Test lässt sich über das Minus nach Bestätigung löschen. Die Tests-Seite verschwindet dadurch im betreffenden Quartal.

Das Fenster „Test erstellen“ verwendet kompaktere Abstände zwischen Optionen und Gruppen.

Leere Quartals-Seitenverweise nach dem Löschen des letzten Tests werden sicher übersprungen, auch beim Neustart. Die Navigation wechselt zu einem verfügbaren Bereich des aktuellen Quartals.

„Schüler finden“ steht in der Sitzplan-Buttonleiste direkt rechts neben „Schüler zuweisen“.

Der Stift zum Umbenennen eines Raums ist wie im Noten-Manager ausgerichtet.

Nach dem Löschen einer Quartalsseite wird diese beim erneuten Anlegen korrekt wiederhergestellt; neue Tests erscheinen dadurch auch in Quartal 2 direkt.

Test-Erstellung: Die Notensysteme stehen in der Reihenfolge Bewertungszeichen, Noten, Notenpunkte.

Bei jedem Öffnen von „Test erstellen“ sind Bewertungszeichen vorausgewählt.

Test-Detailseiten verwenden in Rohpunkteskala und Ergebnissen die runden und kräftigen Bewertungszeichen des Unterrichts-Managers.

Bei Tests mit Bewertungszeichen wird „Tendenzen“ nicht angeboten. Die Rohpunkteskala verwendet die sechs bisherigen Bewertungszeichen, auch bei älteren Tests mit zuvor aktivierten Tendenzen.

Die Übersichten und der Excel-Export zeigen Klassenarbeiten/Klausuren ohne den Zusatz „Ergebnis“ und die berechnete Halbjahresnote ohne den Zusatz „berechnet“.

Auch die manuell eingetragene Halbjahresnote trägt in Übersicht und Excel-Export nur die Überschrift „Halbjahresnote“.

Standardnamen für Klassenarbeiten lauten „1. Klassenarbeit“, „2. Klassenarbeit“ usw.; bestehende Standardnamen werden entsprechend übernommen.

Eine einzelne Klausur heißt „Klausur“. Bei mehreren Klausuren im Halbjahr werden die Standardnamen automatisch zu „1. Klausur“, „2. Klausur“ usw.

Auch eine einzelne Klassenarbeit heißt „Klassenarbeit“; ab zwei Klassenarbeiten im Halbjahr lauten die Standardnamen „1. Klassenarbeit“, „2. Klassenarbeit“ usw.

Neue Tests werden anhand des heutigen Datums und des eingestellten Quartalsbeginns zugeordnet, auch wenn ein älteres Quartal geöffnet ist. Ohne hinterlegten Beginn gilt die manuelle Auswahl.

Auf Testdetailseiten stehen die Schalter neben den Zahlenfeldern mit der Beschriftung rechts daneben.

Testdetailseiten haben keinen Zeichen-Toggle mehr; das gewählte Bewertungssystem bestimmt die Darstellung.

Das Testdatum steht oben rechts bei den Ansichts- und Druckaktionen.

Klausuren in der Oberstufe bieten beim Erstellen die Bewertungsarten „Rohpunkte“ und „Teilnoten“; Fehler entfallen. Teilnoten werden direkt als Notenpunkte eingegeben.

Die Berechnungsrubrik „Punkte“ heißt „Rohpunkte“, auch bei bestehenden Arbeiten.

Die aufklappbare Berechnungsrubrik bei Klassenarbeiten und Klausuren heißt „Rohpunkteskala“.

Auch bei Tests lautet die Skalenüberschrift einheitlich „Rohpunkteskala“.

Beim Erstellen von Klassenarbeiten heißt die Option „Rohpunkte“. Notensystem und Ergebnisse müssen nicht mehr ausgewählt werden: Das Klassensystem gilt automatisch, und Ergebnisse werden immer angelegt.

Im Unterrichts-Manager sind Fach und Klasse dauerhaft in zwei Navigationszeilen auswählbar und mit dem Noten-Manager synchronisiert.

Sonstige Mitarbeit: Ohne bewertete Tests wird der Mittelwert der mündlichen Mitarbeit vollständig übernommen. Liegen beide Bereiche vor, gilt die eingestellte Gewichtung. Dies gilt auch für die Halbjahresberechnung und den Excel-Export.

Die Fach- und Klassenauswahl im Unterrichts-Manager übernimmt die Darstellung direkt aus dem Noten-Manager.

Der Schalter Schraffuren links neben Kompaktansicht blendet Bewertungsmuster ein oder aus. Die Einstellung bleibt gespeichert und gilt auch im Unterrichts-Manager.

Im Notenspiegel können Notenpunkte per Toggle zu den Noten 1–6 zusammengefasst werden (13–15: 1, 10–12: 2, 7–9: 3, 4–6: 4, 1–3: 5, 0: 6). Die Auswahl bleibt gespeichert.

Klausuren und Klassenarbeiten gehören zum Halbjahr und erscheinen unabhängig von der Quartalsauswahl in beiden Quartalen. Beim Löschen eines Quartals bleiben sie erhalten.

Die Fach- und Klassenauswahl im Unterrichts-Manager steuert die gemeinsame Auswahl direkt. Fehlt eine gespeicherte Klassenauswahl, wird die erste vorhandene Klasse geöffnet.

Klassenarbeiten/Klausuren: Ein Hinweis unter den Ergebnissen und im Notenspiegel warnt bei mehr als 30 % Noten 5/6 (Sek. I) bzw. mehr als 50 % mit 0–4 Notenpunkten (Sek. II). Grundlage sind vollständige Ergebnisse, auf ganze Noten bzw. Notenpunkte gerundet; fehlende Ergebnisse zählen nicht mit.

Quartals- und Halbjahresübersichten zeigen Hausaufgaben und Material nur als Fehlenssummen (HA Fehlend / MA Fehlend), ohne einzelne Datumsspalten. Dies gilt auch für den globalen Excel-Export.

Die eingeblendeten Q1-Felder übernehmen die Feldformatierung des aktuellen Quartals, auch in der Kompaktansicht.

Q1-Vergleich in den Notenübersichten mit schrägen Überschriften und nur Fehlenssummen für HA und Material.

Beim Fach- und Klassenwechsel wird zunächst nur die ausgewählte Bewertungsseite aufgebaut. Weitere Seiten werden beim Öffnen geladen.

Bei Klassenarbeiten wird die Bewertungsskala je Aufgabe ausgewählt. Fehler und Rohpunkte erzeugen beim gemeinsamen Anlegen zwei Spalten; in Latein ist das Verhältnis 2:1 voreingestellt.


Automatische Sicherung: Unter Backup einen Ordner auswählen (Chrome/Edge auf Mac/PC). Solange die App geöffnet ist, werden Änderungen alle 30 Sekunden geprüft und in einer JSON-Datei je Tag gesichert. Die Datei des aktuellen Tages wird aktualisiert, ältere Tage bleiben erhalten. Der Ordner wird lokal gemerkt; nach einem Neustart gegebenenfalls „Zugriff erlauben“ anklicken. Fehler und die letzte erfolgreiche Sicherung werden im Backup-Fenster angezeigt. „Deaktivieren“ entfernt keine Sicherungsdateien. Wiederherstellung über Backup → Wiederherstellen. Bei geschlossener App gibt es keine Hintergrundsicherung.

Rückgängig: Aufeinanderfolgende Sitzplan-Aktionen werden einzeln zurückgenommen; die aktuelle Fach- und Klassenauswahl bleibt erhalten.

Gleichgeschlechtliche Paare: Bei U-förmigen Tischanordnungen werden Paarplätze entlang des äußeren Bogens (auch senkrecht) und anschließend an den inneren Doppeltischen gebildet. Ankerplätze bleiben erhalten.

Version 5.48: Sitzplan-Bewertungen und Tischfarben verwenden nach automatischer Quartalszuordnung denselben Bewertungsbereich.

5.48: Bewertungen im Sitzplan über den Button rechts neben 100 % ein- und ausblenden. Die Auswahl wird gespeichert.

5.48: Vollbild steht neben 100 %. Hinweise zu Ausnahmen der Paarregel nennen nur Vornamen.

5.48: Bei der Gruppenbildung werden Ankerplätze und feste Paare ignoriert; für normale Sitzpläne bleiben sie gespeichert.

5.49: Klassenarbeiten bauen die Ergebnistabelle auch beim verzögerten Seitenaufbau auf. Sek-I-Klassenarbeitsnoten erscheinen in der Quartalsübersicht einheitlich als Tendenz.

5.50: „Schüler zuweisen“ steht in der Sitzplan-Aktionsleiste an erster Stelle links.

5.51: Selbsteinschätzung und Quartalsnote lassen sich mit allen vier Pfeiltasten zeilen- und spaltenweise durchlaufen.

5.52: Excel-Blätter nach Jahrgang und Klasse sortiert; gleiche Klassen verschiedener Fächer getrennt und mit Fach im Blattnamen. Farbgrenzen einschließlich 2,5 grün, 3,5 gelb und 4,5 orange.

5.53: Manuelle Backups enthalten Datum und lokale Uhrzeit im Dateinamen (JJJJ-MM-TT-HH-MM).

5.54: Auch automatische Sicherungen enthalten die lokale Uhrzeit (JJJJ-MM-TT-HH-MM-automatisch.json). Sicherungen derselben Minute werden aktualisiert; frühere Dateien bleiben erhalten.

5.55: Im Bewertungsmodus öffnet ein Klick auf einen freien Tisch direkt die Schülerzuweisung. Belegte Tische öffnen weiterhin die Bewertung; im Sitzplanmodus bleibt die Tischbearbeitung erhalten.

5.56: Die Fach- und Klassenleiste im Unterrichts-Manager scrollt mit dem Inhalt wie im Noten-Manager.

5.57: Position, Breite und unterer Abstand der Sitzplan-Navigation entsprechen dem Noten-Manager.

5.66: Gemeinsame, unter dem Header fixierte Kompaktleiste für beide Manager. Beim Start ist die vollständige Auswahl geöffnet. Nach der ersten Benutzung schließt das Menü beim Verlassen mit der Maus oder beim Tippen außerhalb. Die Chips öffnen die jeweilige Auswahlebene; nachfolgende Ebenen werden erneut ausgewählt. Gespeicherte Daten bleiben erhalten.

5.66: Gestaltung der Kompaktleiste an die Navigation angepasst: weißer Rahmen, hellblaues Auswahlband, kräftige Chips und dezente Trennpfeile.

5.66: Der Pfeil links in der Kompaktleiste klappt das geöffnete Auswahlmenü per Klick wieder ein.

5.66: Kompaktleiste und ausgeklapptes Menü bilden einen durchgehenden abgerundeten Rahmen ohne Trennkante.

5.66: Zahnräder ersetzen die Stifte im Navigationsmenü. Ein Klick öffnet die Bearbeitung und klappt die Navigation sofort ein.

5.66: Größeres, kräftiges Zahnrad als einheitliches Vektorsymbol im Navigationsmenü.

5.67: Zahnrad-Buttons haben dieselbe Größe und denselben Rahmen wie der Ein-/Ausklapp-Button.

5.68: Das ausgeklappte Auswahlmenü blockiert Klicks auf den Hintergrund. Freie Menüflächen schließen es. Bei Klassenarbeiten und Klausuren entfällt das Quartal in der kompakten Leiste.

5.69: Fachspezifische Notengrenzen für Sek I und Gewichtung von Klassenarbeiten und Sonstiger Mitarbeit über das Zahnrad neben dem Fach konfigurieren. Notentendenzen und 1+ sind getrennt einstellbar. Die Vorgaben werden gespeichert und in Sicherungen übernommen. Navigationszahnräder sind kleiner und mittig.

5.70: Notentendenzen auf Klassenarbeitsseiten wieder schaltbar; fachspezifische Notengrenzen überschreiben keine Seitenschalter mehr. „Grenze für ausreichend“ ist bei Tendenzen die Grenze zwischen 4− und 5+ (bei ganzen Noten zwischen 4 und 5). Das Fenster „Notengrenzen – Fach“ (Zahnrad rechts neben jedem Fach in „Fächer umbenennen“) zeigt die farbige Notenskala wie die Rohpunkte-/Fehlerskala. Ohne 1+ besteht der sehr gute Bereich aus 1 und 1−. Die Gewichtung Sonstige Mitarbeit/Klassenarbeiten lässt sich in Prozent oder im Verhältnis eingeben und gilt verbindlich für die Halbjahresnote von Sek-I-Klassen.

5.71: Kompaktleiste repariert: Sie erhält die Navigation jetzt per Nachricht aus dem Noten-Manager und funktioniert damit auch beim Öffnen als lokale Datei (file://). Fach- und Klassenwechsel in der Leiste werden sofort an den Unterrichts-Manager weitergegeben.

5.72: In der Notengrenzen-Tabelle (Rohpunkte-/Fehlerskala und fachspezifisches Fenster) werden Tendenznoten wie 1−, 2+ oder 4− schraffiert dargestellt, solange „Schraffuren“ aktiviert ist. Im Unterrichts-Manager zeigt die Kompaktleiste nur Fach und Klasse.

5.73: Mehrere Klassenarbeiten/Klausuren erscheinen als eigene Reiter in der Bereichszeile (5. Zeile) statt in einer zusätzlichen Kategorie „Klassenarbeiten“/„Klausuren“ mit eigener Zeile. Der Sitzplan wird fest im A4-Hochformat gedruckt (@page size: A4 portrait im Druckbereich von design.css); die Skalierung passt den Plan in Breite und Höhe auf eine Seite ein.

5.74: Beim Öffnen der App ist das Navigationsmenü eingeklappt; die Kompaktleiste zeigt die aktuelle Auswahl, ein Klick klappt das Menü aus. Neue App-Symbole (Tabelle mit Häkchen) als Standard für Classroom-Manager, Noten- und Unterrichts-Manager: Kopfzeile, Browser-Tab, Startbildschirm/PWA.

5.75: „Notengrenzen – Fach“: Speichern wird nicht mehr durch die Browser-Feldprüfung blockiert; Probleme (falsche Reihenfolge, Gewichtung, voller Browser-Speicher) erscheinen als Hinweis über den Buttons. Prozentfelder sind breiter und bündig ausgerichtet, sodass zwei Nachkommastellen neben den Pfeiltasten vollständig sichtbar sind – auch in der Rohpunkte-/Fehlerskala der Klassenarbeiten.

5.76: Die Pfeile zwischen den Rubriken der Kompaktleiste stehen mittig zwischen den Chips. „＋ Details“ wird im Navigationsmenü nicht mehr angezeigt.

5.77: Nach dem Import oder Einfügen von Schülernamen bleibt keine leere Namenszeile mehr am Ende der Liste; vorhandene leere Zeilen ohne Eintragungen werden einmalig entfernt. Mit „＋ Schüler:in“ bewusst angelegte leere Zeilen bleiben erhalten.

5.78: Quartalsübersicht: Klassenarbeiten (Sek. I) erscheinen mit Tendenz (z. B. 2−), Klausuren (Sek. II) als gerundete Notenpunkte (z. B. 9 statt 8,8).

5.79: Sek. II: Die gerundeten Klausurpunkte gehen auch in die Halbjahresnote (Übersicht und Excel-Export) ein.

5.80: Gewichtungsfelder der Quartals- und Halbjahresnote stehen direkt neben ihrer Bezeichnung; „Mündliche Mitarbeit“ und die übrigen Bezeichnungen bleiben einzeilig.

5.81: Quartalsübersicht: Beim Einblenden des 1. Quartals erscheint keine zusätzliche senkrechte Linie mehr im Kopfbereich neben der ersten Spaltenüberschrift.

5.82: Schnellbewertung im Sitzplan: „Hausaufgabe fehlt“ ohne Symbol; „Hausaufgabe fehlt“ und „Material fehlt“ sind gleich breit und gleich hoch.

5.83: Untertitel „Deine Klassen im Blick“. Der Sitzplan-Manager heißt jetzt „Unterrichts-Manager“ (Umschalter in der Kopfzeile, Hinweise und Bedienungsanleitung).

5.84: Zoomleiste im Unterrichts-Manager: Alle Buttons, auch „Bewertungen ausblenden“, haben die einheitliche Höhe von „Vollbild“.

5.85: Klassenarbeiten/Klausuren: Tendenznoten (z. B. 2+, 3−) werden in Rohwerten, Teilnoten und Ergebnis schraffiert, solange „Schraffuren“ aktiviert ist. Ausgeschaltet zeigen die Felder die Grundfarbe der jeweiligen Note.

5.86: Unterrichts-Manager: „Schüler finden“ wird beim Anklicken zum Suchfeld im Button – statt „Schüler“ erscheint ein Eingabefeld, darunter passende Namen (Anfangsbuchstaben von Vor- oder Nachname). Nach Auswahl springt „finden“ zum Sitzplatz. Das Feld wächst mit der Namenslänge; Pfeiltasten und Enter wählen aus, Esc schließt.

5.87: Oberstufe: Notenpunkte mit Tendenz werden wie die entsprechenden Schulnoten schraffiert (z. B. 9 Punkte wie 3+, 13 wie 1−), solange „Schraffuren“ aktiviert ist. 4 Notenpunkte sind immer schraffiert, auch bei ausgeschalteten Schraffuren; alle anderen Felder sind dann einfarbig.

5.88: „Schüler finden“ schlägt nur Vornamen vor und sucht nach dem Anfang des Vornamens. Bei gleichen Vornamen wird der Anfangsbuchstabe des Nachnamens ergänzt (z. B. „Leon K.“). Der Sitzplatz wird weiterhin eindeutig über den vollständigen Namen gefunden.

5.89: Fenster „Notengrenzen – Fach“: Der Schalter Prozent/Verhältnis steht über den beiden Gewichtungsfeldern; „Notentendenzen“ und „1+“ stehen als „Notenskala“ oben rechts auf Höhe der Gewichtung. Ist 1+ eingeschaltet, lautet der Schalter „1+ deaktivieren“.

5.90: Raumauswahl im Unterrichts-Manager: Das Auswahlfeld ist in Chrome und Safari genau so hoch wie „+ Raum“ und der Stift und steht mit beiden auf einer Linie (einheitlicher Pfeil statt Browser-Darstellung).

5.91: Fenster „Notengrenzen – Fach“: Der Schalter „1+ aktivieren“ steht auf einer Höhe mit den Gewichtungsfeldern „Sonstige Mitarbeit“ und „Klassenarbeiten/Klausuren“.

5.92: Gespeicherte Sitzpläne: „Version löschen“ und „Tag bereinigen“ teilen sich genau die Breite des Auswahlfelds darüber.

5.93: Backup-Fenster: Der Kasten „Automatische Sicherung“ erscheint nur in Browsern, die Ordnerzugriff unterstützen (Chrome/Edge auf Mac/PC). Auf iPhone, iPad und in nicht unterstützten Browsern (z. B. Safari, Android ohne Ordnerzugriff) ist er ausgeblendet; manuelles Speichern und Wiederherstellen bleiben überall verfügbar.

5.94: Rollen in beide Richtungen: geteilter Button „Rollen ↑ | ↓“ – links eine Reihe nach vorn (zur Tafel/zum Pult), rechts nach hinten. Vorn ist die Seite des Pults (ohne Pult die obere Reihe); die Pfeile drehen sich mit der Lehrer-/Schülerperspektive. Excel-Export enthält zusätzlich ein vollständiges Backup auf dem ausgeblendeten Blatt „Classroom-Backup“. „Backup → Wiederherstellen“ akzeptiert neben JSON-Sicherungen auch diese Excel-Datei (auch nach dem Speichern in Excel oder LibreOffice). Nachträgliche Änderungen in Excel werden dabei nicht übernommen.

5.95: Sitzverteilung: „Abwechselnd m/w“ ist als Reihenfolge voreingestellt. „Elternmail“ heißt jetzt „Eltern-Mail“; im Fenster steht „Text kopieren“ links, „Schließen“ rechts.

5.96: Backup-Fenster: Auswahl des Dateiformats über zwei Karten direkt über den Buttons – „JSON“ (Standard, reine Sicherungsdatei) oder „Excel (XLSX)“ (Bewertungstabellen mit eingebettetem Backup). Beim Öffnen ist immer JSON vorausgewählt. „Wiederherstellen“ erkennt beide Formate automatisch.

5.97: Rollen-Button „↓ Rollen | ↑“: linke Hälfte rollt die Reihen auf dem Bildschirm nach unten, rechte Hälfte nach oben (auch in der Schülerperspektive passend). „Rückgängig“ funktioniert wieder, wenn die App als lokale Datei geöffnet ist, und erscheint dann wie gewohnt orange, sobald eine Änderung rückgängig gemacht werden kann.

5.98: Strukturprüfung beim Start: Doppelt angelegte Bereiche (z. B. zwei „Mündliche Mitarbeit“ im selben Halbjahr) werden zusammengeführt, verwaiste Seiten mit Eintragungen wieder ihrem Quartal zugeordnet und Quartale mit Eintragungen immer angezeigt und exportiert. Dadurch erscheinen u. a. die Q1-Mitarbeitsnoten von EK1e28 wieder im Excel-Export. Der Button „Excel-Export“ in der Kopfzeile entfällt; der Export erfolgt über „Backup → Excel (XLSX)“.

5.99: Fenster „Notengrenzen – Fach“: Prozentwerte lassen sich wieder ohne erneutes Anklicken mehrstellig eintippen. Bei ganzen Noten werden die Tendenzen (z. B. 3+, 3, 3−) automatisch in gleichen Abständen innerhalb des Notenbereichs verteilt; dadurch entfällt die Fehlermeldung „Note 1− passt nicht“ beim Speichern.

6.00: Unterrichts-Manager: Welche Seite der mündlichen Mitarbeit angezeigt und bewertet wird, bestimmt das Datum links – unabhängig davon, welches Quartal zuletzt im Noten-Manager geöffnet war. Maßgeblich sind Halbjahresbeginn und Quartalsgrenze bzw. – ohne hinterlegte Grenze – die bereits eingetragenen Termine. Eine manuelle Auswahl gilt für das jeweilige Datum.

6.01: Kopfzeile: Hinter dem Untertitel steht das aktuelle Schuljahr (z. B. „Schuljahr 2026/27“), automatisch ermittelt aus Halbjahres- und Quartalsbeginn im Noten-Manager; ohne hinterlegte Daten gilt der 1. August als Wechsel.

6.02: Rollen-Button „↓ Rollen ↑“ besteht aus zwei gleich großen Hälften: links (↓) nach unten, rechts (↑) nach oben; „Rollen“ steht mittig, beim Überfahren wird die jeweilige Hälfte hervorgehoben.

6.03: Drucken in Chrome immer im A4-Hochformat – Notenspiegel, Seitendruck und PDF-Ausgaben des Noten-Managers (bisher teils Querformat), ebenso der Sitzplan.

6.04: Unterrichts-Manager: Menü-Button (☰) ganz links in der Zoomleiste blendet die linke Einstellungsleiste (Raum, Datum, gespeicherte Sitzpläne …) mit einer Gleitbewegung aus und wieder ein. Eingeklappt nimmt sie keinen Platz ein; der Sitzplan nutzt die volle Breite („Einpassen“ passt sich an). Auf iPhone und iPad ist die Leiste standardmäßig eingeklappt; der zuletzt gewählte Zustand wird gemerkt. Der Vollbild-Button entfällt.

6.05: Unterrichts-Manager: „Tischanordnung“ und „Gruppen“ sind auch in Safari normal hoch (40 px, einzeilig) – Safari hatte die Zeilenhöhe dieser Buttons stark überschätzt.

6.06: Neues, kräftigeres App-Symbol im macOS-Stil: leuchtender Blauverlauf, weiße Tabelle mit deutlichem Raster und Karte mit blauem Haken, mit Tiefenschatten. Gilt für Kopfzeile, Browser-Tab, Dock/Startbildschirm (PWA) und iPhone/iPad.

6.07: Reiter in der Kopfzeile getauscht: Unterrichts-Manager steht jetzt links, Noten-Manager rechts – passend zum Ablauf (im Unterricht erfassen, danach benoten). Die App öffnet weiterhin den zuletzt genutzten Manager; beim allerersten Start den Noten-Manager.

6.08: Kleines Easteregg: Das App-Symbol neben dem Titel nimmt die unter „Farbgestaltung“ (Klick aufs Symbol) gewählte Farbe an – als kräftige, leuchtende Version des dezenten Farbtons. Bei „Blau“ bleibt das gewohnte Symbol.

6.09: Das App-Symbol in der Kopfzeile blendet beim Farbwechsel weich in die neue Farbe über. Doppelklick aufs Symbol lässt es kurz hüpfen wie im Mac-Dock; ein einfacher Klick öffnet wie gewohnt die Farbgestaltung.

6.10: Kopfzeile: neuer Untertitel „Die lokale Unterrichts- & Notenverwaltung“, Versionsnummer dezent grau. Das Schuljahr steht klein und unaufdringlich rechtsbündig über den Buttons „Rückgängig“ und „Backup“ (auf schmalen Bildschirmen links neben bzw. über den Buttons).

6.11: Unterrichts-Manager auf dem iPhone Duo: Aufgeklappt im Querformat – wo Einstellungsleiste und Sitzplan nebeneinander passen – ist die linke Leiste standardmäßig ausgeklappt. Zugeklappt und im Hochformat bleibt sie wie bisher eingeklappt, weil sie dort über dem Plan stünde. Die Lage wird getrennt gemerkt; beim Auf-/Zuklappen oder Drehen wechselt die Leiste automatisch.

6.12: Das Schuljahr steht jetzt klein und grau ganz rechts in der kompakten Navigationsleiste (senkrecht mittig, in beiden Managern) statt über den Buttons. Wird der Navigationspfad lang, wird es auf „2026/27“ gekürzt und notfalls ausgeblendet.

6.13: Noten-Manager: Das Datumsfeld auf Testseiten (Rohpunkte, Gruppe A/B) sieht jetzt aus wie bei Klassenarbeiten und Klausuren – gleiche Schrift und Größe, abgerundeter Rahmen, mehr Innenabstand.

6.14: Noten-Manager: Der Button „Tests-Übersicht“ auf Testseiten (zurück zur Übersicht) ist jetzt ein gefüllter Button in der Akzentfarbe mit weißer Schrift – gleiche Form und Größe wie „Drucken“, passt sich der Farbgestaltung an.

6.15: Gesperrte Datumsfelder sind grau hinterlegt – z. B. der Beginn des 1. Quartals im Dialog „Quartale bearbeiten“, der automatisch vom Halbjahresbeginn übernommen wird.

6.16: Tests mit Rohpunkten: Die Rohpunkteskala lässt sich – wie die Notengrenzen bei Klassenarbeiten/Klausuren – über „Manuell“ (rechts neben „Rohpunkteskala“) selbst festlegen, bei A/B-Gruppen getrennt je Gruppe. Beim Einschalten werden die automatischen Werte übernommen; dann lässt sich die Untergrenze jeder Note direkt eintragen, die Obergrenzen ergeben sich daraus, die niedrigste Note beginnt immer bei 0. Ergebnisse und Tests-Übersicht werden sofort neu berechnet. ↺ stellt die automatischen Werte wieder her. Im manuellen Modus ist „Grenze für ausreichend“ ausgegraut; überschneidende Grenzen werden rot markiert.

6.17: Datenschutz: „Schüler finden“ zeigt keine Vorschläge aus den eigenen Kontakten mehr (Safari/iOS). Das Feld ist jetzt ein Suchfeld mit Platzhalter „Suchen …“; auch die Namensfelder der Schülerlisten im Noten-Manager sind gegen Kontakte-Vorschläge gesperrt.

6.18: Unterrichts-Manager: Der Button „Raum umbenennen“ zeigt einen gezeichneten Stift im Linienstil des Menü-Symbols (gleiche Strichstärke, Akzentfarbe) statt des Schriftzeichens ✎ – auf allen Geräten gleich.

6.19: Die App startet immer im Unterrichts-Manager – unabhängig davon, welcher Manager zuletzt geöffnet war.

6.20: Startverhalten verfeinert: Nach einer kurzen Unterbrechung (unter zwei Stunden) öffnet die App wieder den zuletzt benutzten Manager, z. B. beim Notenmachen. War sie länger geschlossen, startet sie im Unterrichts-Manager.

6.21: Größeres Update: (1) Schutz vor Datenverlust – die App merkt sich das letzte Backup; ist es älter als 7 Tage (oder gibt es noch keins), zeigt der Backup-Button einen orangefarbenen Punkt und der Backup-Dialog das Datum. In Safari (nicht als Home-Bildschirm-/Dock-App) erscheint einmalig ein Hinweis, dass Safari Daten nach 7 Tagen ohne Nutzung löschen kann. (2) Kopfzeile auf dem iPad (651–1000 px) einzeilig, Untertitel ausgeblendet. (3) Eigene Dialoge im App-Design statt der grauen Browserfenster für Hinweise, Rückfragen und Eingaben (z. B. Raum umbenennen, Löschen bestätigen); Lösch-Aktionen mit rotem Button. (4) Beamer-Modus im Unterrichts-Manager (Zoomleiste): blendet Bewertungen, Abwesenheiten, Schnelleingabe, Einstellungsleiste, bearbeitende Aktionen sowie Noten-Manager, Rückgängig, Backup und Auswahlmenü aus; Sitzplätze sind nicht anklickbar. Zufallsauswahl, Rollen, Perspektive und Schüler finden bleiben. (5) „Daten prüfen“ im Backup-Dialog: behebt doppelte Bereiche, verwaiste Quartalsseiten und ausgeblendete Quartale mit Eintragungen automatisch und meldet Seiten ohne Zuordnung, Zeilen ohne Namen mit Eintragungen sowie doppelte Namen. (6) Technik: tools/bump-version.py setzt bei neuen Versionen alle Cache-Nummern einheitlich (behebt veraltete Dateien im Zwischenspeicher); fehlende Datei im Offline-Cache ergänzt.

6.22: „Beamer-Modus“ heißt jetzt geräteunabhängig „Präsentieren“ (aktiv: „Präsentation beenden“) – passend zum Spiegeln per AirPlay, Smartboard oder Beamer. Der Button zeigt wie die übrigen Buttons nur Text, ohne Symbol.

6.23: Kompaktere Veröffentlichung: Die Web-App besteht jetzt aus 15 statt 84 Dateien – alle Skripte je Bereich zu einer Datei gebündelt (app.js, noten/noten.js, sitzplan/sitzplan.js), Icons und Manifest nur noch einmal, Tests und Werkzeuge nur im separaten Quellprojekt. Zusätzlich liegt die portable Einzeldatei Classroom-Manager.html bei. Funktionen unverändert.

6.24: Unterrichts-Manager: Der Abstand unter der kompakten Navigationsleiste ist jetzt so groß wie darüber – wie im Noten-Manager.

6.25: Backups lassen sich auch in Safari (iPad, Mac-Web-App) wieder laden. Ursache war der begrenzte Browserspeicher von Safari (ca. 5 MB): Der Noten-Manager hatte für jede Klasse leere Datenblätter aller Seiten des Fachs gespeichert – rund 85 % der Daten. Diese leeren, keiner Rubrik zugeordneten Blätter werden jetzt beim Speichern und beim Wiederherstellen weggelassen; Blätter mit Eintragungen bleiben immer erhalten. Bestehende Daten werden beim ersten Start automatisch verkleinert (Beispiel: 3,8 → 0,8 Mio. Zeichen).

6.26: Unterrichts-Manager: „Bewertungen ausblenden“ blendet jetzt immer auch die roten Rahmen für fehlende Hausaufgaben aus. Im Gruppenmodus erscheinen dabei die ursprünglichen Gruppenfarben statt weißer Plätze. Gilt ebenso beim Präsentieren.

6.27: Sitzplan-Zoom: Am Desktop und auf dem iPad im Querformat wird der Sitzplan immer mit 100 % angezeigt. Auf dem iPad (und iPhone) im Hochformat wird er automatisch eingepasst, wenn er mit 100 % zu groß wäre. Manuelle Anpassungen (−/+, Regler, 100 %, Einpassen) bleiben bis zum nächsten Drehen bzw. Neustart erhalten. Präsentieren passt nicht mehr automatisch ein.

6.28: Unterrichts-Manager: Der Button „Schülerperspektive/Lehrerperspektive“ heißt jetzt kurz „Perspektive“; ist die Schülerperspektive aktiv, erscheint er hervorgehoben. „Schüler finden“: Esc oder ein Klick/Tipp irgendwo außerhalb beendet die Suche – die Hervorhebung verschwindet und der Name wird aus dem Suchfeld entfernt.

6.29: Unterrichts-Manager: Die Gruppenlegende endet jetzt immer bündig am rechten Rand des Sitzplans – auch bei anderer Zoomstufe oder schmalerem Plan.

6.30: Unterrichts-Manager: Buttonreihe unter dem Sitzplan neu geordnet – Schüler zuweisen │ Zufallsauswahl, Schüler finden │ Rollen, Perspektive … rechts Drucken, „Mehr ▾“ und „Verteilen“ (bisher „Start“) als Hauptaktion ganz rechts. „Vorlage speichern“ und „Zurücksetzen …“ liegen im Menü „Mehr“. Alle Buttons gleich hoch; bei wenig Platz rutscht die rechte Gruppe geschlossen in die nächste Zeile und bleibt rechtsbündig.

6.31: Unterrichts-Manager: Die Buttons unter dem Sitzplan haben jetzt dieselbe Größe wie die Zoomleiste darüber (36 px hoch, gleiche Schrift, etwas engere Abstände). Dadurch passt die Reihe bei eingeklappter Seitenleiste in eine Zeile.

6.32: Unterrichts-Manager: Buttonreihe nach Funktion gruppiert – Zufallsauswahl, Schüler finden │ Rollen, Perspektive │ Drucken, Mehr … rechts „Schüler zuweisen“ und „Verteilen“ (Sitzplan erstellen). „Rollen“ ist im Gruppenmodus gleichmäßig ausgegraut (samt Pfeilen) und erklärt beim Darüberfahren, warum es nicht verfügbar ist.

6.33: Unterrichts-Manager: Die Einträge im Menü „Mehr“ (Vorlage speichern, Zurücksetzen …) sind größer und luftiger – 15 px Schrift, 44 px hohe Zeilen, linksbündig, gut antippbar.

6.34: Unterrichts-Manager: Menü „Mehr“ in mittlerer Größe – 14,5 px Schrift, 36 px hohe Einträge, kompakter Abstand.

6.35: Unterrichts-Manager: Das Menü „Mehr“ ist nur noch so breit wie seine Einträge – kein unnötiger Leerraum mehr.

6.36: Unterrichts-Manager, Tischanordnung: Der Button „Auf Sitzplan anwenden“ heißt jetzt kurz „Anwenden“ und hat normale Buttongröße (36 px), rechtsbündig unter den Vorlagen.

6.37: Notenspiegel (Oberstufe): Ist die Verteilung auf „Noten“ umgeschaltet, zeigt „Notengrenzen verschieben“ nur die fünf Grenzen zwischen ganzen Noten (1/2 = 13/12, 2/3 = 10/9, 3/4 = 7/6, 4/5 = 4/3, 5/6 = 1/0). Beim Verschieben wandern die Notenpunkt-Grenzen dazwischen anteilig mit. In der Ansicht „Notenpunkte“ bleiben alle 15 Schieber.

6.38: Einheitliche Buttonbeschriftungen: „Abbrechen“ = verwerfen, „Speichern“ (oder konkrete Aktion) = übernehmen, „Schließen“ = nichts zu verwerfen, „OK“ = nur zur Kenntnis nehmen. Geändert: Farbgestaltung „Fertig“ → „Schließen“; Geschlecht festlegen „OK“ → „Speichern“; Eingabefenster (Raum, Tischanordnung, Klasse, Fach, Seite, Klausurthema) „OK“ → „Speichern“; „Schließen“ im Notenspiegel als normaler statt gefüllter Button.

6.39: Hausaufgaben und Material: Der Status wird als Symbol angezeigt – ✓ erledigt (grün), ✗ fehlt (rot, ab dem 3. Fehlen dunkelrot), E entschuldigt, A abwesend, – nicht geprüft. Ein Tipp öffnet eine kleine Leiste mit allen fünf Symbolen. Die Spalten sind dadurch deutlich schmaler und übersichtlicher. Außerdem behoben: Beim Ändern eines Hausaufgabenstatus lief die Abgleichung mit der gemeinsamen Klassenliste (Abwesenheiten) wegen eines Fehlers ins Leere.

6.40: Hilfe in der App: Der Button „?“ oben rechts öffnet kurze Anleitungen in fünf Kapiteln (Erste Schritte, Unterrichts-Manager, Noten-Manager, Backup und Datenschutz, Tipps) mit Suchfeld. Geöffnet wird das Kapitel des gerade aktiven Managers; Esc leert die Suche bzw. schließt. Dazu gibt es eine ausdruckbare Kurzanleitung als PDF (Classroom-Manager-Kurzanleitung.pdf).

6.41: Kopfzeile: Der Hilfe-Button „?“ steht jetzt links von „Rückgängig“, „Backup“ bleibt ganz rechts.

6.42: Kompaktansicht: Hausaufgaben- und Materialstatus erscheinen farbig wie in der normalen Ansicht – ✓ grün, ✗ rot (ab dem 3. Fehlen dunkelrot), E blau, A grau. Auch beim Drucken farbig.

6.43: Geräte abgleichen: Abgleich-Datei per AirDrop senden und zusammenführen (neuere Änderung gewinnt), mit Vorschau und Rückgängig.

6.44: Blauer Punkt am Backup-Button: Änderungen seit dem letzten Abgleich noch nicht gesendet (mit Tooltip).

6.45: Backup-Dialog aufgeräumt: Hauptaktionen oben, Format-Umschalter, aufklappbare Bereiche mit Kurzstatus; Geräte abgleichen öffnet sich bei ungesendeten Änderungen.

6.46: Backup-Dialog: Dateiformat-Kacheln und Buttonreihe wieder unten, aufklappbare Bereiche darüber.

6.47: Kompaktansicht: Hausaufgaben-/Material-Symbole in derselben Schrift wie in der normalen Ansicht.

6.48: Eingeblendetes 1. Quartal: Felder mittig unter dem Spaltenkopf.

6.49: Hausaufgaben-Symbole: breiter in der normalen Ansicht, Kreuz in der Kompaktansicht exakt mittig; Endlosschleife in der Kompaktansicht behoben.

6.50: Sitzplan: Schalter „Bewertungen im Sitzplan“, „Präsentieren“ heißt jetzt „Klassenansicht“.

6.51: Sitzplan: leere Rasterfelder als ruhige hellgraue Fläche ohne unscharfe Strichlinie.

6.52: Sitzplan: Buttons der linken Leiste so groß wie im Hauptfenster (36 px, 13,6 px Schrift).

6.53: README: Bedienungsanleitung auf den aktuellen Stand gebracht (Abgleich, Backup-Dialog, Klassenansicht, Sitzplan-Buttons, Zoom, Hilfe u. a.); Änderungsverlauf darunter.

6.54: Neu: Schuljahr abschließen (Archiv, optional mit Passwort) und Archiv ansehen, Stundenplan mit automatischer Klassen- und Raumwahl, Schülerübersicht mit Profil und Fehlzeiten, Zufallsgruppen.

6.55: Stundenplan lernt die Klassen aus den Eingaben (auch in der Pause danach); Sitzplan wird automatisch eingepasst, wenn er bei 100 % nicht vollständig sichtbar ist.

6.56: Schülerübersicht: Button links vor „＋ Schüler:in“, nur im Noten-Manager; Notenfarben wie in den Tabellen.

6.57: Backup-Dialog: Auswahlpunkt in den Formatkästen entfernt.

6.58: Hilfe und README: Schülerübersicht im Kapitel Noten-Manager bzw. bei den Aktionsbuttons beschrieben.

6.59: Schülerübersicht: wieder helle Notenfarben.

6.60: Sitzplan-Zoom: am Mac nur bei zu großer Breite verkleinern (Höhe nur auf iPad/iPhone).

6.61: Unterrichts-Manager: Seitenleiste auf dem iPad im Querformat standardmäßig eingeblendet.

6.62: Schneller: Hinweistexte prüfen nur neue Inhalte, Übersichten nur bei Anzeige berechnet, Abgleich vergleicht nur geänderte Klassen, Schülerprofil gezielt und zwischengespeichert, Sitzplan zeichnet im Hintergrund nicht neu, Abwesenheit nur bei Änderung weitergegeben.

6.63: Geschlecht: Vorschläge aus dem Vornamen (lokale Namensliste, gestrichelt, erst mit Speichern übernommen); ohne Auswahl bleibt das Feld leer.

6.64: Geschlecht: Button heißt nur „Speichern“ (übernimmt weiterhin alle Vorschläge).

6.65: Geschlecht: App lernt unbekannte Vornamen dazu, korrigierte Vorschläge werden „nicht eindeutig“; Liste „Gelernte Namen“ zum Bearbeiten.

6.66: Aufgeräumt: nicht mehr verwendete Funktionen (alter Sitzplan-Im-/Export und Vollbackup, ersetzte Sitzplan-Erzeugung, alte Umbenennen-Funktionen), abgeschaltete Offline-Reste und überflüssige Dateien in den Unterordnern entfernt. Keine Änderung der Bedienung. Einzeldatei korrigiert: Schülerübersicht und Schuljahr-Menü funktionieren dort wieder, die Datei ist rund 60 % kleiner.

6.67: Weiter aufgeräumt: alte Berechnung der Halbjahresübersicht (lief beim Start unnötig mit) und ein verwaister Sitzplan-Eingabeabgleich entfernt. Projekttests an die aktuelle Oberfläche angepasst. Keine Änderung der Bedienung.

6.68: Mündliche Mitarbeit: Jede Datumsspalte kann eine Bezeichnung erhalten (z. B. „Kurzvortrag“); sie erscheint in Quartalsübersicht, Schülerübersicht, Excel-Export, Kompaktansicht und Schnelleingabe. iPhone: „?“, „Rückgängig“ und „Backup“ stehen in einer Zeile.

6.69: Geräte abgleichen: Lehnt der Browser das Teilen ab (z. B. Chrome am Mac), wird die Abgleich-Datei gespeichert, mit Hinweis zum Senden per AirDrop aus dem Finder. Schuljahr-Menü: eigene Hinweistexte statt „… ausführen“.

6.70: Unterrichts-Manager: „Schüler zuweisen“ ganz links, „Verteilen“ ganz rechts; die Buttonreihe bleibt einzeilig – was nicht passt (zuerst Drucken, dann Perspektive, Rollen …), steht im Menü „Mehr“. Notengrenzen-Fenster: Zeilen bei Rohpunkten und Fehlern gleich hoch.

6.71: Zoomleiste über dem Sitzplan einzeilig: Was nicht passt (zuerst Klassenansicht, dann Bewertungen, 100 %, Einpassen), steht im Menü „Mehr“ ganz rechts. Schalter heißt jetzt „Bewertungen“.

6.72: Menü „Mehr“ der Zoomleiste: Schalter steht direkt neben „Bewertungen“.

6.73: Klasse anlegen: Namen und Geschlecht aus dem Klassenlisten-PDF der Schule übernehmen (passende Seite wird gesucht, Kontrolle mit der Fußzeile); die Geschlechter füttern „Gelernte Namen“.

6.74: PDF-Import auch für Kurslisten der Oberstufe: Kurscode (z. B. EK1e28) oder Fach + Klasse (11a in Erdkunde), Notenpunkte voreingestellt, Geschlecht aus dem Vornamen vorgeschlagen.

6.75: Noten-Manager: Buttonleisten vereinheitlicht – alle Anzeige-Schalter oben rechts (1. Quartal als Schalter, Zeichen/Noten, Notentendenzen, Schraffuren auch auf Übersichten), darunter nur Buttons („Geschlecht“, „Import …“ ohne +); Klausurthema als Feld neben dem Datum. Dreifach-Schalter im Tabellenkopf unverändert.

6.76: „Notentendenzen“ heißt überall „Tendenzen“; Auswahlfeld „Rohpunkte“ im Aufgabenkopf so breit wie die Punktefelder darunter.

6.77: Neue Schüler:innen (+ Schüler:in, Klassenliste) sortieren sich nach Eingabe des Namens alphabetisch ein. Backup-Dialog: „Alle Daten löschen …“ mit optionalem Backup und Bestätigung durch „LÖSCHEN“.

6.78: Navigationsleiste: zweiter Klick auf die kompakte Leiste klappt das Menü wieder ein. Unterrichts-Manager: „Gruppen“ entfernt (vorhandene Gruppen-Sitzpläne werden zum normalen Sitzplan), „Tischanordnung …“ steht unter Raum.

6.79: Sitzplan: Leere Rasterfelder mit feiner, scharfer Strichlinie (Vorschlag A).

6.80: Einheitliche Buttongröße: Unterrichts-Manager und Kopfzeile wie der Noten-Manager (40 px hoch, 16 px Schrift).

6.81: Alle Buttons: 40 px hoch, Schrift 14,4 px, Beschriftung exakt mittig.

6.82: Backup-Dialog: „Alle Daten löschen …“ ohne roten Kasten, aufgebaut wie „Daten prüfen“ (feine Trennlinie, kürzerer Text).

6.83: iPad/iPhone: Langes Drücken auf ein Feld setzt oder entfernt das Pult (statt einen Tisch zu setzen); keine Textmarkierung mehr im Sitzplan.

6.84: Mehr Sicherheit: Antwortet der Noten- oder Unterrichts-Manager nicht, wird er neu geladen; Backup speichern/wiederherstellen notfalls direkt über den Gerätespeicher; Rückgängig-Liste auf etwa 1 MB begrenzt; Fehlerprotokoll unter „Daten prüfen“.

6.85: Tests: Fachvorgabe für Notengrenzen (Zahnrad am Fach → Reiter „Tests“, auch Oberstufe; neue Tests folgen ihr, bestehende per „Fachvorgabe übernehmen“). Schraffuren-Schalter nur, wenn etwas schraffiert ist. iPhone: Buttons unter dem Sitzplan in einer Zeile („Schüler finden“ und „Schüler zuweisen“ notfalls im Menü „Mehr“).

6.86: Klassenarbeit: Aufgabennamen änderbar (z. B. „Übersetzung“); „Thema“ steht vor „Datum“ und wächst mit dem Text.

6.87: Spaltenköpfe einheitlich: Name bzw. Bezeichnung oben (mit „−“), dann Datum, Gewichtung und Skala – in Klassenarbeiten, Tests und Mündlicher Mitarbeit.

6.88: Fehler behoben: Mit fachspezifischen Notengrenzen startete der Noten-Manager in der Release-Fassung nicht (leere Navigationsleiste, Backup „antwortet nicht“).

6.89: Zahnrad-Fenster heißt „Bewertungsgrenzen“; im Reiter „Tests“ neue Rubrik „Grenzen verschieben“ mit Regler.

6.90: Datenschutzmodus zum Vorführen (Button „Datenschutz“ in der Kopfzeile): Namen unscharf, Bewertungen unleserlich mit Zufallsfarben; Drucken, Export, Backup und Kopieren gesperrt.

6.91: Datenschutz-Button nur noch als Augen-Symbol (wie „?“).

6.92: Ergebnis-Darstellung als Umschalter mit festen Feldern: „2,4 | 2− | 2“ (Dezimal, Tendenz, Gerundet), bei Notenpunkten „10,6 | 11“ – nichts verrutscht mehr.

6.93: Design-Paket: Umschalter mit zwei Feldern (Gewichtung, Zeichen/Noten), „1+ erlauben“, Hinweis „Gespeichert ✓“, freundliche leere Seiten, „＋ Hinzufügen ▾“ bei vielen Plus-Buttons, einheitliche Überschriften, Erscheinungsbild Hell/Automatisch/Dunkel.

6.94: Startansicht: Nach einem Quartals- oder Halbjahreswechsel seit dem letzten Besuch (laut „Beginn …“-Daten) öffnet jede Klasse beim Start das aktuelle Quartal – auch nach dem Wiederherstellen eines Backups. Bewusst geöffnete ältere Quartale bleiben erhalten. Die zuletzt geöffnete Ansicht aus einem Backup wird beim Wiederherstellen nicht mehr überschrieben.

6.95: Tests: Gruppe A/B per Klick umschalten (Feld statt Auswahlliste, A blau, B orange). Schieberegler für die Rohpunkteskala auf der Testseite – links ++ (grün), rechts --- (rot); Griffe zeigen Punkte und Prozent, Ziehen schaltet auf „Manuell“, bei A/B je Gruppe ein Regler.

6.96: Tests: Rohpunktefelder mit Rahmen und ohne Pfeile. Enter schließt die Eingabe ab und springt zur nächsten Zeile; ist keine weitere Ziffer möglich (z. B. „19“ bei max. 21), geschieht das automatisch. Zu große Werte lassen sich nicht eintippen. Der Regler „Grenzen verschieben“ im Fenster „Bewertungsgrenzen – Fach“ ist gespiegelt (links ++, rechts ---).

6.97: Tests: Ein gemeinsamer Regler „Notengrenzen“ in Prozent – bei A/B für beide Gruppen, mit den Punkten je Gruppe darunter. Verschieben nur bei „Manuell“. Die Skalen der Gruppen zeigen nur noch die Punktbereiche. Ältere manuelle Punktgrenzen werden einmalig (nach Gruppe A) in Prozent umgerechnet. Datenschutz-Button: offenes Auge, im aktiven Modus mit Strich (von unten links nach oben rechts).

6.98: Tests: Über dem Regler „Notengrenzen“ der Umschalter „Automatisch | Manuell“, darunter rechts „Fachvorgabe wiederherstellen“ (bei Tests mit Noten/Notenpunkten „Zurücksetzen“). „Manuell“ übernimmt die Fachvorgabe als Ausgangswerte. Rohpunkte: Nach der Eingabe springt kein anderes Feld mehr an – Enter oder eine vollständige Zahl (z. B. 19 bei max. 21) schließen nur ab.

6.99: Backup: Neuer Bereich „Speicherort“ (Chrome/Edge am Mac/PC): Downloads, jedes Mal fragen oder fester Ordner – gilt für JSON und Excel. Tests: Button „Fachvorgabe wiederherstellen“ unter dem Regler wieder entfernt (dafür gibt es den Hinweis oben).

7.00: Gewichtung bei Klassenarbeiten: Umschalter „% | x:y“ statt „% | Verhältnis“ – kürzer, überdeckt die erste Spalte nicht mehr.

7.01: Bewertungsgrenzen – Klassenarbeiten im Stil der Tests: Gewichtung mit „% | x:y“, Schalter Tendenzen/1+ unter „Notengrenzen“, neuer Kasten „Grenzen verschieben“ (fünf Grenzen zwischen ganzen Noten, Tendenzen werden gleichmäßig verteilt; bei Fehlern links 0 %) und dritte Spalte „Beispiel“ (40 Punkte bzw. 100 Wörter). Klassenarbeiten: Rohpunkte-/Fehlerfelder neutral wie bei Tests (Farbe nur in der Teilnote), ohne Pfeile; Enter schließt ab, ohne in ein anderes Feld zu springen; passt keine weitere Ziffer mehr, endet die Eingabe automatisch.

7.02: Bewertungsgrenzen: neuer Reiter „Klausuren“ (rechts) für die Oberstufe mit Gewichtung, Regler „Grenzen verschieben“ (Griffe an 13|12, 10|9, 7|6, 4|3, 1|0) und Tabelle Punkte | Anteil | Beispiel. Standard für alle Fächer in Klassen mit Notenpunkten ist der KMK-Beschluss (4 Punkte ab 40 %, 1 Punkt ab 20 %); eigene Prozentwerte einer einzelnen Klausur haben Vorrang. Im Fenster „Bewertungsgrenzen“ werden die Reiternamen nicht mehr umbenannt.

7.03: Klassenarbeiten/Klausuren wie Tests: In der Navigation ein Reiter „Klassenarbeiten“ (bzw. „Klausuren“), der eine Übersicht öffnet – je Arbeit Datum, Thema und Note, rechts der Durchschnitt, unten Klassenschnitt und Anzahl unter 4 (bzw. unter 5 Punkten). „Öffnen ›“ führt zur Seite der jeweiligen Arbeit, dort führt „Klassenarbeiten-Übersicht“ zurück. Bestehende Daten und ältere Backups bleiben unverändert nutzbar.

7.04: Seite einer Klassenarbeit/Klausur: Aufgaben als Karten über der Tabelle (Name, Gewicht, Fehler/Rohpunkte, entfernen, „＋ Aufgabe“), der Umschalter „% | x:y“ rechts daneben; die Tabelle zeigt im Kopf nur noch Name und Gewicht. Bewertungsgrenzen – Klausuren: 4 Punkte immer schraffiert (nicht bestanden), auch im Regler; Hinweis „Bestanden ab 5 Punkten“.

7.05: Ergebnistabellen von Klassenarbeiten/Klausuren, Testseiten und der Übersicht sind nur noch so breit wie nötig (feste Namensspalte); „Schüler:in“ steht links über den Namen.

7.06: Gleiches Layout für Tests und Klassenarbeiten: Jede Skala steht in einem einklappbaren Kasten „Notengrenzen“ (mit Kurzinfo, Auf/Zu wird gemerkt) – Einstellungen, bunte Skala mit Schiebern und darunter die Tabelle, in der Mitte in zwei Spalten umbrochen. Bei Klassenarbeiten lassen sich die Schieber verschieben, wenn „Manuell“ eingeschaltet ist; 4 Notenpunkte bleiben schraffiert.

7.07: Klassenarbeiten: Die Notentabelle unter dem Regler ist ab mittlerer Fensterbreite in zwei Spalten umbrochen – jetzt auch bei „Manuell“ (Reihenfolge der Eingaben und Tab-Taste bleiben erhalten). Auf sehr breiten Bildschirmen (ab ca. 1900 px, z. B. großer Monitor) läuft auch die Schülerliste der Ergebnisse in zwei Spalten.

7.08: Notentabelle (zweispaltig): Zellen mittig, durchgehende Zeilenlinien. In den Notengrenzen-Kästen der Klassenarbeiten entfällt die dort wirkungslose Leiste (1. Quartal/Schraffuren, Kompaktansicht, Drucken). Tests-Übersicht: Button „Öffnen ›“ statt „Rohpunkte“, wie bei Klassenarbeiten.

7.09: Klassenarbeiten mit nur einer Aufgabe: keine Aufgabenkarte, nur „＋ Aufgabe“; „Bewertung nach: Rohpunkte/Fehler“ steht über den Notengrenzen, nicht benötigte Skalen werden ausgeblendet. Schalter „Tendenzen“ bei den Ergebnissen entfällt (der Dreifach-Umschalter regelt das). Notenspiegel der Tests ohne Zwischenstufen (nur ++ bis ---). Durchschnittszeile ohne „Punkte“, damit sich nichts überlagert.

7.10: Klassenarbeiten: Notentabelle wie bei Tests – nur „Rohpunkte | Note“, ohne Prozentspalte und Pfeilfelder, schlicht ohne Farben, links und rechts je ein Rahmen (4 Notenpunkte bleiben schraffiert). Grenzen bei „Manuell“ über den Regler; mit Tendenzen werden die Zwischenstufen gleichmäßig verteilt. Fehler behoben: Die Skalen einer Arbeit erschienen teils erst nach dem Neuladen.

7.11: Klassenarbeiten: Bei nur einer Aufgabe kein Aufgabenbereich mehr – „＋ Aufgabe“ als Button zwischen „Import …“ und „Notenspiegel“. Notengrenzen wie bei Tests: Hinweis „Grenzen: Fachvorgabe/automatisch“ (blau) bzw. „eigene Werte“ (orange) mit Button „Fachvorgabe übernehmen“/„Automatisch berechnen“ statt Kreispfeil, dazu der Umschalter „Automatisch | Manuell“. Neu: „Fortschritt“ – Balken über der Schülerliste zeigt, wie viele Arbeiten korrigiert sind (Rot → Grün, bleibt beim Scrollen sichtbar).

7.12: Ergebnis-Umschalter „2−“ zeigt Tendenzen unabhängig vom Schalter „Tendenzen“ der Skala; Fortschrittsbalken in hellen Notenfarben (Rot → Orange → Gelb → Grün).

7.13: Klassenarbeit: Automatisch/Manuell rechts; Tests: Grenzen-Kasten innerhalb von „Notengrenzen“, Rohpunkte und Grenze bei A/B oberhalb der Skala; umbrochene Schülerliste ohne Leerspalten, Ergebnis direkt neben den Aufgaben.

7.14: Klassenarbeit: Automatisch/Manuell wirklich rechtsbündig; Ergebnis „2,4“ rechnet mit den feinen Tendenzwerten (2− = 2,33); neuer Umschalter Schraffur | Rahmen für Tendenzen und 4 Notenpunkte.

7.15: Rahmen-Modus mit weißer Trennlinie, 4− mit kräftigerem Rot, 4 Notenpunkte bleiben schraffiert; Klassenarbeit: Halbe Punkte/Tendenzen und Automatisch/Manuell in der Zeile der Eingabefelder; Tests: Eingabefelder mit Rahmen und Einheit wie bei Klassenarbeiten, Trennlinie über dem Grenzen-Kasten entfernt; Titelzeile mit gleich hohen Feldern und Knöpfen.

7.16: „Grenze für ausreichend“: bei „Automatisch“ gesperrt (zeigt die Vorgabe), bei „Manuell“ bearbeitbar und verschiebt den Griff 4/5 bzw. − / −− auf der Skala – bei Klassenarbeiten und Tests gleich.

7.17: Test-Detailseite: Titel „Test“, Thema als Eingabefeld (wie bei Klassenarbeiten), Kopfzeile Tests-Übersicht · Thema · Datum · Drucken, Kompaktansicht entfernt; Klassenarbeit: Kopfzeile von „Notengrenzen“ zeigt im Modus Manuell die aktuelle Grenze.

7.18: Dezimalnoten (2,4) werden nach der nächstgelegenen Tendenz markiert (Schraffur bzw. Rahmen wie 2−); gerundete Noten bleiben unmarkiert.

7.19: Klassenarbeit/Klausur: Kopfzeile wie bei Tests – Übersicht mittig, rechts daneben Thema und Datum, Drucken ganz rechts.

7.20: Kopfzeile von Klassenarbeit, Klausur und Test: Thema direkt neben dem Titel, Übersichts-Knopf genau mittig, Datum und Drucken rechts; Ergebnis-Umschalter zeigt „2,3 | 2− | 2“.

7.21: Ansichts-Schalter in der Zeile „Ergebnisse“: „Aus | Schraffur | Rahmen“ (ersetzt den Schalter „Schraffuren“), Kompaktansicht, Drucken; bei Tests „Drucken“ ebenfalls in der Zeile „Ergebnisse“.

7.22: „Bewertung nach“ bzw. die Skalen-Auswahl je Aufgabe erscheint nur noch, wenn es mehr als eine Bewertungsgrundlage gibt (Klassenarbeiten, Klausuren und Tests).

7.23: Klassenarbeiten/Klausuren: Gewicht je Arbeit in der Übersicht (Standard 1×), wirkt auf den Durchschnitt und die Halbjahresnote; Tests-Übersicht: Spaltenkopf wie bei Klassenarbeiten (Name, Datum als Text, Gewicht, Öffnen).

7.24: Tests-Übersicht reduziert wie die Klassenarbeiten-Übersicht (1. Quartal, Kompaktansicht, Drucken) mit Knopf „＋ Test“; Testseite mit Knopfleiste: Schülerübersicht, ＋ Schüler:in, Geschlecht, Import, Fortschritt, Notenspiegel, Eingaben löschen (nur dieser Test).

7.25: „Aus | Schraffur | Rahmen“ landet zuverlässig in der Zeile „Ergebnisse“; Notengrenzen-Kästen tragen den Namen der Aufgabe(n), die die Skala nutzen (z. B. „Notengrenzen · Aufgabe 1“), bei nur einer Aufgabe nur „Notengrenzen“.

7.26: Klassenarbeiten-/Klausuren-Übersicht: „−“ neben dem Titel entfernt eine Arbeit (mit Rückfrage); Vergleich „1. Quartal“ bei Tests ohne doppelte Datumsfelder.

7.27: Klassenarbeiten-/Klausuren-Übersicht: Umschalter „2,3 | 2− | 2“ (Klausur „10,6 | 11“) über „Durchschnitt“, lange Themen gekürzt (vollständig beim Darüberfahren); „1. Quartal“ zeigt einen Hinweis, wenn es nichts zum Vergleichen gibt.

7.28: Fehler behoben: Schalter „1. Quartal“ ließ sich auf vielen Seiten nicht bedienen – zwei Anzeige-Skripte schoben die Schalter endlos hin und her (Endlosschleife). Entlastet auch den Rechner.

7.29: Halbjahresnote ohne Schalter „1. Quartal“ (Q1 und Q2 stehen dort bereits); App-Symbol erscheint auch in der direkt geöffneten Einzeldatei.

7.30: „Aus | Schraffur | Rahmen“ ersetzt den Schalter „Schraffuren“ auf allen Seiten (auch Klausuren, Mündliche Mitarbeit); kein Verdoppeln mehr beim Umschalten von „2,3 | 2− | 2“; bleibt auch im Rahmen-Modus sichtbar.

7.31: Klassenarbeiten-Übersicht: Tendenz und Dezimalnote rechnen mit den feinen Werten wie auf der Detailseite (2− statt 2), „Durchschnitt“ steht über dem Umschalter; Farbgestaltung färbt jetzt auch nachgeladene Bereiche um (keine blauen Reste bei Rosé usw.); Dialog „Farbgestaltung“ ohne Fokusrahmen beim Öffnen.

7.32: Sperre „🔒 Zurückgegeben“ für Klassenarbeiten, Klausuren und Tests (nur noch ansehen/drucken, Entsperren jederzeit); Klausur-Notenfelder ohne Doppelpfeil, Enter bestätigt ohne Weiterspringen; Farbdialog öffnet ohne Fokusrahmen.

7.33: Übersicht: Umschalter „2,3 | 2− | 2“ steht auf Höhe von „Gewicht“, mit Abstand unter „Durchschnitt“.

7.34: Fortschritt auf der Testseite funktioniert auch bei vollem Browserspeicher; Fortschritt-Knopf mit gleichem Rahmen wie die anderen Knöpfe; neue Hilfe-Rubrik „Gut zu wissen“ mit nützlichen Funktionen und dem Weg dorthin.

7.35: Notenspiegel zeigt Art und Thema der Arbeit (z. B. „Test – L16 (Wdh.)“, „Klassenarbeit – Demographie“), lange Titel gekürzt, darunter Fach · Klasse; von der Testseite aus zählt er nur diesen Test.

7.36: Prüflauf: Einzahl „Klausur/Klassenarbeit/Test“ bei genau einer Arbeit; Notenspiegel-Titel im Ausdruck einzeilig gekürzt, Umschalter wird nicht mitgedruckt; Anzeige-Schalter funktionieren auch bei vollem Browserspeicher (Schraffur/Rahmen, 1. Quartal, Durchschnitt-Umschalter); ungenutzter Code entfernt.

7.37: Interner Umbau (keine sichtbare Änderung): Die Zusatzmodule des Noten-Managers hängen sich jetzt über eine zentrale Stelle an Seitenwechsel, Seitenaufbau und Navigation statt sich gegenseitig zu umhüllen; ein Fehler in einem Modul bricht die anderen nicht mehr ab.

7.38: Interner Umbau, Teil 2 (keine sichtbare Änderung): auch der Unterrichts-Manager nutzt die zentralen Erweiterungspunkte (Tischaufbau, Klassenwechsel, Stunde aktualisieren); ein Fehler in einem Modul bricht die anderen nicht mehr ab.

7.39: Speicheranzeige: Backup → „Speicher“ zeigt, wie voll der Browserspeicher ist (mit Farbbalken und größtem Anteil); ab 85 % erscheint oben eine Warnung mit „Backup öffnen“ und „Später“.

7.40: „＋ Test“/„＋ Klassenarbeit“ als Kasten im Tabellenkopf, Aus/Schraffur/Rahmen als Bildsymbole, Schnell-Backup-Doppelknopf

7.41: Hinweis „weniger als 3 mündliche Noten“ im Sitzplan, dickerer Hausaufgaben-Rahmen ab der 3., Klassenarbeits-Titel in der Übersicht gekürzt

7.42: Mündliche Noten, Hausaufgaben und Material werden übers ganze Halbjahr gezählt; „M“ am Tisch bei fehlendem Material

7.43: Hilfe: neues Kapitel „Neu“ mit den letzten zehn Funktionen; Hilfe-Kapitel und README auf den aktuellen Stand gebracht

7.44: Kopfzeile von Klassenarbeit, Klausur und Test passt aufs iPad: „Zurückgegeben“ dort nur als Schloss, hochkant zweizeilig

7.45: Sitzplan: Bei ausgeschalteten Bewertungen sind alle Tische weiß (auch ohne Tönung für fehlende mündliche Noten)

7.46: Sitzplan: „Schüler finden“ steht jetzt links von „Zufallsauswahl“

7.47: Fehler behoben: Fehlende Hausaufgaben und Material ließen sich im Sitzplan nicht speichern, solange im Noten-Manager noch das vorige Quartal ausgewählt war

7.48: Hausaufgaben und Material: Spalte „Fehlend“ zählt übers ganze Halbjahr (auch für die Eltern-Mail)

7.49: „Geräte abgleichen“ entfernt (Backup-Dialog, blauer Punkt, Hilfe); Reste des Änderungsprotokolls werden aufgeräumt

7.50: Notenspiegel (Notenpunkte): 4 Punkte werden schraffiert dargestellt – Punktzahl und Balken

7.51: Quartals-/Halbjahresübersicht: Spalten Selbsteinschätzung und Quartalsnote 1/3 schmaler

7.52: Hinweis auf neue Versionen („Jetzt aktualisieren“); Web-App fragt beim Server nach, damit Updates nicht im Zwischenspeicher hängen bleiben

7.53: Datenschutzmodus im Sitzplan: Namen auch auf bewerteten Tischen unscharf, jeder Tisch eine echte Zufallsfarbe, Rahmen und Hinweise ausgeblendet

7.54: Sitzplan: „Perspektive“ steht jetzt links neben „Schüler finden“

7.55: Backup sofort wiederherstellen (⬆ neben „Backup“); jede Wiederherstellung lässt sich rückgängig machen; Rückfrage nennt das Datum des Backups

7.56: Kopfzeile: Umschalter Unterrichts-/Noten-Manager exakt mittig (am Mac)

7.57: „1. Quartal“ und „Kompaktansicht“ als beschriftete Knöpfe (an = hellblau), überall einheitlich, Kompaktansicht direkt rechts neben 1. Quartal

7.58: Leere Eingabefelder: Platzhalter („Punkte“, „Fehler“) heller; Kompaktansicht-Symbol zeigt waagrecht zusammenrückende Spalten

7.59: „Bewertungen“ im Sitzplan (Auge) und „Als Noten“ im Notenspiegel als beschriftete Knöpfe wie 1. Quartal/Kompaktansicht

7.60: Notenspiegel: neues Symbol für „Als Noten“ (waagrechte Balken: viele dünne → wenige breite)

7.61: iPad: Knöpfe rechts in der Kopfzeile enger zusammen

7.62: iPad hochkant: App-Name ausgeblendet (nur Symbol), Umschalter Unterrichts-/Noten-Manager mittig zwischen Symbol und Knöpfen

7.63: Klassenarbeit/Klausur: Übersichts-Knopf auch bei mittlerer Breite (iPad quer) exakt mittig

7.64: iPhone (Schritt 1): schmale Kopfzeile mit Auswahl als Blatt von unten, Leiste unten (Unterricht · Noten · Backup · Mehr), Ansichts-Knöpfe als wischbare Pillen-Reihe

7.65: iPhone: Leiste unten höher und mit Abstand zum Home-Balken und zu den Display-Rundungen

7.66: Version auf dem iPhone sichtbar: unten im Blatt „Mehr“ und in der Hilfe; iPhone quer ohne abgeschnittenen App-Namen

7.67: iPhone: Bewertungsfenster als Blatt mit Zurück/Weiter, bleibt nach der Bewertung offen, aktueller Tisch blau umrandet; quer Leiste links

7.68: iPhone-Sitzplan kompakter: ohne Koordinaten und Hinweistext, Zoom nur mit −/+, Raumtitel und Moduswechsel in einer Zeile

7.69: iPhone: Quartals- und Halbjahresübersicht als Karten mit Umschalter Karten/Tabelle; Selbsteinschätzung und Quartalsnote in der Karte eintragbar

7.70: iPhone: Karte antippen öffnet ein Blatt mit allen Einträgen der Person; ‹ › oder Wischen zur nächsten Person

7.71: iPhone: mündliche Noten auf den Eingabeseiten mit dem bunten Fenster als Blatt (ohne Tastatur), Zurück/Weiter je Termin

7.72: Klassenarbeiten/Klausuren erscheinen in der Quartalsübersicht nicht mehr als „Q1 · …“ (sie gehören nur zum Halbjahr); iPhone-Detailblatt zeigt das 1. Quartal getrennt

7.73: Excel-Export: Klassenarbeiten/Klausuren nur noch in der Halbjahresübersicht, nicht mehr in den Quartalsblöcken

7.74: iPhone: Karten-Ansicht lässt sich nicht mehr seitlich verschieben (nur senkrecht scrollen); Halbjahresübersicht zeigt groß die Halbjahresnote

7.75: iPhone-Karten: Noten als farbige Balken je Bereich (je länger, desto besser); Eintragefelder in einer Zeile

7.76: iPhone-Karten zeigen die Gewichtung: Balken als Rechenbaum mit Prozenten (Halbjahresnote = Sonstige + KA; Sonstige = 1./2. Quartal bzw. MM + Tests)

7.77: iPhone-Karten: alle Balken beginnen auf gleicher Höhe; Stufen nur links eingerückt, Unterpunkte mit dünnerem Balken

7.78: iPhone: Gewichtungen als Schieberegler mit Schnellwahl (1:1, 2:1, 3:1, 4:1 bzw. 1:1, 2:1, 1:2 – exakt gerechnet)

7.79: iPhone: Auswahl-Blatt und „Mehr“ lassen sich nach unten wegwischen

7.80: iPhone-Karten: alle mündlichen Noten des Quartals als farbige Kästchen mit Datum unter „MM Ø“

7.81: Schraffur-Schalter gilt jetzt auch für die iPhone-Karten, das Detailblatt und das bunte Eingabefenster

7.82: iPhone: Noten-Manager als schlanke Lese-Version – nur Fach und Klasse wählen, Karten der Quartalsübersicht nach Datum, 1. Quartal je Karte aufklappbar, Sortierung nach Name oder Note

7.83: iPhone-Karten: fehlende Hausaufgaben (und Material) des ganzen Halbjahres als rote Kästchen mit Datum, ab 3× rot; Balken bei ausgeschalteter Schraffur wieder gefüllt; Karten-Ansicht ohne Dauer-Neuaufbau (schont den Akku)

7.84: iPhone-Kopfzeile: Backup speichern ⬇ | wiederherstellen ⬆ als runde Doppel-Pille, runder Rückgängig-Knopf, schmalere Auswahl; Version als Marke hinter „Hilfe“ im Blatt „Mehr“

7.85: iPhone: Leiste unten Unterricht · Noten · Aktuell · Hilfe; „Aktuell“ öffnet die Lerngruppe laut Stundenplan (sonst die zuletzt unterrichtete); oben nur Lerngruppe, Datenschutz, Backup und Rückgängig

7.86: iPhone-Kopfzeile: Rückgängig-Pfeil mittig, alle runden Knöpfe gleich groß, Kopfzeile passt wieder in die Breite

7.87: iPhone-Unterricht: nur Sitzplan im Bewertungsmodus, oben Datum („Heute ▾“) und Perspektive; Pult antippen dreht den Plan; Seitenleiste und übrige Knöpfe ausgeblendet

7.88: iPhone: quer wieder Fach · Klasse in der Auswahl; Karten: „Selbsteinschätzung“ ausgeschrieben, „1. Quartal“ mit Auge und bündig mit den Eingabefeldern

7.89: iPhone-Unterricht: passt der Sitzplan nicht aufs Display, werden leere Reihen/Spalten zu schmalen Gängen und Tische nötigenfalls flacher; Bewertungsansicht auch quer; Stundenplan: je Klasse nur ihre Räume wählbar

7.90: iPhone quer: schlanker Noten-Manager (Karten) wie hochkant

7.91: iPhone-Karten: Mündlich, Tests und Klassenarbeit als farbige Kästchen mit Datum statt schmaler Balken

7.92: iPhone-Karten: keine Balken mehr, Noten rechts im farbigen Kästchen, fehlende HA rot; oben Tendenzen-Schalter Aus/Schraffiert/Rahmen statt Sortierung

7.93: iPhone-Karten: „1. Quartal“ blendet die Noten des 1. Quartals blass vor dem 2. Quartal ein (Quartalsnote Q1 blau umrandet oben); HA/Material quartalsweise, aufgeklappt mit Halbjahressumme; Werte auf Höhe der Kästchen; Klassenarbeit ganz unten

7.94: iPhone: Datenschutzmodus auch in den Noten-Karten (Namen unscharf, Noten mit Zufallsfarben), Hinweis über der unteren Leiste; „Mündliche Mitarbeit“, „Sonstige Mitarbeit“, ohne „Halbjahr“-Marken

7.95: iPhone-Karten: Werte rechts exakt auf Höhe der Kästchen, Mündliche Mitarbeit/Tests unter der Sonstigen Mitarbeit eingerückt, Detailblatt nach unten wegwischen, Q1-Rahmen auch im Rahmen-Modus

7.96: iPhone-Karten: Quartalsnote des 1. Quartals so groß wie die aktuelle Note mit Trennstrich, keine grauen Rahmen um Tests/Klassenarbeit, keine 100 % ohne Tests

7.97: iPhone: fehlende HA als rotes Symbol mit weißem ×, Gewichtung auch bei Sonstiger Mitarbeit und Klassenarbeit, Backup-Knöpfe breiter, Klasse mittig in der Kopfzeile

7.98: iPhone: fehlende HA/Material unter der Sonstigen Mitarbeit eingerückt, Hinweis „Noch keine Quartalsübersicht“ schließbar bzw. andere Klasse wählen, Klasse mittig im blauen Feld

7.99: iPhone-Karten: Anteile von Mündlich/Tests auf die Halbjahresnote umgerechnet (z. B. 40 % / 10 %); „Aktuell“ sagt genauer, ob kein Stundenplan gespeichert ist oder nur keine passende Stunde

8.00: iPhone-Karten: Noten des 1. Quartals nicht mehr blass, Klassenarbeit-Kästchen gleich groß; Wiederherstellen zeigt, ob das Backup einen Stundenplan enthält

8.01: iPhone: „Aktuell“ springt in die laufende Stunde (mit Datum und Raum), sonst Stundenplan für heute und den nächsten Schultag; Hinweise über den Karten (3× HA fehlend, ohne mündliche Note) zum Filtern; Notiz je Person (iPhone im Detailblatt, Mac in der Quartalsübersicht)

8.02: Code aufgeräumt: ungenutztes „Mehr“-Blatt, nicht mehr erreichbares iPhone-Eingabeblatt und veraltete Stilregeln entfernt, Kopfzeilen-Regeln zusammengefasst (keine sichtbare Änderung)

8.03: Code aufgeräumt: Stilregeln der iPhone-Karten zusammengefasst (eine Regel je Zeile, überschriebene Angaben entfernt) – keine sichtbare Änderung

8.04: iPhone-Karten: Schalter „1. Quartal“ oben blendet das 1. Quartal bei allen Karten ein/aus (einzelne Karten weiter umschaltbar)

8.05: Hilfe, Kurzanleitung und README: eigenes Kapitel „Auf dem iPhone“ mit allen aktuellen Funktionen; veraltete iPhone-Absätze ersetzt

8.06: iPhone: Detailblatt im selben Aufbau wie die Karte (Abschnitte, Werte rechts, 1. Quartal immer eingeblendet, größer), bei Tests der Name unter dem Datum

8.07: iPhone-Detailblatt: Zeile „Halbjahresnote“ über den Quartalsnoten (eingetragen in voller Farbe, sonst heller der errechnete Wert)

8.08: iPhone: Selbsteinschätzung und Quartalsnote mit kompakter Marke „Q1“/„Q2“; „Quartalsnote“ wird erst mit zwei eingetragenen Noten zu „Quartalsnoten“; Gewichtung Sonstige Mitarbeit/Klassenarbeit immer angezeigt, wenn hinterlegt

8.09: iPhone-Karten: Schalter Dezimal / Tendenz / Gerundet für errechnete Werte (bei Notenpunkten Dezimal / Ganze Punkte); „Quartalsnoten“ auch neben dem vorgeschlagenen Wert

8.10: iPhone-Karten: Klassenarbeit auch ohne Note (mit Gewichtung) aufgeführt, Quartalsmarke „Q2“ hinter dem Namen statt in den Feldern, beide Dreifachschalter mit Symbolen wie am Mac

8.11: iPhone-Detailblatt: Halbjahresnote immer unter der Notiz – ohne Klassenarbeit hell als Vorschlag aus der Sonstigen Mitarbeit; doppelte „Q2“-Marke bei den Quartalsnoten entfernt

8.12: iPhone-Karten: oben links Dezimal/Tendenz/Gerundet, rechts Schraffur-Schalter; darunter „1. Quartal“ links und die HA-Hinweise rechts

8.13: iPhone-Karten: Schalter getauscht (links Schraffur, rechts Dezimal/Tendenz/Gerundet); bei Tests nur das Datum; Klassenarbeit mit Datum unter der Note

8.14: iPhone-Karten: oben „1. Quartal“ (runde Pille) und HA-Hinweise, darunter die beiden Dreifachschalter

8.15: iPhone-Karten: Überschrift „1. Halbjahr · 2. Quartal“ oben, Hinweis „Antippen zeigt alle Einträge“ über den Karten; Schraffur „Aus“ wird in Karten und Detailblatt sofort angewendet (robuster)

8.16: iPhone-Karten: Σ vor den Summen bei Hausaufgaben und Material fehlend (wie Ø beim Durchschnitt)

8.17: Notizen: Hinweis „📝 Notizen in dieser Klasse“ mit Liste (Bearbeiten/Erledigt) im Noten-Manager und auf dem iPhone; im Sitzplan orangener Punkt am Tisch und Notiztext im Bewertungsfenster

8.18: iPhone-Karten: untere Zeile (1. Quartal, Selbsteinschätzung, Quartalsnote) entfernt – eingetragen wird im Detailblatt, das 1. Quartal blendet der Schalter oben ein

8.19: iPhone-Unterricht: Bewertungsfenster lässt sich nach unten wegwischen

8.20: iPhone-Karten: Hinweise kürzer („3× HA fehlend“, „Ohne mündliche Note“; bei mehreren „3× HA“, „ohne MM“), damit sie neben „1. Quartal“ in die erste Zeile passen

8.21: Datenschutzmodus: bei jedem Einschalten neue, zufällig gemischte Farben (vorher blieben sie im Sitzplan durch die Farbgestaltung eingefroren und wiederholten sich)

8.22: iPhone: App-Name, Version und Untertitel oben im Hilfefenster

8.23: iPhone: Hilfe als Blatt von unten (Griff, ✕, nach unten wegwischen) wie alle anderen Blätter; Notizen-Liste wegwischbar; ✕ im Bewertungsblatt

8.24: Hilfe: Rubrik „Neu“ auf den aktuellen Stand gebracht (zusammengefasst nach Themen)

8.25: Notenpunkte: Durchschnitte werden nach der gerundeten Punktzahl eingefärbt – z. B. 3,5 Punkte wie 4 Punkte (immer schraffiert), 3,4 Punkte wie 3 Punkte

8.26: Hilfe: „Erfunden von Torsten Gruber“ – im Kopf des Hilfefensters und als Eintrag „Über den Classroom-Manager“

8.27: Hilfe: Erfinder-Hinweis nur noch unter „Gut zu wissen“ → „Über den Classroom-Manager“

8.28: iPhone-Unterricht: Plätze lassen sich nicht mehr verschieben/tauschen und freie Tische nicht zuweisen – nur noch bewerten
8.29: iPad/iPhone: Kein Hineinzoomen mehr per Zwei-Finger-Geste oder Doppeltippen (Kopfleiste, Seiten); Scrollen bleibt
8.30: Umbenennen: Sitzpläne (auch Räume, gespeicherte Versionen, Paare/Tabu) und Notizen ziehen den neuen Namen mit – auch nach dem Wiederherstellen eines Backups auf einem anderen Gerät; frühere Umbenennungen mit kleinem Tippfehler werden beim Laden repariert
8.31: Nach einem Update (auch wenn die App direkt mit der neuen Version startet) erscheint einmal kurz „✓ Aktualisiert auf Version …“ mit „Was ist neu?“ (öffnet die Hilfe bei „Neu“); Update-Prüfungen legen keine Einträge mehr im Offline-Speicher ab
8.32: Kompaktansicht mit eingeblendetem 1. Quartal: Q1-Spalten haben die gleiche Größe wie die übrigen, lesbare Überschriften („Q1 · L14 · 10.09.2026“) und eine Trennlinie zum 2. Quartal
8.33: Kompaktansicht: Q1-Tests nur mit Datum („Q1 · 10.09.2026“), ohne Titel
8.34: Tests-Übersicht: der gestrichelte „＋ Test“ öffnet „Test erstellen“ (Rohpunkte mit Detailseite oder direkte Eingabe in der Spalte)
8.35: Update-Hinweis: „Was ist neu?“ erscheint nur, wenn es seit der zuletzt benutzten Version neue Einträge gibt; diese sind in der Hilfe grün markiert („Neu für dich“)
8.36: Schalter „2,3 | 2− | 2“ (bzw. „10,6 | 11“): solange alle Ergebnisse glatt sind, sind Dezimal/Tendenz ausgegraut (Tabellen, Klassenarbeits-Übersicht, iPhone-Karten); gespeicherte Auswahl gilt wieder bei Zwischenwerten
8.37: Tests-Übersicht: Schraffur-Schalter (Aus/Schraffiert/Rahmen) über dem Testmittel-Schalter, beide gleich groß; iPhone: Wischfenster ohne ✕
8.38: Testmittel-Kopf: Schalter 5 px höher, „Testmittel“ 5 px tiefer
8.39: „Schüler finden“ markiert beim Tippen alle passenden Plätze im Sitzplan blau (Vor- oder Nachname) statt einer Vorschlagsliste; ein Treffer: Enter öffnet das Bewertungsfenster
8.40: Tests-Übersicht: Schraffur-Schalter wieder in der Kopfzeile zwischen „Kompaktansicht“ und „Drucken“; Testmittel-Kopf wieder in normaler Größe, mittig
8.41: Alle Auswahlschalter (z. B. „2,3 | 2− | 2“, „Zeichen | Noten“, „% | x:y“, Schraffur) in Pillenform – auf Mac, iPad und iPhone
8.42: iPhone: Fachkürzel-Chip neben der Klasse (Ek, Ge, En, Ma, De, La, Fr …); Hilfe startet beim ersten Öffnen in „Erste Schritte“, danach auf dem iPhone in „Auf dem iPhone“, am Mac passend zur Ansicht
8.43: iPhone: Auswahl-Blatt für Fach und Klasse zeigt auch im Unterricht keine Zahnräder und kein „+ Fach“/„+ Klasse“ mehr
8.44: iPhone: kein Pfeil mehr neben Klasse und Fach – ein Tipp auf das Feld öffnet die Auswahl
8.45: Schraffur-Schalter auf allen Seiten mit Noten immer an derselben Stelle (zwischen „Kompaktansicht“ und „Drucken“); ohne Tendenzen oder 4 ausgegraut; Hausaufgaben/Material ohne
8.46: Sitzplan (Bewertungsmodus): Felder ohne Tisch unsichtbar, freie Tische blass (iPhone unsichtbar), leere Reihen/Spalten als Gänge (hochkant ½, quer ⅓); iPhone/iPad: belegte Reihen größer (Obergrenze), Mac nur verdichtet; Sitzplanmodus, Beamer, Druck unverändert
8.47: Fehlerbehebung: Nach dem Ausschalten der Tendenzen in den Notengrenzen zeigte die Ergebnisspalte noch alte Tendenz-Noten (mit Rahmen/Schraffur), bis man den Darstellungs-Schalter antippte – jetzt wird sie sofort neu gezeichnet
8.48: iPhone: Sitzplan springt im Querformat nicht mehr zwischen groß und klein; quer stehen „Heute“ und „Perspektive“ untereinander rechts neben dem Plan; Pult ausgeblendet (mehr Platz für die Klasse)
8.49: iPhone: „Heute“ und „Perspektive“ gleich gestaltet (Höhe, Schrift, Farbe); ein anderer Tag bleibt orange markiert
8.50: Klassenarbeiten mit Rohpunkten: Sind in den Notengrenzen die Tendenzen aus, zeigt das Ergebnis nur ganze Noten (keine Feinwerte mit Rahmen/Schraffur) – passend zum Schalter „2“; gilt auch in der Klassenarbeitsübersicht
8.51: iPhone: Pult wieder sichtbar – als schmale Leiste, die beim Einpassen nicht mitzählt (Platz bleibt für die Klasse)
8.52: iPhone: Sitzplan mit zwei Fingern zoomen (nur der Plan, um den Punkt zwischen den Fingern); klein gezogen rastet er eingepasst ein
8.53: iPhone: Nach dem Zoomen mit zwei Fingern wird der Sitzplan neu gezeichnet – keine verschwundenen Tische mehr
8.54: Wichtige Fehlerbehebung: Beim Zoomen mit zwei Fingern konnte der zweite Finger im Bewertungsmodus das Werkzeug „Tische setzen/entfernen“ auslösen und Schüler zu freien Tischen machen – jetzt nur noch im Sitzplanmodus und mit einem Finger
8.55: Sitzplan-Änderungen von 8.46 bis 8.53 zurückgenommen (verdichtete Darstellung, unsichtbare freie Tische, Pult-Leiste, Knöpfe rechts im Querformat, Zoomen mit zwei Fingern, angeglichene Knöpfe) – Sitzplan wieder wie in 8.45; die Schutzkorrektur aus 8.54 bleibt
8.56: iPhone quer: Tische ragen nicht mehr in die schmalen Gänge, Pult-Reihe nicht mehr abgeschnitten
8.57: iPhone quer: Datum und „Perspektive“ untereinander rechts neben dem Plan (mehr Platz für den Sitzplan); hochkant: „2/3“-Plaketten am rechten Rand nicht mehr abgeschnitten
8.58: iPhone: „Heute“ und „Perspektive“ gleich gestaltet (Höhe, Schrift, Farbe); ein anderer Tag bleibt orange
8.59: iPhone quer – Sitzplan füllt die Höhe aus (Reihen bis 1,6-fach höher); Datum/Perspektive werden bei Platzmangel zu Kreisen (H/G, P)
8.60: iPhone quer – kompakte Knöpfe behalten ihr Symbol (H/G ▾, ⇅ P)
8.61: iPhone quer – kompakte Knöpfe mit gleichem Abstand zwischen Buchstabe und Symbol
8.62: Neues Quartal wird automatisch in allen Lerngruppen (gleiches Halbjahr) angelegt
8.63: iPhone quer – oberste Tischreihe bündig mit dem Datumsknopf, Sitzplan weiter oben
8.64: iPhone – Sitzplan links und rechts bündig mit den Knöpfen
8.65: Keine Meldung „Stunde: …“ mehr beim automatischen Wechsel zur aktuellen Stunde
8.66: iPhone quer – Sitzplan und Eingabe als zwei gleich hohe Karten, Knöpfe in Pillenform
8.67: iPhone quer – „H“/„P“ während der Eingabe ausgeblendet, Tische größer
8.68: iPhone – neues Noten-Symbol (Karte mit Häkchen aus dem App-Icon)
8.69: iPhone Noten – runder Knopf neben „1. Quartal“ verkleinert alle Karten (Antippen klappt einzelne auf)
8.70: Schalter einheitlich von schlicht nach ausführlich: 2 | 2− | 2,3 und Aus | Rahmen | Schraffiert (überall)
8.71: iPhone – Selbsteinschätzung und Quartalsnote per Notenauswahl statt Tastatur
8.72: Notenauswahl mit Zwischennoten (1–2 … 5–6); Notenpunkte zeilenweise je Note, 4 Punkte schraffiert
8.73: iPhone – Detailblatt einer Person öffnet immer ganz (bis unter die Kopfleiste)
8.74: iPhone – leere Spalten im Sitzplan nur schmal, wenn die Breite knapp ist
8.75: iPhone Noten – Zwischennoten wie „3-4“ brechen bei langen Namen nicht mehr um
8.76: Hilfe → „Neu“ wieder aktuell (Neuerungen 8.62–8.74 ergänzt)
8.77: iPhone Noten – Ansicht „Halbjahr | Q2“ (Standard: ganzes Halbjahr mit Halbjahresnote aus der App, Q1/Q2 klein darunter); Leiste neu angeordnet
8.78: iPhone Halbjahresansicht ohne Zeile unter der Note; beide Dreifachschalter oben gleich groß
8.79: iPhone – Hinweise über den Karten (z. B. „3× HA fehlend“) rund
8.80: Fehlerbehebung: iPhone-Notenliste flackerte und stockte beim Scrollen (Halbjahr + kleine Karten)
8.81: Mac/iPad – Knopf „Noten“ im Unterrichts-Manager zeigt die Notenkarten der Klasse in der linken Spalte (Schnellansicht)
8.82: Noten-Schnellansicht – beim Antippen eines Schülers im Sitzplan springt die Liste zu seiner Karte
8.83: Detailblatt als Quartalsgespräch – erst nur das Quartal, nach Selbsteinschätzung und Quartalsnote Klassenarbeiten, Halbjahres-Vorschlag und Feld für die Halbjahresnote
8.84: iPhone – Wischfenster von Aktuell, Hilfe und Noten fahren gleich weit aus
8.85: Klassenarbeit/Klausur rechts immer mit Ø
8.86: iPhone – bleibt nach Q2-Beginn im 1. Quartal, solange Q1-Quartalsnoten fehlen (max. 4 Wochen, Hinweis mit „Zu Q2“)
8.87: iPhone 1. Quartal – Leiste kompakt: „Q1 offen“ + runder Knopf, darunter beide Dreifachschalter
8.88: iPhone Halbjahresansicht – Sonstige Mitarbeit zeigt Q1- und Q2-Quartalsnote als Kästchen, rechts Ø des Halbjahres
8.89: Mac/iPad – linke Spalte über zwei verbundene Knöpfe ganz links: ☰ Einstellungen | ☑ Noten (ersetzt ☰ und „Noten“)
8.90: Verschlüsselte Backups (Backup → Verschlüsselung): AES-256, Touch ID/Face ID per Passkey (PRF) und Notfall-Passwort; Wiederherstellen fragt automatisch nach Touch ID
8.91: Noten-Schnellansicht sitzt genau an der Stelle der Einstellungen; zweiter Klick auf ☑ Noten holt die Einstellungen zurück
8.92: Backup-Fenster – Reihenfolge: Speicherort · Automatische Sicherung · Verschlüsselung · Speicher · Daten prüfen
8.93: iPhone Noten – Rand um das Kartenfenster rundum 6 px; kleine Karten zeigen wieder den Mitarbeitswert
8.94: Mac/iPad – Abstand zwischen linker Spalte und Klassenraum wie zur Navigationsleiste (10 px)
8.95: Eingebaute fiktive Beispieldaten realistischer: Profile mit Brüchen, Einträge nur bis 06.11.2026, Stundenplan und Quartalsgrenze für die Demo-Klassen, Klasse 6b mit offenen Q1-Noten (eigene Daten bleiben unberührt)
8.96: iPhone hochkant – Unterrichtsfenster wie die Noten-Karte (6 px Rand, füllt die Höhe), Stundenplan und Hilfe mit 6 px Abstand links/rechts
8.97: Fiktive Beispielklassen mit passenden Sitzordnungen (Reihen, Gruppentische, U-Form, Doppel-U); doppelte alte Sitzplan-Beispiele 7a/9b ausgeblendet
8.98: Testseite – Dreifachschalter (Aus | Rahmen | Schraffur) in der Zeile „Ergebnisse“ links neben „Drucken“, „Zurückgegeben“ oben ganz rechts
8.99: Unterrichts-Manager – Datum mit Pfeilen zur vorigen/nächsten gehaltenen Stunde, eigener Kalender mit markierten Unterrichtstagen, Stunde und Raum unter dem Datum; „Verteilen“ direkt neben „Mehr“
9.00: Stundenplan mit A-/B-Wochen (Startpunkte, geteilte Stunden, Wochenanzeige in „Aktuell“ und Kalender); Datum: Knopf „Heute“ zwischen den Pfeilen statt Text darunter
9.01: iPhone – „Aktuell“, „Hilfe“ und die Noteneingabe als normale Seiten (kein Wischen), Noteneingabe mit „‹ Übersicht“ und ‹ ›, zweiter Tipp auf „Noten“ schließt; Mac ohne bunte Notenauswahl
9.02: Mac/iPad-Schnellansicht – Klick auf eine Karte klappt sie auf bzw. zu, keine Noteneingabe-Seite mehr
9.03: iPhone – Doppelstunden in „Aktuell“ als eine Zeile; Datum über dem Sitzplan mit ‹ ◉ › und demselben Kalender wie am Mac
9.04: Spalte per ⇄ links oder rechts (pro Gerät); iPad-Schnellansicht öffnet die Noteneingabe wie am iPhone; „Tischanordnung …“ im Klassenraum, nur im Sitzplanmodus
9.05: Zoomleiste – „Mehr ▾“ direkt nach „Bewertungen“
9.06: Fehler behoben – Schalter ☰ ☑ ⇄ am Mac nach dem Seitenwechsel ohne Funktion (Endlosschleife); Knöpfe vereinheitlicht (40 px, 10 px Ecken), Tischanordnung als Aktionsknopf, passender Hinweis in der Mac-Schnellansicht
9.07: Schalter ☰ ☑ ⇄ – Klick auf den aktiven Knopf blendet die Spalte aus (auch bei Noten), ⇄ bei ausgeblendeter Spalte ausgegraut
9.08: Spalte rechts – ⇄ im Schalter auf der Seite des Klassenraums (⇄ ☰ ☑)
9.09: Fehler behoben – „Bewertungen“ am iPad doppelt (Leiste und „Mehr“); „Bewertungen“ wandert als Letztes ins Menü
9.10: Aufräumen (Paket 1, ohne sichtbare Änderung) – gemeinsame Geräteerkennung device.js, totes Wisch-Code entfernt (Hilfe, Aktuell, Noteneingabe), überholte iPhone-Stilregeln 8.84/8.96 entfernt
9.11: Aufräumen (Paket 2a, ohne sichtbare Änderung) – 100 überflüssige „!important“/„:not(#_)“ in den iPhone-Kartendateien entfernt, geprüft per Stilvergleich (iPhone, iPad, Mac)
9.12: Zufallsgruppen nicht mehr von der Noten-Spalte verdeckt; iPhone quer ohne ‹ ◉ ›; linke Spalte: Datum → Raum → gespeicherte Sitzpläne
9.13: Mündliche Mitarbeit – Vierfachschalter „+ | 2 | 2− | 2,3“ statt „Zeichen | Noten“ (Notenpunkte: „+ | 11 | 10,6“)
9.14: Aufräumen (Paket 3, ohne sichtbare Änderung) – gemeinsamer gedrosselter Beobachter je Seite (classroomOnDomChange) statt neun einzelner, mit Schutz vor Dauer-Änderungsschleifen
9.15: Aufräumen (Paket 2b, ohne sichtbare Änderung) – 89 überflüssige „!important“/„:not(#_)“ in phone.js entfernt, per Stilvergleich geprüft
9.16: Ergebnisübersicht bei Klassenarbeiten/Klausuren – bildschirmfüllende Liste (Name, Punkte mit Balken, Note in App-Farben, Ø Note/Punkte, Bestanden), automatische Spaltenzahl, nur Ansicht
9.17: Ergebnisübersicht – nur gerundete Noten bzw. ganze Notenpunkte, drei Spalten auf breiten Fenstern, Punkte nicht mehr abgeschnitten (Balken in eigener Spalte)
9.18: Fehlerbehebung – Ergebnisübersicht öffnet auch bei älteren Klassenarbeiten/Klausuren (ohne gespeicherten Typ); Datum notfalls aus dem Datumsfeld der Seite
9.19: Knopf „Ergebnisübersicht“ heißt jetzt „Ergebnisse“
9.20: Klassenarbeit/Klausur drucken – eine DIN-A4-Seite: ohne Teilnoten Notenspiegel, Notengrenzen von–bis, Ergebnisse dreispaltig, Bemerkungen, Unterschriften; mit Teilnoten Kennzahlen, Notenspiegel, Teilnoten-Tabelle, Ergebnisse mit T1…Tn und Endnote
9.21: Ergebnisse und A4-Druck mit Teilnoten (Oberstufe T1–T3; Latein Fehler/Punkte je mit Teilnote, zweispaltig); Spalte „Punkte“ nur bei echten Rohpunkten; Export-Dialog: Bereich „Druckvorlagen“ mit Leerer Klassenliste und Ergebnisseite der Klassenarbeit
9.22: Notengrenzen-Schieber – im Modus „Automatisch“ nur Anzeige (keine Griffe); im manuellen Modus Schalter „Dynamisch“ (4/5 als Anker, anteiliges Mitziehen) und Live-Notenspiegel beim Ziehen
9.23: Notengrenzen – Wechsel von „Manuell“ zu „Automatisch“ verwirft die eigenen Grenzen jetzt nach Rückfrage (vorher galten sie unbemerkt weiter)
9.24: Schuljahresseite liest die Halbjahresnoten wieder (eigene vor berechneter); fehlende Klassenarbeit → Halbjahresnote aus vorhandenen Arbeiten, markiert mit *
9.25: Quartalsnoten – im 2. Quartal Spalten Q1, SoMi · Halbjahr, Halbjahr ∑/✎; im 4. Quartal Halbjahr 1, Halbjahr 2 ∑/✎, Schuljahr ∑/✎ (∑ berechnet, Stift = eigene Note, geht vor); Seite „Schuljahr“ mit Spalte für die eigene Note
9.26: Testseite – bei ausgeschalteten Tendenzen zeigen Rahmen/Schraffur die Tendenz der ganzen Note (Dreifachschalter wirkt auch dann)
9.27: Vierfachschalter entfernt (wieder „Zeichen | Noten“) – behebt eine Endlosschleife, durch die „1. Quartal“ und der Dreifachschalter nicht reagierten; „Aus“ nach „Rahmen“ wirkt wieder; Mittelwert-Köpfe (Bezeichnung 1/3, Schalter 2/3), Schalter in der Vergleichsspalte 1. Quartal; „＋ Termin“ als großer Kasten
9.28: iPhone quer – Datum, ‹ ◉ › und Perspektive hinter Knopf „⋯“, Tische volle Breite; Noten-Spalte bleibt bei offenem Fenster (z. B. Zufallsgruppen) eingefroren stehen
9.29: Stift in den Spaltenköpfen aufrecht (Spitze unten links); Mündliche Mitarbeit ohne Schalter „Zeichen | Noten“ (immer Zeichen)
9.30: „Ergebnisse“ und A4-Druck folgen dem Dreifachschalter (Aus | Rahmen | Schraffur)
9.31: Epochalfach (Klassen bearbeiten: Epoche 1./2. Hj.) – Halbjahresnote = Schuljahresnote, Spalten bei Q2/Q4, anderes Halbjahr ausgegraut; Test-Druck als A4-Seite (mit A-/B-Gruppen); Stift in Schreibrichtung
9.32: Sprachrichtigkeit bei Klausuren (Notenpunkte) – Fehler/Seiten nur bei Betroffenen, ab 5 F/S −1, ab 7 F/S −2 Notenpunkte auf die Endnote
9.33: Schieber im Notenspiegel-Fenster entfernt (doppelt – Notengrenzen nur noch auf der Seite); Stift in den Spaltenköpfen wie der Stift bei „Raum“, mitgeneigt
9.34: Dunkler Modus – Statusleiste/Browserrand oben wird mit eingefärbt (theme-color folgt dem Erscheinungsbild)
9.35: Dunkler Modus – Hilfe auf dem iPhone (nicht-modales Fenster) wurde doppelt umgefärbt und erschien hell; behoben
9.36: Knopf „Ergebnisse“ heißt „Übersicht“; doppelter Spaltenabstand in der Übersicht; „Epochal (1. Hj.)“ / „Epochal (2. Hj.)“
9.37: Klassen bearbeiten – Auswahlfelder nicht mehr abgeschnitten/übereinander; dunkler Modus: Statusleistenfarbe wird an bestehenden Angaben umgestellt
9.38: iPhone-App – Statusleiste im dunklen Erscheinungsbild schwarz mit weißer Schrift (wird beim Start der App gelesen)
9.39: Statusleiste wieder wie in 9.34 (theme-color wird neu angelegt); iOS-Statusleisten-Einstellung aus 9.38 entfernt
9.40: Reihenfolge Fortschritt · Übersicht · Notenspiegel; Aufgaben in Übersicht/Druck als A1, A2 …; Aufgabenspalten mit fester Breite (lange Titel mit …)
9.41: Aufgabenspalten der Klassenarbeit gleich breit (170 px), Eingabefelder fest 110 px
9.42: Assistent „Schuljahr einrichten“ (Fächer, PDF-Listen, Lerngruppen mit Fach/Notensystem/Epochal); leere App zeigt nur die Startkarte; „＋ Aus Listen“
9.43: Schuljahr einrichten – Liste springt nicht mehr nach oben, Fächer alphabetisch, Oberstufe nach Jg. 11/12/13 sortiert (Abiturjahr aus Kurskürzel), nichts vorausgewählt; Mündliche Mitarbeit wird je Lerngruppe angelegt; Fächer ohne Lerngruppe werden ausgeblendet
9.44: „Sitzplan bearbeiten“-Knopf mit oranger Leiste (Tischanordnung, Fertig) statt Modus-Schalter; Bewertungsfenster mit Knöpfen „Abwesend“ und „Notiz“ (aufklappbares Textfeld)
9.45: Pfad über dem Auswahlmenü als schlichter Text (aktuelle Stelle blau); iPhone-Schülerkarte: Notiz kompakt („＋ Notiz“ bzw. gelber Kasten)
9.46: „Einpassen“ mit Rand rechts (Gruppen-Pillen); Dunkelmodus-CSS wieder wie 9.34 (iOS-Statusleiste), Hilfe am iPhone per Klasse ausgenommen
9.47: Notengrenzen-Tabellen komplett farbig; „＋ Aufgabe“ quadratisch; schräge Spaltenköpfe am Kopfband abgeschnitten
9.48: Dialog „Klausur erstellen“: „Rohpunkte → Notenpunkte“ / „Notenpunkte direkt“ mit Erklärzeilen
9.49: Hinweis auf Fachvorgaben beim ersten Anlegen einer Klassenarbeit/Klausur je Klasse; iOS-Statusleiste black-translucent mit Streifen im hellen Modus
9.50: „Fertig“ übernimmt gewählte Tischanordnung, „Abbrechen“ daneben, „Anwenden“ unten entfällt; Zahnrad B; „＋ Aufgabe“ in der Knopfzeile repariert; Statusleisten-Änderungen (9.34–9.49) entfernt
9.51: Vierfach-Schalter Markierungen: „Aus“ (alles weiß, auch 4 NP) · Nur Farbe · Rahmen · Schraffur – appweit, auch iPhone
9.52: Sprachrichtigkeits-Spalte per „＋ Abzug“/„− Abzug“ (Rückfrage, wenn Abzüge eingetragen sind)
9.53: „Aus“ (ohne Farben) auch in Übersicht und Druck; Hilfstext Sprachrichtigkeit („Bei schwerwiegenden und gehäuften Verstößen …“)
9.54: „＋ Abzug“ blau gestrichelt, „− Abzug“ rot gestrichelt
9.55: A4-Druck ohne leere zweite Seite (Seitenhöhe 258 mm)
9.56: Geschlecht in der Schülerübersicht (Knopf im Kopf, m | w je Zeile); Knopf „Geschlecht“ auf den Bewertungsseiten entfällt
9.57: Übersicht bei Tests, Kompaktansicht in der Ergebnis-Zeile, Kopf „Testmittel / 1. Quartal“; Einpassen bis zum Ende der Schalterzeile (+20 px links); Geschlecht-Vorschläge in der Schülerübersicht
9.58: Testdruck nutzt manuelle Grenze; Schülerübersicht/＋ Schüler:in wieder links; Testmittel-Schalter höher
9.59: Test-Übersicht mit eigener Spalte „Gr.“ wie im Druck; Testmittel-Schalter höher
9.60: Stundenplan am iPad ohne automatische Uhrzeit-Auswahl; Schülerkarte: Klassenarbeit vor „Sonstige Mitarbeit · Halbjahr“, SoMi ausgeschrieben
9.61: Testmittel-Schalter 3 px tiefer
9.62: Schülerkarte – Ø der Klassenarbeit folgt dem Darstellungs-Schalter
9.63: Erinnerungen (Glocke) bei 3./5. fehlenden Hausaufgaben bzw. Material, Elternbrief-Vorlagen
9.64: Elternbrief-Vorlagen bearbeitbar (Platzhalter, Unterschrift, zurücksetzen), „wie bereits angekündigt“ entfernt; Erinnerungs-Status im Backup
9.65: Klausur-Fachvorgaben: Gewichtung bei 1/2 Klausuren, Bewertungsart „Direkt“; Elternbrief als formatierter Text kopiert (Leerzeilen)
9.66: Elternbrief Hausaufgaben 5.: Unterstützung zu Hause + Bestätigung statt Gesprächsbitte
9.67: Sortierung A–Z | Note (Tabellen + iPhone-Karten), Erinnerung „Nicht nötig“, Klausur-Dialog mit Fachvorgabe/3 Optionen
9.68: Zweiter Tipp auf A–Z bzw. Note kehrt die Sortierung um
9.69: Notenknopf der Sortierung zeigt die Richtung (6–1/1–6 bzw. 0–15/15–0)
9.70: Sortierung auch auf den Einzelseiten (MM, Tests, Test, Klassenarbeit, Übersicht); Hausaufgaben/Material nach Anzahl fehlend
9.71: Flackern/tote Schalter bei MM, Hausaufgaben/Material, Quartalsnoten behoben; „A“ zählt nicht als offen
9.72: iPhone: Sortierung nach Note erst bei vollständigen Karten, Hinweis beim Antippen
9.73: PDF-Dateiname beim Drucken mit Klasse, Fach, KA-Nummer/Test und Datum
9.74: Endlosschleife des Sortierschalters behoben (Ruckeln iPhone/iPad, träge Navigation Mac); Hinweis in der Seitenleiste sichtbar
9.75: Optimierung: Beobachter-Schleifen im Unterrichts-Manager behoben, Begriffe/Dezimal/Drucken-Knopf effizienter, Sortier-Eingriff durch Datenreihenfolge ersetzt; Ruhe- und Zuordnungstest
9.76: Halbjahreszeilen: SoMi · Halbjahr übernimmt eigene Q2-Note sofort, Klassenarbeit nach SoMi · Halbjahr, Halbjahr ∑ 100 %; keine KA-Spalte auf Quartalsseiten
9.77: iPhone-Kopfzeile: Rückgängig links neben Backup (wie am Mac)
9.78: Erinnerungen – Erledigt ausklappbar; Vorlagen-Fenster schließt nicht mehr beim Markieren/Klick daneben/Esc
9.79: Q2 – Quartalsnoten-Seite ersetzt Halbjahresnoten in der Navigation, KA-Spalte auch leer; iPhone Q2 ohne Q1-Ersatznote, Q1-Chip farbig
9.80: Hilfe überarbeitet (Mac, iPad, iPhone) – aktueller Stand aller Kapitel
9.81: Notenbesprechung zweistufig (erst mündlich, dann Halbjahr); Halbjahresnote wird bei Bedarf still angelegt (Klausur in der Karte, Ø korrekt)
9.82: Notenpunkte – Zeichen ++/+ (12,5 P.) wird nicht mehr als ++ angezeigt
9.83: „Halbjahr im Überblick“ (auch ohne Selbsteinschätzung); Druck/Übersicht von KA/Klausur/Test in Seitensortierung
9.84: Sortieren nach Note immer möglich – offene am schwachen Ende; Ergebnis mit Sprachrichtigkeits-Abzug richtig erkannt
9.85: Q-Noten dezimal in Kästchen, Notenbesprechung in der Mac-Seitenleiste, Notenspiegel-Druck vereinheitlicht, kein „1. Quartal“ bei Klausuren
9.86: Notenspiegel-Fenster als Säulendiagramm; Beschriftung (Note/Punkte, darunter Anzahl) auch im Druck
9.87: Dreifachschalter Rohpunkte | Fehler | Direkt auch für Klassenarbeiten und Tests (Vorauswahl beim Anlegen); Tests mit Fehlereingabe; iPad/iPhone: Seite positionsfest
9.88: Datenschutzmodus – Teilnoten auch bei gesperrten Arbeiten und ohne Farbe unkenntlich, Tendenz-Rahmen ausgeblendet
9.89: Backups zusammenführen (Änderungsprotokoll mit Zeitstempeln); Sitzplan mittig, Mac 100 %, iPad eingepasst; Test-Gewichtung in der Sonstigen Mitarbeit als Fachvorgabe
9.90: Zusammenführen – Spalten mit gleichem Datum (Mitarbeit, Hausaufgaben, Material) und Halbjahresbereiche werden vereint, Gewichte neu verteilt
9.91: Speichern einer Bewertung im Unterrichts-Manager deutlich schneller (Klassenlisten-Abgleich mit Nachschlagetabellen)
9.92: Bewerten im Unterrichts-Manager auch auf dem iPad sofort (Noten-Manager zeichnet erst beim Wechsel neu, Namensabgleich gemerkt)
9.93: Zusammenführen – Änderungsprotokoll prüft selbst alle 2 s (Safari meldet Änderungen aus eingebetteten Fenstern nicht zuverlässig); Hinweis bei Backups ohne Zeitangaben
9.94: Fenster „Backup laden“ fürs iPhone angepasst; Tausenderpunkt bleibt
9.95: Entsperren einer zurückgegebenen Arbeit wirkt auf den aktuellen Stand (Feld wurde nach der ersten Eingabe wieder grau)
9.96: Klausur mit Sprachrichtigkeits-Abzug – Notenfeld behält beim Tippen den Cursor (kein Neuzeichnen der Seite)
9.97: Notenspiegel vergleichen (bis 3 bzw. 5 weitere Arbeiten/Tests, 2×2 bzw. 3×2, Anzahl/Prozent, Druck); Notenspiegel eines einzelnen Tests zeigt wieder die Verteilung
9.98: iPhone – Knopf „Notenspiegel“ in der Kartenansicht (alle Notenspiegel der Klasse, Vergleichen); Vergleich nach Datum geordnet
9.99: Organisation (Geld/Abhaken-Listen je Klasse, Fristen in der Glocke, Abhaken am Sitzplatz); Kartenleiste neu geordnet; ✕-Knopf rund
9.100: Notenspiegel-Vergleich mit Thema, „Alle markieren“, iPhone-Leiste angeglichen, Organisation kompakter.
9.101: Infofeld in der Kartenleiste nutzt die Breite, gleiche Abstände.
10.00: Schalter „2. Quartal“, Liste springt nicht mehr, neue Versionszählung (Update-Hinweis).
10.01: Gesperrte Tests im Quartalsvergleich ohne leeren Datumskasten.
10.02: iPhone-Leiste in drei Zeilen (Q1|Q2|Halbjahr, Würfel), Sortierung beste Note zuerst.
10.03: Anteile nach Zusammenführen repariert, Q1/Q2 in der Kompaktansicht, Seitenleiste lädt zuverlässig, iPhone-Knöpfe getauscht.
10.04: Testmittel Q1+Q2 bei eingeblendetem anderen Quartal.
10.05: iPhone-Notenspiegel neueste Arbeiten zuerst.
10.06: Namensspalte bleibt beim Scrollen stehen, Schalter für Testmittel Q1+Q2.
10.07: Spaltenköpfe Q1/Q2 einheitlich, Tabellenkopf der Kompaktansicht bleibt sichtbar.
10.08: Q1/Q2-Kennzeichnung auch in der normalen Ansicht.
10.09: A-/B-Tests: beide Rohpunkt-Eingaben werden übernommen; Abstand im Kopf „Testmittel Q1+Q2“.
10.10: A-/B-Test mit direkter Bewertung, Notenspiegel standardmäßig Anzahl, Tabellenhöhe Kompaktansicht, ✕ im Vergleich zentriert.
10.11: Mittelwert-Köpfe exakt ausgerichtet, Schalter %/x:y versetzt, Halbjahresnoten automatisch statt im Menü.
10.12: Kompaktansicht bis zum unteren Rand mit fester Mittelwert-Zeile; A/B-direkt-Test: Sortierschalter rechts, ohne Rohpunkt-Elemente.
10.13: Frühwarnliste „Auffällig“, fairer Würfel mit Einstellungen.
10.14: Würfel – lange drücken öffnet die Einstellungen erst beim Loslassen, kein Markieren mehr
10.15: Mac/iPad – weiße Hauptfläche passt genau ins Fenster, kein äußeres Scrollen mehr
10.16: Vollbild-Knopf (Mac/iPad), Gummiband-Effekt beim Scrollen der Tabellen
10.17: Vollbild als Symbol und am iPad (Ersatz-Vollbild), Gummiband am Mac, Abstand unten = Seitenabstand
10.18: Vollbild ohne Erklärtext/Gewichtung, schmalere Ränder; Reihenfolge Vollbild · Auffällig · Drucken; Gummiband Mac mit Rückfederung (auch Kompaktansicht)
10.19: Sitzplan-Fenster und Einstellungs-Spalte enden auf Höhe der Noten-Schnellansicht; Vollbild-Knopf ganz rechts
10.20: Navigium-Import (Latein): Ergebnisprotokoll-PDF → Rohpunkte-Test mit Bewertungszeichen
10.21: iPad-Vokabeltest (Latein): Testdatei laden, QR-Code ausgeben, Schülerseite vokabeltest.html, Abgaben per AirDrop einlesen und automatisch bewerten
10.22: Vokabeltest – 1 P je Wort/Genus/Bedeutung, keine halben Punkte, Tippfehler falsch, Platzhalter je Wortart
10.23: Vokabeltest – richtiges Genus zählt immer 1 Punkt
10.24: Vokabeltest aus der Vokabel-PDF (Formen werden gebildet, Schwerpunkte inkl. PPP)
10.25: Vokabeltest – alle Tempora, Passiv, Konjunktiv, PPA; Vorbelegung nach Lehrgang Pontes 2020
10.26: Vokabel-PDF – Zahlwörter, „Gen. Pl.“-Angaben und gebeugte Fragepronomen werden erkannt
10.27: Vokabeltest – eigene zweispaltige Wortlisten (PDF) lesen, auch ohne Längenzeichen
10.28: Sitzplan – Buchstaben tippen startet direkt „Schüler finden“
10.29: Sitzplan – Suchmarkierung innerhalb der Kachel (kein Springen des Plans)
10.30: Sitzplan – Suche ohne Flackern (Randbreite, kein scrollIntoView, Schutz in der Knopfzeile)
10.31: Fenster unten einheitlich 12 px (Noten & Unterricht), Knopfzeile Sitzplan ohne Scrollleisten-Flackern
10.32: Sitzplan-Knopfzeile friert bei Hin-und-Her ein, Diagnose-Hinweis, scrollbar-gutter
10.33: Klett Pontes Gesamtband – Vokabular einmal laden, Lektionen wählen; Mac-PDFs mit verlorenen Längenzeichen; Lektion 1–5 (Akk./3. Ps.); Vokabular im Backup
10.34: Wiederholungsvokabular L5–31 als eigene Rubrik; Wendungen nur mit Bedeutung; deus; Abkürzungen -oris/-ii/-us; „Auffällig“ links neben „Drucken“ auf Test-Detailseiten
10.35: Pontes-Rubrik mit zwei Reitern (Vokabular / Wiederholungsvokabular), Abbrechen, Navigium-Knopf umbenannt
10.36: Pontes Salvē! als Lektion 0 (Kopfzeile „Vokabular S“), Spaltenerkennung ohne Übungsteil, Lektion 0 nur Nominativ
10.37: Vokabeltest drucken (Schülerblätter mit Schreiblinien, kompakt 2 pro Blatt, Lösungsblatt), kein Autofokus in „Test erstellen“
10.38: „Test erstellen“: Pontes vor Navigium, kein vorausgewählter Knopf
10.39: iPad-Tests-Fenster: „Neuer Test …“ statt Testdatei/Vokabel-PDF
10.40: Volle Breite auf großen Bildschirmen, Sitzplan ab 1700 px/Beamer automatisch eingepasst
10.41: Seitenmenü per Griff vergrößern (mitwachsend), Rückgängig als Pfeil, Auffällig als Symbol
10.42: Schülerliste bearbeiten in der Schülerübersicht (Bearbeiten-Modus), Namen in Tabellen nur Text, Drucker-Symbol
10.43: Seitenrand links/rechts 12 px wie unten
10.44: Notenspiegel-Karten führen zur Arbeit/zum Test, Quartals-Auge als Symbol mit Q1/Q2
10.45: Hinweis-Pillen über den Notenkarten mittig
10.46: iPhone – Notenspiegel ohne ↗/Sprung zur Arbeit
10.47: Kompaktansicht und Notenspiegel als Symbol, Import entfällt
10.48: Schülerübersicht- und Papierkorb-Symbol, Vokabular ergänzen, Fächer-Fenster Knopfgröße
10.49: Bewertungsgrenzen als Karten (Automatisch/Manuell, ausreichend ab), Kopfleiste rund = Ansicht, eckig = Aktionen
10.50: Kopfleisten global einheitlich (rund = Ansicht, eckig = Aktionen), Symbole Fortschritt/Übersicht/Tendenzen, Test-Seite ohne Import und + Schüler:in
10.51: Leisten nach Seitengruppen, Schuljahr 2/2−/2,3, Notentabelle per Symbol, Fortschritt oben bündig
10.52: Auffällig neutral, orange mit Anzahl nur bei auffälligen Schüler:innen
10.53: Teilnoten immer sichtbar und als Tendenz, Schalter entfallen, rundes × bei Auffällig, kein Fokusrahmen beim Öffnen
10.54: Drucker-Symbol größer (26 px, feinere Linie), Fokusrahmen nur bei Tastaturbedienung
10.55: Mehr als ⋯-Symbol, Tendenz/1+ als Symbole in den Bewertungsgrenzen, Notenspiegel der Quartalsnoten behoben
10.56: Sitzplan-Knöpfe als Symbole, feinere Zahl bei Auffällig
10.57: iPad-Vokabeltest offline: QR-Code „iPads vorbereiten“ mit Flugmodus-Anleitung, Test läuft ohne Internet
10.58: Gruppen A/B aus dem Sitzplan im Vokabeltest-Fenster, Anleitung WLAN trennen statt Flugmodus
10.59: Sitzplan im Vokabeltest immer aus Schülersicht mit Reihenabständen, „Smartboard“ statt „Beamer“
10.60: Vokabeltest – Link für Jamf kopieren, Offline-Vorbereitung nur noch aufklappbar
10.61: Vokabeltest-Fenster mit Reitern (Ausgeben, Vokabeln & Lösungen, Abgaben), Smartboard-Ansicht; Symbolleisten im Querformat in einer Zeile
10.62: Vokabeltest – Deutsch 1 Buchstabe falsch = ½ Punkt Abzug, Latein streng; Auffällig-Zahl wie an der Glocke
10.63: Vokabeltest – Tische wie im Sitzplan-Manager, Reihenabstand = Tischhöhe; QR-Code einzeln groß zeigen; Klett-Fenster neu angeordnet; Auffällig-Zahl kleiner und rund
10.64: Klassenarbeit – zweispaltige Ergebnistabelle: Kopf und Spalten wieder bündig
10.65: Fächervergleich – „Fächer im Überblick“ im Profil der Schülerübersicht; „Fächer vergleichen“ (Quartal, Halbjahr, Klassenarbeit) für die ganze Klasse
10.66: Klassenarbeit – „＋ Aufgabe“ quadratisch im Tabellenkopf; Tendenzen-Schalter nur bei direkt benoteten Aufgaben; doppelter Abstand zwischen runden und eckigen Knöpfen
10.67: Sitzplan – Symbol Gruppen (2 × 2 Karten), Symbole für Vorlage speichern und Zurücksetzen im Menü; 30 px zwischen runden und eckigen Knöpfen
10.68: Einheitliche Bedienelemente (Ecken, Ränder, Löschen, Schalter als Knopf, Segmente, Auswahllisten); Vokabeltest-Smartboard-Ansichten im Vollbild
10.69: Vokabeltest – Smartboard-Vollbild mit Abstand oben, passt ganz auf den Bildschirm
10.70: Kopfleiste – Rahmen um „Backup“ einheitlich, keine doppelte Trennlinie
10.71: Vokabeltest – Kasten „So wird bewertet“ (Sitzplan, Smartboard, Schülerseite), Gruppen-Pille im Vollbild, zusammengeschriebene Verbformen erkannt
10.72: Grammatik-Tests – Reiter „Grammatik“ (Themen je Lektion aus eigener Datei), Tabellen, Bestimmen, Bilden, Umwandeln, Konjugieren; iPad-Ausgabe und Auswertung
10.73: Vokabular – Lektion 0 heißt jetzt S (Salvē!)
10.74: Grammatik-Tests: Erkennen statt Aufsagen (Herkunft, Bestimmen, Tempus zuordnen); neu Adverbien, Abl. abs., Gerundium, Gerundivum
10.75: Abgaben per QR-Code scannen (Schüler-iPad zeigt Code, Lehrer-iPad scannt) – ohne AirDrop
10.76: iPhone-Bewerten springt automatisch zum nächsten Schüler ohne Bewertung, voller Name; Datenschutz-Auge aktiv orange
10.77: Knopf „Aktuelle Klasse“ (Uhr) links neben der Hilfe am Mac/iPad
10.78: „Alle Namen vom Plan nehmen …“ im Menü „Mehr“ (Tische bleiben, rückgängig möglich)
10.79: Doppelschalter Jetzt/Zuletzt rechts neben der Hilfe; Sitzplan-Auge orange bei ausgeblendeten Bewertungen; Griff des Seitenmenüs im Spalt; Infotexte für Raum und Version
10.80: „Zuletzt“ überspringt die laufende Klasse (auch bei Doppelstunden)
10.81: Stundenplan als Wochenraster mit Blöcken – Doppelstunden als ein Block, Bearbeiten per kleinem Fenster
10.82: Pause nach der Stunde zählt zur Stunde (Jetzt/Zuletzt/Automatik); voller Name im Bewertungsfenster am Mac; Infotext der Bewertungszeichen
10.83: Klassenkürzel-Pillen an Jetzt/Zuletzt-Uhr; Menü „Mehr“ beim Sitzplan nur mit Symbolen
10.84: Neuigkeiten in der Hilfe wieder mit Version und Ort; Uhr zeigt nach der letzten Stunde weiter diese Stunde, Zuletzt die davor
10.85: iPhone „Aktuell“ im Stundenplan-Design – hochkant Tages-Zeitleiste, quer ganze Woche; Farben je Klasse überall gleich
10.86: Jetzt/Zuletzt-Schalter – sauberer Hover, Trennstrich und Pille korrigiert
10.87: iPhone quer – Noten als Liste + Details; Vollbild-Knopf blau, wenn aktiv; „Aktuell“ am iPhone repariert
10.88: Latein-Datenbank exportieren/importieren (.cmlatein) – zusammenführen oder ersetzen, ohne Schülerdaten
10.89: Datenbank-Fenster (Export/Import) kompakter mit Karten, Symbolen und Anzahl
10.90: Hilfe – Reiter und Überschrift „Neu“ orange wie die Versions-Marken
10.91: iPhone quer – Noten: links Namen, rechts alle Schüler untereinander, Markierung läuft mit; Q1/Q2/Halbjahr oben rechts
10.92: Noten quer kompakt wie Vorschau, Kopfleiste ausgeblendet; Uhr-Hover bis zum Rand; „Groß zeigen“ entfällt (QR antippen)
10.93: Hilfe – „Neu“ nur orange, solange neue Einträge noch nicht angesehen wurden
10.94: iPad-Test – „Beide QR-Codes groß zeigen“
10.95: Aufräumen – gemeinsamer DOM-Beobachter statt 6 eigener, Zeitgeber pausieren im Hintergrund, 126 ungenutzte Stilregeln entfernt
10.96: iPhone quer – Stundenplan mit Überschrift; Noten: Tipp auf Namen springt genau zur Person, Q1/Q2/Halbjahr behalten die gewählte Person
10.97: iPhone Noten quer – Halbjahr zeigt Q1 und Q2 getrennt durch gestrichelte Linie, ohne Prozentangaben
10.98: iPhone Noten quer – Halbjahr trennt Q1 und Q2 mit einem kleinen grauen Punkt statt Linie
10.99: Notenkarten – Punkt statt gestrichelter Linie zwischen Q1 und Q2
11.00: Sitzplan – Ausblenden-Knopf als quadratischer Farbfeld-Knopf (grün mit rotem Rahmen, ausgeblendet weiß mit orangem Rand); alte Pillen- und Orange-Regeln dafür entfernt
11.01: Sitzplan – Vorlage speichern, Zurücksetzen und Namen entfernen direkt in der Leiste, „Mehr“ nur bei Platzmangel; alte Menü-Regeln entfernt
11.02: iPad-Test „Ausgeben“ – gleichmäßige Abstände zwischen QR-Codes, „Beide QR-Codes groß zeigen“ und Jamf-Kasten
11.03: iPad-Tests – Anleitung, interaktive Übungen (uebungen.html, eigene Übungssätze), Alle löschen; Sitzplan-Leiste ohne Trennstriche, Drucken neben Vorlage speichern
11.04: Abgaben scannen – „Wer fehlt noch?“ lässt im Sitzplan abwesende Schüler:innen aus
11.05: Sitzplan – Ausblenden-Knopf ohne hellen Schein, nur oranger Rahmen
11.06: Text-Trainer für Lektionstexte (texttrainer.html ohne Inhalt; Text per privater .cmtext-Datei und Link)
11.07: Leistung – alte Flacker-Diagnose (60×/s) abgeschaltet, Farbgestaltung färbt neue Stile nur noch an statt alles neu
11.08: Leistung (Weg B) – Farbgestaltung mit eigenen kleinen Umfärbe-Blättern, entlastete Beobachter (Fachbegriffe, Hilfe-Knopf, Schraffur, Werkzeugzeilen)
11.09: Text-Trainer – Passiv-Jäger mit begrenzten Versuchen statt „Fehlende zeigen“; 11.08 (Weg B) wird Standard
11.10: Text-Trainer – „Für meine Unterlagen sichern“ (Druckansicht als PDF für GoodNotes/Dateien)
11.11: Latein – Pontes-Fenster neu: Übersicht mit „Meine iPad-Tests“ und Lektionswahl, danach fünf Bereiche je Lektion
11.12: Lerneinheit Erdkunde „Städte im Wandel – Braunschweig“ (stadtentwicklung.html, eigene Karten und Texte)
11.13: Städte im Wandel – optionale Schulbuch-Karten per privater Datei (.cmeinheit) mit fünf neuen Stationen.
11.14: iPad-Dateiauswahl: .cmeinheit- und .cmtext-Dateien sind nicht mehr ausgegraut.
11.15: iPhone: „Stundenplan“ statt „Aktuell“, Tage wechseln per ‹ › oder Wischen; Städte im Wandel mit Einstieg, „Die vier Phasen“ und Rückblick; Schüler-Seiten ohne Töne.
11.16: Lerneinheiten: Start-QR mit Klassenliste, Abgabe-QR mit Namen oben rechts, Scannen und Übersicht mit Auswertung.
11.17: Städte im Wandel: Stadtmodelle, Entwicklungskette, Lösungsvorschlag 2A, Profi-Runde (Klasse 8); iPhone: Noten als Fenster mit abgerundetem Rand.
11.18: Neue Lerneinheit „Welthandel“ (Erdkunde 9) mit Abgabe-QR.
11.19: Städte im Wandel mit Schulbuch-Datei: eine gemeinsame Stationenliste, Buchmaterial statt eigener Karten.
11.20: Text-Trainer mit Formen-Jäger je Lektion (L17: relativer Satzanschluss).
11.21: Text-Trainer: mehrere Dateien oder Zip laden, automatische Zuordnung zur Lektion.
11.22: Einheiten im Sitzplan-Kopf (Umschalter Sitzplan | Einheiten), Jahrgangs-Bibliothek, Paket-Export/-Import (.cmpaket), Mac-Vorschau „Ansehen“ mit Lösungen, Text-Trainer heißt jetzt Übersetzungs-Trainer.
11.23: Drei Bereiche Sitzplan · Unterricht · Noten; Unterricht zeigt die aktuelle Lerngruppe mit Stand; Üben (QR) für Vokabeln, Wiederholung, Grammatik (ueben.html), Test optional; Lerneinheiten-Ergebnisse und Stand im Backup.
11.24: Dauerhafter Speicher (navigator.storage.persist); Wiederherstellen führt Vokabular und Grammatik-Themen zusammen statt zu ersetzen.
11.25: iPhone startet immer mit dem Stundenplan; Datenschutzmodus im Querformat (Namensliste und Übersicht); Hinweis unten; Wiederholung: alte Vokabeln aus dem Lektionstext.
11.26: Unterricht mit festem Seitenmenü (Schieber), Schalter „Aktuelle Lektion“, Punkte je Baustein, Suche nach Lektion/Thema; iPhone-Auswahlblatt.
11.27: Unterricht: Schieber wie im Sitzplan; Knopf „Klassenansicht“ entfernt.
11.28: Sitzplan-Leiste mit runden Ansichtsknöpfen (Pillen wie im Noten-Manager); Buchstaben-Chips V·G·Ü·W unter dem Lektionstitel statt Punkten im Seitenmenü.
11.29: Inhaltsverzeichnis per Paket (privat): Lektionsnamen, Lektionstext, Sachinfo, Kompetenzen unter dem Titel; Suche über diese Themen; Übersetzungs-Trainer-Texte ersetzen auch bei geändertem Titel.
11.30: Lerneinheiten bewerten: Punkte, Textbewertung, Bewertungszeichen, Notengrenzen/Gewichtung, Übernahme als Test „Digitale Lerneinheit: …“.
11.31: Lerneinheiten: „Weiter“ zur nächsten Station, Druckseite auch in Vorschau/Web-App, Übernahme mit 0 % Gewicht.
11.32: iPad-Test-Abgaben nachschlagen (auch per „i“ im Noten-Manager); Lerneinheiten: alle Antworten per QR (mehrteilig), Ansicht „Antworten“ mit Einzelbewertung und Druck.
11.33: Welthandel neu (nur AFB I): zehn Stationen mit Wischen, Ziehen und Antippen, ca. 18 Minuten, Abgabe in einem QR-Code; Punktzahl im Kasten „Wirtschaftsbündnisse“ korrigiert; Knopf „Tests-Übersicht“ wieder kompakt.
11.34: Lerneinheit: Präsentationsmodus fürs Smartboard (ohne Namen); höchstens zwei Versuche, Punkte nur beim ersten; „Für meine Unterlagen sichern“ als PDF-Datei (Teilen → GoodNotes) statt Druckdialog.
11.35: Welthandel: Station Textarbeit (Interview M3: Chancen/Risiken markieren, Belege finden); PDF-Unterlagen mit dem genutzten Material, ohne zerrissene Tabellen und Bilder; „Städte im Wandel“ und Text-Trainer ebenfalls als PDF-Datei.
11.36: Klassenarbeit mit einer Aufgabe: Spalte „Rohpunkte“ statt „Aufgabe 1“, ohne „100 %“; Knopf „Klassenarbeiten-Übersicht“ wieder kompakt; Welthandel: Stationstitel nennen den Inhalt.
11.37: Neue Lerneinheit „Welche Rolle spielt die Logistik?“ (Grundlagen, AFB I); Kennzeichnung „Grundlagen“ und Hinweis „Vertiefen (GoodNotes)“ in der Unterricht-Ansicht.
11.38: Lernpakete zu Latein L16 (Sachinfo, Formen, Relativpronomen, Ponticulus) mit Memory, Drehrädern, Baukasten, Pfeil zum Bezugswort, Tarnwörtern und Pantomime; Erdkunde-Einheiten heißen wie im Buch.
11.39: Noten-Seiten anheften: Leiste unter der Navigation mit bis zu 6 Pins und den zuletzt bearbeiteten Seiten.
11.40: Stadtentwicklung (Braunschweig) nach den AFB-I-Vorgaben neu; „Test erstellen“ mit Reitern Ich korrigiere / Digital; L16-Sachinfo mit Lesetext und Text-Knopf.
11.41: Anheften neu: Nadel auf jeder Noten-Seite neben dem Papierkorb (orange = angeheftet) und in der Kopfleiste neben „?“ mit kleinem Menü; alte Leiste entfernt.
11.42: Vorschau mit Knopf „Lösungen“; „Material per AirDrop“ für Lerneinheiten; Anheften-Nadel am iPhone und im Safari-Stil der anderen Knöpfe; Hinweis, wenn „Aktuell“ nur in einer anderen Lerngruppe möglich ist.
11.43: Unterricht nur mit Inhalten der gewählten Lerngruppe; Nadel neben „Aktuelle Einheit“; Materialsymbole in den Stationen; am iPhone wieder ohne Nadel.
11.44: Schulbuchmaterial optional im Backup; „Für Kollegen …“ erzeugt eine eigenständige HTML-Datei einer Lerneinheit.
11.45: Abgabe-QR in Üben, Übungen und Übersetzungs-Trainer (mit Scannen und Übersicht); L16-Lernpakete wie im Buch geordnet.
11.46: „Für Kollegen …“ und „Material per AirDrop“ speichern am Mac eine echte Datei (statt Teilen-Menü mit Dateipfad).
11.47: Lektionsseite in der Reihenfolge des Buchs mit einheitlichen Knöpfen und „Für Kollegen …“ überall; Lösungen in der Seite und Lösungsblatt in jeder Vorschau.
11.48: Rubrik „Digitale Lerneinheit(en)“ mit Gewichtung 70:15:15 bzw. 80:20, Lesezeichen-Knopf „Aktuelle Lektion“, „Zurück: …“ in den Lerneinheiten, iPhone randlos, Stecknadel wie „?“, Logistik nach Lehrerband (Computer-Kosten, Luftfracht, Mindmap-Station).
11.49: Neue Lerneinheit „Welche Rolle spielt die Digitalisierung?“ (Erdkunde 9, AFB I, 11 Stationen), Unterrichtsreihe Erdkunde 9 wie im Inhaltsverzeichnis, Fehlerlisten der Logistik-Einheit aktualisiert.
11.50: Lesezeichen ohne Beschriftung, Stecknadel-Menü „Noten · Fach“, Grammatik „Ansehen“ zeigt die Aufgaben, Digitalisierung auf 10 Stationen / 20 Minuten (Klima und Sparen zusammengelegt).
11.51: Farbige Material-Etiketten (Symbol + M-Nummer) in allen Lerneinheiten, iPad-mit-Stift-Symbol für „Unterricht“ auf dem iPhone.
11.52: Neue Lerneinheit „Die Gliederung der Tropen“ (Erdkunde 7, AFB I, 10 Stationen), Etikett auch für „Info 2“, neuer Baustein „Reihenfolge antippen“.
11.53: Abschnitt 7 „Alternative Lateinarbeit“ ab Lektion 15 (private Datei, Vorschau mit Erwartungshorizont, Druck), Knopf „Alle Lektionen von Pontes einblenden“.
11.54: Alternative Lateinarbeit in die Noten (A · B · C, eigener Notenschlüssel), Vorschau-Fehler behoben, Lerneinheiten Global Player, Globale Verflechtungen, Smartphone, Fast Fashion, „Material ansehen“ in allen Einheiten, Info-2-Anzeige in Tropen korrigiert.
11.55: Neue Lerneinheit „Was heißt Globalisierung?“ (Erdkunde 9, AFB I, 10 Stationen).
11.56: Neue Lerneinheit „Tageszeitenklima in den Tropen“ (Erdkunde 7, AFB I, 10 Stationen); Tabellen und Textkästen der Schulbuch-Dateien als Text statt Bild.
11.57: Unterrichtsreihen als Datei (.cmreihe): laden, bearbeiten (verschieben, umbenennen, ausblenden, löschen, eigene Einträge), exportieren, entfernen. Alle Lerneinheiten laufen in einem allgemeinen Player (einheit.html); Inhalte und Schulbuchmaterial nur noch in privaten Dateien.
11.58: Latein: Pontes-Sequenzen als Reihen (.cmreihe) mit Inhaltsverzeichnis, Grammatik, Texten, Lernpaketen und Lateinarbeit; Lernpakete je Abschnitt bearbeiten; Lernpakete auch aus Dateien (ohne App-Update).
11.59: Reihe exportieren nimmt die Änderungen an den Lernpaketen der Lektionen mit; ausgeblendete Einträge aus einer exportierten Reihe lassen sich wieder einblenden.
11.60: „Datei laden …“ statt „Reihe laden“ und „Paket laden …“; Backup-Fenster zeigt Reihen, die nicht mitgesichert werden; Einheiten-Seite ohne „Grundlagen“, L und V.
11.61: Vorschau einer Lerneinheit: Pfeiltasten ← / → blättern durch die Stationen; „Als Schüler starten“ heißt „Von vorn beginnen“; iPhone: „Was ist neu?“ öffnet die Hilfe-Seite „Neu“ wieder (Stundenplan-Seite verdeckte sie).
11.62: iPhone: Sichtschutz für „Noten“ – milchige Abdeckung beim Aufrufen des Bereichs, ein Tipp gibt frei; einstellbar zusätzlich beim Start der App und nach 2 Minuten im Hintergrund.
11.63: „Inhalte exportieren …“ mit Abschnitt „Unterrichtsreihen“: alle (oder ausgewählte) Reihen mit Änderungen als Zip; „Datei laden …“ meldet geladene Reihen aus einer Zip.
11.64: Aufgabensammlung je Lerneinheit (AFB II gelb, AFB III rötlich) nur für die Lehrkraft: Aufgaben aus dem Schulbuch oder eigene, Material-Pillen, Lösungen (Lehrerband/Vorschlag), Auswahl speichern, am Beamer zeigen.
11.65: Aufgabensammlung und Beamer: Tipp auf eine Material-Pille zeigt das Material der Einheit (Bild, Karte, Diagramm, Text); ← → zwischen den Materialien einer Aufgabe.
11.66: Alternative Lateinarbeit im Aufbau einer Schul-Lateinarbeit (Text mit Übersetzung nebeneinander, Aufgaben zu Wortschatz · Übersetzung/Grammatik · Inhalt, Tabelle, Bewertungsraster, Notenschlüssel 15–0).
11.67: Lerneinheiten: Karten-Überblender – zwei Karten übereinander, ein Schieberegler blendet die zweite ein und aus.
11.68: Zufallsgruppen leistungsbezogen (leistungsgemischt/leistungsgleich nach Notenspalte); App fragt nach Fach/Jahrgang bei Einheiten ohne Zuordnung; Export-Fenster: Latein nicht mehr unter Erdkunde, sortiert.
11.69: Neues Fenster „Inhalte ordnen“: Fach/Jahrgang zuordnen, Einheiten zwischen Reihen ziehen oder per Menü verschieben, eigene Reihen anlegen, Einheiten entfernen.
11.70: „Inhalte organisieren“ ersetzt „Inhalte ordnen“ und „Inhalte exportieren“: Reihen untereinander, Kästchen zum Export, Leiste unten; Latein-Reihen mit L (L15–L19).
11.71: Latein-Reihen: „Jahrgang ändern“ (z. B. Transitio in Jahrgang 10); doppelte Übersetzungstexte werden bereinigt, Lektionstext-Karte mit Texttitel.
11.72: „Alles auswählen“ und „Alle in Jahrgang …“ in Inhalte organisieren; Backup-Fenster: „Unterrichtsmaterial sichern …“ (nur Material, ohne Schülerdaten); Latein-Jahrgang reist mit den Reihen-Dateien.
11.73: Übersetzungs-Trainer: Übersetzung nach dem Vergleichen gesperrt, eigenes Verbesserungsfeld, Übersetzungen im Abgabe-QR (mehrere Codes), Hinweise ohne eigene Übersetzung/zurückgesetzt; Sitzplan-Druck ohne Knopfleiste und ohne abgeschnittene Spalte.
11.74: iPad: .cmeinheit-Dateien (Lerneinheit, Lateinarbeit, eigene Pakete) in der Dateiauswahl nicht mehr ausgegraut.
11.75: Sortierung nach Note: bei gleicher Note entscheiden die Rohpunkte; Notenspiegel einer Klassenarbeit schaltet den Datenschutzmodus automatisch ein und beim Schließen wieder aus.
11.76: Übersetzungs-Trainer: „Prädikat/Subjekt des Hauptsatzes“ bei Gliedsätzen, Hinweis statt Fehler beim Antippen im Gliedsatz; Sitzplan: Bewertungen-Knopf hellorange, wenn ausgeblendet.
11.77: Übersetzungs-Trainer: Schritt „Vokabular bekannt?“ (Wiederholungsvokabeln bis alle sitzen, falsche je 10 s mit Lösung), neue Reihenfolge, vorheriger Satz per Wischen nach unten.
11.78: Übersetzungs-Trainer: Zwischenstand sichern/laden; Bewertung ++ bis ––– (6 Stufen); Zufallsgruppen „Groß zeigen“ Variante A; iPhone-Stundenplan ab 1. Stunde mit freien Feldern; Stift springt zu den Lernpaketen.
11.79: Test erstellen über das + in der Testübersicht: Reiter „Digital“ (Navigium-Import, Pontes, Lerneinheiten) sichtbar.
11.80: Lerneinheiten mit freier Antwort (schreiben, vergleichen, selbst einschätzen; Antworten per QR, auch mehrere Codes); „Teste dich“-Einheiten der Pontes-Sequenzen (private Reihen-Dateien); Knöpfe auf Karten ohne Orange; Bearbeiten-Leiste mit „Fertig“; Smartboard statt Beamer.
11.81: Aufräumen – ungenutzte Funktionen entfernt (14), gemeinsames QR-Packen (classroomQrPack in qr-code.js) für Abgabe/Lerneinheiten/Übersetzungs-Trainer, gemeinsame Vokabelprüfung (cmVocabOk in abgabe.js) für Üben und Übersetzungs-Trainer.
11.82: PDF-Dateiname beim Sitzplan-Druck „Sitzplan - 8d (Raum 106)“; Vokabelprüfung ignoriert Klammern (mit und ohne Klammerinhalt richtig); vorheriger Satz im Übersetzungs-Trainer folgt beim Wischen dem Finger.
11.83: Paket-Dateien können die Vokabel-/Wiederholungsliste einer Lektion ersetzen (lessons[k].replace).
11.84: Seitenleiste nur „Inhalte organisieren …“ + Lade-Symbol; im Fenster „Datei laden …“ und ⋯-Menü je Reihe (umbenennen, exportieren, Jahrgang, entfernen); Linien-Symbole statt Schriftzeichen.
11.85: Urteilswerkstatt – neue Lerneinheit-Bausteine choose (Fallwahl), gut (Bauchurteil/Vorher-nachher), scale (Werte-Waage), plan (Urteils-Bauplan mit Live-Check); freie Texte gehen mit der Abgabe
11.86: Lerneinheiten – Antworten bei Antipp-Fragen (auch im Abschluss-Check) je Schüler gemischt; o.keepOrder schaltet das ab
11.87: Blocksatz mit Silbentrennung für Fließtexte in Lerneinheiten (Info, Material, Lösungen) und Hilfe; unter 400 px linksbündig
11.88: Backup-Fenster – „Rückgängig machen“ als Zeile in der Liste (unter „Daten prüfen“) statt langem Knopf
11.89: Vokabeltest – Reiter „Lernvokabular“/„Wiederholungsvokabular“; Wiederholungsvokabular mit Gruppen (eigene Abschnitte, Kollegiumsliste vorausgewählt)
11.90: Arbeitsstand wiederherstellen (Abgabe mit vollständigem Stand, Wiederherstellen-QR, Empfang per #rs-Link); Übersetzungs-Trainer Prädikat rot/Subjekt blau/Objekt grün; Bearbeiten-Ansicht ohne Stift, Zeilen bündig
11.91: Übersetzungs-Trainer: Schritte Objekt, AcI, satzwertige Konstruktionen (AcI/PC/Abl. abs. eingerahmt), Subjekte mit Attributen, Eingabefeld über der iPad-Tastatur; Lernordner (Schüler-Web-App); kürzere Abgabe-QR; Lerneinheiten-Liste neu; Datei-laden-Symbol; Spaltenköpfe umbrechen
11.92: Übersetzungs-Trainer: Rubrik Stilmittel (erkennen, markieren, Wirkung), Vokabelabfrage nur mit Wörtern aus dem Text, Eingabefeld bleibt nach Enter aktiv; Vorschau-Kopfleiste iPhone; Knopf „Digitale Lerneinheiten-Übersicht“ mittig
11.93: Übersetzungs-Trainer: Tastatur auf dem iPad zuverlässig erkannt, kein Sprung beim Tippen; Home-Bildschirm-Symbol für Schülerseiten; Übersichts-Knopf mittig
11.94: Fach-Ordner mit Symbolen in den Heftfarben (13 Fächer), Lernordner-QR je Fach, Schülerseiten heißen wie das Fach; Übersichts-Knopf im Test-Kopf mittig (Querformat)
11.95: Mündliche Mitarbeit: „＋ Datum“ statt „＋ Termin“, Knopf quadratisch
11.96: Sitzplan × Noten (Anzahl/Lerneinheit/Trend am Platz, Fair losen per Waage, Klassenarbeit A/B, Lernpartner), Leisten mittig, Legende (ⓘ), klarere Namen; Schüler-App: Fach-Knopf oben links
11.97: Übersetzungs-Trainer: „Nebensatz“ statt „Gliedsatz“, Erfolgsmeldungen blenden kurz ein und wieder aus
11.98: Übersetzungs-Trainer: neuer Schritt „Im Nebensatz“ – Prädikat, Subjekt und Objekt je Nebensatz (neue Textdateien)
11.99: schnellerer Start (Namensvergleich, unveränderte Speicherwerte, Sitzplan-Leisten); Lerneinheiten auf dem Home-Bildschirm mit Fach-Name und -Symbol (Fach im Start-Link)
12.00: Etikett „neu“ für frisch importierte Reihen, Stunden und Lerneinheiten (grün, verschwindet nach dem Öffnen oder nach 14 Tagen)
12.01: Lerneinheiten mit mitwachsendem Glossar (Begriffe antippen, Begriffe-Quiz), Klimadiagramm-Baukasten und bewerteter Lernkontrolle (Notenvorschlag im Abgabe-QR)
12.02: Lernordner mit „Datei öffnen“ (Lerneinheit ohne QR-Code hinzufügen); Name und Klasse gelten für alle Lerneinheiten auf dem iPad
12.03: Lernpaket – Namensauswahl nach dem Start-QR repariert, Name und Klasse vom iPad übernommen
12.04: Lernordner – Liste am Griff sortieren (Eigene Reihenfolge / Zuletzt benutzt); „L16“ statt „Lektion 16“; Lernpaket-Karten mit „mit Buchübungen ✓“
12.05: iPhone – Klasse kurz mit Fach-Plakette; Wiederherstellen-Hinweis mit richtigen Knöpfen; Klimadiagramm-Baukasten mit sichtbarer Datentabelle
12.06: iPhone – Notenspiegel wechselt mit der Klasse oben
12.07: Sitzplan – Schalter Anzahl/Lerneinheit/Trend mit Symbolen, „…“-Menüs nur Symbole (Name beim Halten), oberes Menü nicht mehr verdeckt
12.08: Sitzplan-Knöpfe einheitlich 40 px, „Ältere löschen“; Lerneinheiten mit Stationen nacheinander (meta.lock = seq)
12.09: Lernordner mit Ordnern (nach Reihe, eigene, Erledigt); Einheiten umbenennen in „Inhalte organisieren“; Sitzplan-Leiste neu geordnet, Bewertungen rund
12.10: Sitzplan-Leiste: „…“ vor dem i-Knopf
12.11: Lernordner „Link einfügen“; kleinere Grammatik-QR-Codes, schärferer Scanner; Legende ohne „(im Menü „Mehr“)“
12.12: Safari-Hinweis mit „Link kopieren“; Latein-Aufgaben im Lernordner automatisch in Lektions-Ordner
12.13: Gruppen bilden – Geschlecht zufällig/gemischt/getrennt, Nachnamen-Schalter, „Letztes Testergebnis“, Einstellungen in zwei Zeilen
12.14: Unterricht – kompakte Zeilen, Sequenzen einklappbar, Sachinfo vor Lektionstext, Wiederholungs-/Lernvokabular
12.15: Unterricht – Knöpfe bündig, „Buchübungen L16“ in der Kopfzeile
12.16: Unterricht – einzelne Knöpfe wie „Öffnen“ rechtsbündig
12.17: Lernordner – kompakte Zeilen, Latein mit Abschnitts-Nummern
12.18: Aufgaben-Empfehlung in der Aufgabensammlung; Wischkarten-Text korrigiert
12.19: Sitzplan am iPad (Legende, Hinweistext), breitere Stationskacheln, L16-Sachtext ergänzt
12.20: iPhone quer – Unterricht in voller Breite; Griff der Notenspalte; Design-Datei aufgeräumt
12.21: Wiederholungseinheiten mit kleinem Link „Alle Materialien zum Nachschlagen“ statt der Materialkarte
12.22: Neun neue Bausteine für Lerneinheiten: Text markieren, Quellenvergleich, Karte beschriften, Bild untersuchen, Diagramm lesen, Rechnen, Wirkungsgefüge, Zeitstrahl, Vergleichstabelle
12.23: Übersetzungen automatisch korrigieren (Prüfstellen, Fehler, Notenvorschlag); Hilfe 3 und „Lösung zeigen“ im Übersetzungs-Trainer entfernt
12.24: Übersetzungs-Trainer mit Stationen nacheinander und „Ablativ-Detektiv“; Abgabe als Datei (IServ) mit Korrektur je Schüler; Elternbrief mit Daten und E-Mail; Stundenplan-Farben je Fach und neuer Raum; Sitzplan-Ausblenden am iPad repariert
12.25: Lerneinheiten und Reihen als HTML-Datei laden (Einheiten, Lernordner); „＋ Datum“ bei Hausaufgaben und Material
12.26: Vokabeltest-Ergebnisse per QR freigeben; neue Übersicht im Übersetzungs-Trainer; Lerneinheiten mit Abgabe als Datei und festem Namen; Raum aus dem Stundenplan anlegen; Ausblenden der Bewertungen bei Schraffur aus repariert
12.27: Übersetzungs-Trainer – Ablative im Satz markieren und ihre Funktion bestimmen (statt eigener Station)
12.28: Kombitest (Vokabeln + Grammatik), iPad bewertet Grammatik selbst, „Mein Ergebnis ansehen“, iPad-Auswertung auf der Testseite, Oberstufenkurse (z. B. EK1e28) im richtigen Jahrgang
12.29: Übersetzungs-Trainer – Musterübersetzung, Verbesserung und Selbsteinschätzung erst nach der Abgabe, dann Satz für Satz vergleichen
12.30: iPad-Tests nach der Abgabe gesperrt (veränderte Nachabgaben werden nicht übernommen), Pluralwörter mit „Nom. Pl.“
12.31: Inhalte direkt in der Seitenleiste ordnen (Häkchen, ⋯-Menü, Ziehen, Neue Reihe), Lernpaket-Bausteine Markieren/Tabelle/Satzgefüge, Lehrer-HTML mit Lernpaketen wird erkannt, Kurzversion 1.23 im Kopf
12.32: Backup als HTML (Ansicht im Browser, Noten, Lerneinheiten herausspeichern, Passwort), Einheiten/Reihen als HTML exportieren (Exportieren und Für Kollegen vereint), Obertitel umbenennen und Reihen umhängen, Häkchen entfernt
12.33: Drucken-Menü im Vokabeltest wird nicht mehr abgeschnitten
12.34: Rückfragen und Eingaben als App-Dialoge, Hauptaktion einheitlich dunkelblau
12.35: Messung bei langsamem Speichern aus dem Sitzplan (Fehlerprotokoll)
12.36: Endlosschleife bei Abwesenheit und digitaler Lerneinheit am selben Tag behoben (Trägheit, Flackern)
12.37: Abwesenheit setzt bei Tests mit Punkten kein x mehr (Flackern endgültig behoben)
12.38: Lernkontrollen-Knopf (Latein), einheitliche Mehr-Knöpfe und Menüs mit Symbolen, Strich-Symbole statt Zeichen, wachsende Wirkungsgefüge
12.39: Lernkontrolle-Menü mit Wiederholungsvokabular und Grammatiktest
12.40: iPad-Tests öffnen direkt den neuesten, Umschalter am Titel für ältere Tests, Datum als Kalenderblatt
12.41: Lernkontrollen-Symbol aus der Kopfleiste entfernt, Menü-Knöpfe schließen beim 2. Klick
12.42: Einblendungen statt OK-Fenster, drei Etikett-Typen, Seitenleiste abgestuft, Grammatiktests nur Themenformen, Wiederholungsvokabular zuerst
12.43: Wiederholungs- und Grammatiktest direkt zur Lektion, Themen-Reiter, feste Knopf-Spalten, Sitzplan-Leiste mittig, Seitenmenü ohne Zoom
12.44: Test erstellen ohne Reiter, Navigium als Link
12.45: Pontes-Bibliothek im Lernkontrolle-Menü
12.46: Rohpunkte als Standard bei Klassenarbeiten, Dreifachschalter auf der Seite des Seitenmenüs
12.47: Nadel aus dem Sitzplan öffnet Noten, Umschalter gleich groß
12.48: Notengrenzen-Skala nicht mehr treppenartig nach Öffnen im Hintergrund
12.49: AirDrop-Knopf rechts neben Start
12.50: „+ Test“ quadratisch, lose Einheiten nach Titel sortiert, Dreifachschalter ohne Überlappen, Start-Hinweis
12.51: „+ Test“ und „+ Datum“ gleich groß
12.52: Testnamen in der Tests-Übersicht auf 10 Zeichen gekürzt
12.53: Geschwindigkeit – Bewerten im Sitzplan ohne doppelten Neuaufbau, Quartalsnoten liest jede Notenseite nur einmal, Klassenarbeitsseite ohne zweiten Aufbau, „Auffällig“ zählt nicht mehr bei jedem Seitenwechsel neu.
12.54: Geschwindigkeit – Änderungsprotokoll vergleicht nur geänderte Teile, Klassenarbeitsseite misst die Tabelle einmal, Symbolknöpfe in einer Suche.
12.55: Akku – Seitenleiste, iPhone-Datum und Backup-Abgleich ohne Dauerschleifen; eingebettete Fenster melden Speicherungen direkt, Sicherheitsvergleich alle 30 s.
12.56: Lerneinheiten-Fenster mit Seitenleiste (Klassen · Fächer · Datum), Symbol „Lerneinheiten (iPad)“ neben dem Lesezeichen, Latein-Lektüre-Reihen nach Jahrgang, Suche auch in anderen Jahrgängen, „Aktuell“ für Latein-Einheiten.
12.57: Hilfe mit drei Bereichen (Sitzplan-, Unterrichts-, Noten-Manager), Latein-Lektüre-Reihen unter „Inhalte organisieren“ mit Einheiten, Lernordner-QR nach Fach der gewählten Lerngruppe.
12.58: Latein-Lektüre unter Pontes und unter „Alle Lektionen“, Übersetzungs-Trainer in der Einheit und in Reihen-Dateien, Datenschutzmodus im Lerneinheiten-Fenster.
12.59: Übersetzungs-Trainer mit Station Grammatik (Wiederholung, Beispiele) und neuer Reihenfolge, weitere Stilmittel, Knopf-Spalten in Fabel-Einheiten.
12.60: Lektüre-Reihen in „Alle Lektionen“ mit eingerückten, ein- und ausklappbaren Einheiten.
12.61: Übersetzungs-Trainer mit Grammatikseite (Lesefragen) und mitwachsendem Lexikon mit Fachbegriffen und Tabellen.
12.62: Fenster „Material“ – alle Fächer und Jahrgänge als Bibliothek oder Tabelle, mit Filter, Suche und Nutzung.
12.63: Lexikon mit neuen Begriffen und Tabellen für die Grammatik-Station der Pontes-Trainer L16–L23.
12.64: Übersetzungs-Trainer: Lernordner prüft Trainer-Links, .cmtext per „Datei öffnen“, klare Meldung bei abgeschnittenem Link; Lexikon für Pontes S–L15 und L24–L31.
12.65: Material: nur vorhandene Material-Arten als Filter und Spalten; „Weitere Einheiten“ ein- und ausklappbar.
12.66: Durchgeführte Lerneinheiten: Datums-Pille im Seitenmenü (öffnet Auswertung), Auswertung-Knopf orange, Material-Tabelle mit Pille je Klasse.
12.67: Material: Lesezeichen-Ansicht, Reihen klappbar; iPad-Tests an der Lektion; Gruppen nach Leistung ausgeglichen; Trainer: Ablativ im Nebensatz nach dem Hauptsatz.
12.68: iPad-Test: „Zur Testseite ›“ in den Abgaben, wenn der Test schon angelegt ist.
12.69: iPad-Test: „Zur Notentabelle ›“ öffnet Tests mit hervorgehobener Spalte.
12.70: Aufgabensammlung: „Kopieren“ der angehakten Aufgaben (ohne Lösungen); iPhone: Unterrichts-Liste nutzt die ganze Höhe.
12.71: Eine Navigation (Klassenwechsel öffnet aktuelle Stunde, Material ohne eigene Klassenwahl); iPhone-Layout für Unterricht und Lerneinheiten; Fix „[object Object]“ bei Buch-Infos; „Vokabeltest (Wdh.)“.
12.72: Fix iPhone: Vorschau-Leiste passt in die Bildschirmbreite.
12.73: Fix iPhone: Lerneinheiten nicht mehr breiter als der Bildschirm; Glossar-Knopf über der Weiter-Zeile.
12.74: Material nur Bibliothek (ohne Tabelle/Filter, „Alle Jahrgänge“), öffnet bei der Klasse; „Zur Notentabelle“ bleibt in Noten; „aktuell“ sichtbar; Test-Pille ohne „Invalid Date“; iPhone: Auge mittig.
12.75: Blocksatz mit Silbentrennung in allen Fließtexten; Material-Öffnen wählt die passende Klasse.
12.76: iPad/iPhone: ein Tipp reicht im Unterricht; ⋯ nicht mehr abgeschnitten; Verschiebe-Griff nur am Mac beim Darüberfahren.
12.77: Lernpakete und iPad-Vokabeltest: Name aus der Klassenliste wählen, einmal bestätigen, danach fest.
12.78: iPad-Vokabeltest-Ergebnis: rotes f statt ✗, falsche Antwort durchgestrichen, Lösung grün daneben.
12.79: Kombitest (Wdh.) in der Lernkontrolle; iPad-Ergebnis mit Bewertungszeichen in Notenfarben und Export als PDF.
12.80: iPad-Tests am iPhone; Abgabe als Datei (IServ) für alle Abgaben, Import am Mac auch per Ziehen; Auswertungen mit Nachname, Vorname.
12.81: iPad-Tests am iPhone: Abgabe-Knöpfe nebeneinander, QR-Codes zuerst, Aufklappen, ⋯-Menü, Zahlenleiste, Karten je Vokabel, Formen als Chips.
12.82: Backup-Fenster per langem Druck auf die Backup-Pfeile (iPhone als Blatt von unten); Inhalt des Backups vor dem Wiederherstellen; neue/ergänzte iPad-Tests als Erinnerung unter der Glocke.
12.83: Lernordner mit Datum vorn; Safari-Hinweis nimmt den Arbeitsstand in den Lernordner mit; kein „Noten verdeckt“ bei Test-Fenstern aus Unterricht (iPhone).
12.84: Rubrik „Unterricht“ in der Hilfe (App einrichten) abschaltbar; Latein: quadratisches „+ Test“ mit Lernkontrolle.
12.85: Sitzplan abschaltbar (nur Noten ohne Umschalter), Frage im Einrichtungs-Assistenten; Übersetzungs-Trainer: Musterübersetzung erst nach Freigabe per QR, verschlüsselt im Link.
12.86: Zusammenführen übernimmt neuere Sitzplan-Auswahl; Übersetzungs-Trainer: Ablative je Nebensatz nach Objekt, Fußnoten-Vokabeln (S.f), automatischer Rubrik-Wechsel nach Formen-Jäger/Zeitstrahl; iPhone: QR-Fenster quer, laufender Test bleibt nach Pause/Neustart offen
12.87: Nur-Noten-Modus: Kopfleisten-Knöpfe rechtsbündig (Grid-Spalte 3 bzw. margin-left:auto)
12.88: Automatische Sicherung 30 Minuten nach der letzten Eingabe (statt nach jeder Änderung), Start ohne Sicherung, Statuszeile „nächste HH:MM“; Vokabeltest in Safari: Tipp unter dem Namensfeld
12.89: Lerneinheiten „Alle Abgaben löschen …“ + rotes „Abgabe löschen“; Kompaktansicht blendet Fortschritt aus; „1. Pers. Sg.“ (Übungen, Trainer, Lexikon, Tests); Gruppe laut Sitzplan im Test-QR (ng) mit Hinweis/Vermerk; iPhone: Gruppen im Sitzplan über Jamf, beide QR quer bildschirmhoch
12.90: Ergebnisse und Abgaben = Liste aller iPad-Tests (aktueller orange, Zeile antippbar); iPhone: Lektionsansicht kompakt (Lernkontrolle breit, Lesezeichen, ⋯; Kompetenzen aufklappbar; Karten Ansehen + Hauptaktion + ⋯), Lernkontrolle als Blatt mit Kacheln
12.91: iPhone – Abgaben-Tab im Raster mit kurzem Hinweis, „Am Smartboard zeigen“ ausgeblendet, Test-Wechsler als Blatt (aktuell orange); Untertitel „1 Aufgabe/Vokabel je Gruppe“
12.92: iPhone quer – Vollbild (cm-qrfull) folgt der Lage, solange die Ansicht offen ist; QR-Rahmen quadratisch (min(Höhe, halbe Breite))
12.93: „Beide QR-Codes groß zeigen“ – Anordnung je nach Seitenverhältnis (row-side/row-top/col-side/col-top, größter QR gewinnt), Titel nur bei freiem Platz, cm-qrfull auf allen Geräten
12.94: Hinweise zur Klasse (noten/class-notes.js, notenrechner-klassenhinweise-v1): Knopf im Auswahlmenü, Standard nächste Stunde laut Stundenplan, Aufploppen beim Öffnen der Klasse, Später/Erledigt, Glocke
12.95: Lospartner in random-groups.js (reihum ohne Gegenseitigkeit / Paare, Tabu, Sitznachbar, Geschlecht, Leistung; verdeckte Liste; Pult-Ziehen mit cm-deskfull); Hinweis zur Klasse über ＋ in der Glocke mit Klassenwahl, Glocke am iPhone immer sichtbar
12.96: Lospartner – verdeckt ohne Namen im DOM (rg-hid), Pult-Kacheln per layDesk() (Spalten mit größter Schrift)
12.97: Live-Notenspiegel (noten/notenspiegel-live.js, classroom-ns-live-v1): Knopf „Neben der Tabelle“ im Notenspiegel, sticky neben der Tabelle, Breite nach freiem Platz, sonst darüber
12.98: Live-Notenspiegel – Platzrechnung mit Rand/Abständen der Tabellenhülle, Selbstkontrolle (schmaler bzw. darüber), gestapelt max. 640 px
12.99: Hinweis zur Klasse – nextLessons(): nächste 6 Stunden aufklappbar, Doppelstunden zusammengefasst; „Sofort“ mit Erklärung
13.00: Lerneinheit – Baustein tf „Vom Text in die Karte“ (wTxtFind), Materialkasten unter den Stationen; Hinweis-Klassenwahl mit Pfeil-Knopf
13.01: Wirkungsgefüge – Kacheln wachsen mit (cqw, gleiche Höhe, Fläche passt sich an); tf Schritt 2 mit großer Karte, Text links ein-/ausfahrbar
13.02: Live-Notenspiegel – Antippen öffnet showNotenspiegel
13.03: Einheiten – „Als nicht durchgeführt markieren“ (st/Abgaben je Lerngruppe zurücknehmen), Alle Abgaben löschen entfernt st; Tabelle füllen – schmaler Zeilenkopf, Umbruch, iPhone
13.04: Unterrichtsmaterial sichern – je Reihe/Einheit/Latein-Lektionen eine HTML-Datei (cmWrapHtml, CM_EMBED_FILE) mit sprechendem Namen, Ordner je Fach; zipStore mit echtem Datum
13.05: Inhalte organisieren – Ziehbild (od-ghost) als kompakte gerade Karte, max. 640 px, Griff unter dem Zeiger; ein-ghost border-box
13.06: Für Schüler verteilen – Schülerfassung ohne vt/vtRec mit Stand (Prüfsumme+Datum); ganze Reihe AES-GCM-gesperrt, Schlüssel aus dem Inhalt im Start-QR (st, k); einheit.html: Freischaltung, Hinweis „Es gibt eine neue Fassung“, nur geänderte Stationen zurücksetzen; Lernordner: gesperrte Zeilen, „aktualisiert“, .cmpaket/HTML
13.07: Vom Text in die Karte (tf) – Aufgabe als Kasten über dem Text, Karte beim Markieren nicht mehr blass, Knopf „Legende“
13.08: Sitzplan-Legende oben – Abschnitt „Am Platz“ mit Anzeigen und Markierungen (2/3, M, roter Rahmen)
13.09: iPhone öffnet dort, wo man es verlassen hat – kein Stundenplan beim Start, kein automatischer Klassenwechsel auf dem iPhone
13.10: Sitzplan – Vollbild-Knopf neben 1:1 (echtes Vollbild, sonst Überlagerung); Legende: Trennlinie, kleinere Am-Platz-Symbole, Texte bündig
13.11: Sitzplan-Vollbild klappt die Seitenleiste ein und stellt sie danach wieder her; ⓘ oben im Stil der Leiste
13.12: Obere Sitzplan-Leiste am iPad einzeilig (Platzhalter gegenüber dem Dreifachschalter schrumpft), „Mehr“-Knopf im Stil der Leiste
13.13: Obere Sitzplan-Leiste immer einzeilig (1:1, Einpassen, Vollbild, Trend/LE/Anzahl, Bewertungen, Regler, −/+ der Reihe nach ins Menü); tf-Ziele mit eigenem Trefferradius g.r
13.14: Glossar-„?“ an Antwort-Kacheln (chip, lchip, opt), die ein Glossarbegriff oder Alias sind
13.15: QR-Codes (le-qr, vt-relqr, vt-exqr) antippen = bildschirmfüllend über die ganze App; Platzhalter ohne Material per ⋯ aus der Reihe entfernen
13.16: Dialog-Stil (ui-dialogs.js, showModal-Dekoration cmd), ⋯-Menüs mit Symbolen (unitMenuHtml/reiheMenuHtml), tf 40:60 + Silbentrennung, Stationskacheln einzeilig (stepSub), Vollbild für Karten/Bilder (imgFull), iPhone-Bedienkarte (phone.js ph-dock, ph-more)
13.17: feat-Station (Karten-Merkmale) in zufälliger Reihenfolge (shuffleOnce je Karte)
13.18: iPhone-Bewertungsblatt: Dreifachschalter (cq-seg) statt Notiz und cq-nav; Klassen-Knopf nur sichtbar, wenn nichts darüber liegt
13.19: Materialsammlung (bookReader): Bilder max. 62vh, antippen = imgFull
13.20: iPhone: Bedienkarte unten (13.16) entfernt, Leisten wieder oben; Dreifachschalter bleibt
13.21: Lerneinheiten-Feinschliff (Kacheln, Absätze, Wirkungsgefüge, Tabellenhinweis, Glossar in Kopfzeile, Wischkarten, iPhone einspaltig); Versionsanzeige X.YY
13.22: Wirkungsgefüge mit Einräumen der Kacheln (freie Plätze), numP mit Tausenderpunkten/Mio./ca., Vorschau ohne Autofokus
13.23: Wirkungsgefüge – gleiche Kachelschrift in Auswahl und Feld; Ziehen im Feld ohne Versatz (dragify-Geist)
13.24: dragify-Geist position:fixed erzwungen (Versatz bei gescrollter Seite)
13.25: Schülerseiten inkl. Lernordner melden den Service Worker an (offline nutzbar), lernordner.html im Cache
13.26: TT-Liste fest sortiert, TT-Kennung geräteunabhängig, Abgaben anderer Einheit nach Rückfrage übernehmen
13.27: TT-Auswertung mit dauerhafter Karte „Abgabe sichern“ (QR + Datei), abgabe.js exportiert save
13.28: txtHtml verbindet gleich markierte Nachbarsätze (jr/jl)
13.29: TT-Auswertung zeigt passen nur nach Selbsteinschätzung
13.30: Backup-Schulbuchmaterial: Modus auto/on/off (auto = Unterricht mit), iPhone immer ohne
13.31: Lernordner nimmt Buchdatei (lps) an; Lernpakete: Pille „eigene Übung“ (Finger); Knopf „Pontes-Übungen Lnn“
13.32: Lektionsdatei (classroom-lektion: book + TT-Hashes) für den Lernordner; Präsentieren auch beim Übersetzungs-Trainer
13.33: Lernpaket-Widgets kolo (Einrücken) und duel (Zeit-Duell); Lösungsansicht und Lösungsblatt-Labels
13.34: IServ-Elternbrief statt E-Mail (Erinnerungen + Auffällig); Mail-Adressfelder und mailto entfernt
13.35: Übersetzungs-Trainer – Abgaben werden dem richtigen Text der Lektion zugeordnet (gemeinsame Reihenfolge ttOrd)
13.36: Übersetzungs-Trainer – Teilschritte bei Nebensätzen (Einleitung) und satzwertigen Konstruktionen (AcI: Kopfverb → Subjektsakkusativ → Prädikatsinfinitiv; PC/Abl. abs.: Partizip → Bezugswort/Nomen); Angaben S.kx/S.ge, sonst automatisch
13.37: Inhalte organisieren – mehrere angehakte Einheiten auf einmal in eine Reihe verschieben (Knopf in der Auswahlleiste)
13.38: Übersetzungs-Trainer – Nebensatzeinleitung als erster Schritt (Phase e, X.ed); Prädikatsnomen (S.pn) zählt zum Prädikat
13.39: Übersetzungs-Trainer – Prädikatsnomen auch im Nebensatz (S.npn)
13.40: Inhalte organisieren – Ziehen ruckelfrei, Auto-Scroll am Rand
13.41: Inhalte organisieren – Sortieren neu, Positionsbefehle, Reihen einklappen und sortieren
13.42: Vorquartal mit Hausaufgaben-Symbolen; zusammen verschobene Einheiten wieder einzeln sortierbar
13.43: Kopfzeile – Version ohne letzte Ziffer
13.44: Datei laden – ZIP aus „Unterrichtsmaterial sichern“ wird erkannt
13.45: Übersetzungs-Trainer-Texte in IndexedDB (kein „Speicher voll“ mehr)
13.46: Material: kein automatischer Sprung ins Suchfeld (iPad-Tastatur)
13.47: iPad-Tests: Abgaben-Hinweis, Ergebnisse freigeben als Hauptknopf, Seitenleiste mit allen Tests (Mac/iPad)
13.48: iPhone-Hinweis Klassenauswahl: Eintragen im Bereich Sitzplan
13.49: Aufgabensammlung: Lösung als Fließtext und in Stichpunkten mit Materialbeleg
13.50: Schreibauftrag GoodNotes, Zeilennummern in Quellentexten, Enter beim Thema, Übersichts-Knopf vereinheitlicht
13.51: Schreibauftrag als eigene Station mit A/B, Schreibblatt in der PDF, Methodenhilfe Zitieren ab Jg. 9
13.52: Musterlösung Schreibauftrag in Vorschau und Lösungsblatt, PDF am Mac direkt laden
13.53: Anleitung iPad-Tests – mehrere Lehrkräfte; Materialbibliothek ohne Strich bei unbenutzten Einheiten
13.54: Bibliothek oben im Seitenmenü, kein Ziehgriff an Reihen
13.55: Unterricht in einem Fenster – Meine Klasse | Bibliothek, Stift = Bearbeiten
13.56: Bibliothek im Layout von Meine Klasse, Lupe statt Suchfeld, Bearbeiten-Leiste oben in der Bibliothek
13.57: Unterricht wie Sitzplan: Seitenleiste und Hauptfenster als getrennte Karten mit breiter Fuge und Schieber; Symbol vor Bibliothek entfernt
13.58: Weitere Einheiten eingerückt; Lerneinheiten: Regler-Station mit mehreren Reglern (Abwägen); PDF: Überschrift bleibt beim langen Quellentext
13.59: Hinweise zum Laden von Dateien zeigen den neuen Weg: Unterricht → Bibliothek → Bearbeiten → „Datei laden …“
13.60: Lektionskopf am iPad: Titel und Symbole oben, Lektionsdatei und Lernkontrolle darunter; Sätze werden beim Scrollen am iPad nicht mehr orange
13.61: iPhone · Noten: Ansicht-Knopf (Regler) blendet Markierung, Durchschnitt und Sortierung ein und aus; ohne Überschrift; zugeklappte Karten nur noch einzeilig
13.62: iPhone · Noten: kompakte Karten sind Standard; der Knopf mit den Pfeilen nach außen klappt alle Karten aus und ist dann orange
13.63: Bibliothek: Kasten „Deine Klasse“ entfällt; Hinweis beim Darüberfahren über Jahrgänge korrigiert
13.64: Erdkunde und Geschichte: neue Klassenarbeiten und Klausuren starten mit 50 Rohpunkten (bisher 45)
13.65: Enter schließt einzelne Eingabefelder: Rohpunkte, Grenzen, Gewichtungen und das Suchfeld; in den Fenstern zum Anlegen bestätigt Enter direkt
13.66: Notenspiegel-Fenster: Knopf „Neben der Tabelle“ heißt jetzt „Live-Notenspiegel“
13.67: Gruppen und Lernpartner nach Leistung: Notenpunkte in Oberstufen-Kursen nicht mehr doppelt umgerechnet; Anzeige dort in Notenpunkten
13.68: Lernpartner nach Leistung: Stärkste:r mit Schwächste:r, Note wählbar, Paare farbig markiert, Noten-Pillen auf Knopfdruck (nie im Datenschutz-/Smartboard-Modus)
13.69: Lernpartner: Liste „Nach …“ zeigt nach einem Klassenwechsel die Noten der richtigen Klasse
13.70: Notenauswahl bei Gruppen und Lernpartnern: nach Quartal/Halbjahr/Arbeiten gruppiert, kurze Namen, gleiche Werte nur einmal
13.71: Notenauswahl: Klausur nicht mehr doppelt, kurze Namen ohne Thema, angelegte Arbeiten ohne Noten grau; Feld „Nach“ schmaler
13.72: Live-Notenspiegel: beim Darüberfahren über eine Säule erscheinen die Vornamen mit dieser Note, nach Leistung sortiert (im Datenschutzmodus ausgeblendet)
13.73: Live-Notenspiegel: Namenskasten erscheint direkt am Mauszeiger und folgt ihm
13.74: Vokabeltests: Schreibfehler in der deutschen Bedeutung werden toleriert (volle Punkte, Hinweis), falsche Bedeutungen bleiben falsch; Lernpartner sitzen nebeneinander; Arbeiten ohne Noten nur grau
13.75: Vokabeltests: Synonyme bei der deutschen Bedeutung – feste Liste (auch mit Vorsilben), beim Korrigieren als Synonym merken, verwalten über das Test-Menü
13.76: Vokabel- und Grammatiktests: Abgabe wahlweise per QR-Code oder als IServ-Aufgabe. Schüler sichern eine lesbare Abgabe-Datei und laden sie in IServ hoch; die Lehrkraft lädt die ZIP aus IServ. Mit Prüfsiegel (veränderte Dateien werden markiert) und Abgabezeit in der Auswertung.
13.77: Live-Notenspiegel: Beim Überfahren steht nur noch die Note (z. B. „Note 2“) über den Namen, ohne Anzahl.
13.78: Live-Notenspiegel: Anteil der Noten 5/6 in Prozent – rot ab 30 % (Oberstufe ab 50 %); Namen je Note nach Rohpunkten sortiert.
13.79: Live-Notenspiegel Oberstufe: Auch in der Noten-Ansicht zählen 0–4 Punkte als „unter 5 Punkten“. Rot erst über 30 % bzw. in der Oberstufe über 50 %.
13.80: Vokabeltest: Der Kasten „So wird bewertet“ zeigt die aktuelle Regel – kleine Schreibfehler im Deutschen zählen nicht (voller Punkt mit Hinweis).
13.81: Vokabeltest: Pluralwörter bei Adjektiven und Pronomen (z. B. ceteri, cuncti, nonnulli) – im Feld steht „Nom. Pl. m.“ statt „Nom. Sg. m.“.
13.82: Vokabeltest: Bei Verben steht im Feld „Inf. Präs., 1. Pers. Sg. Präs.“; Spalte Grundform etwas breiter.
13.83: Vokabeltest: „Drucken“ im Abgabe-Fenster erstellt dieselbe PDF wie beim Schüler (mit deinen Korrekturen). Beim Sichern/Teilen entsteht keine zusätzliche „Text“-Datei mehr.
13.84: Vokabeltest: „Test mit Assistent erstellen“ – Schritt für Schritt (Klasse, Lektion, Testart, Vokabeln, A/B-Gruppen, Abgabe), mit Zusammenfassung und Anleitung zum Ausgeben.
13.85: Übersetzungs-Trainer: „Übersetzungsvergleich“ – Gruppen vergleichen je Satz drei anonyme Schülerfassungen, markieren Fehler (Wort antippen → Fehlerart), schreiben die beste Fassung und geben per QR-Code ab; Besprechung am Smartboard mit Musterübersetzung und „Fehlerarten der Klasse“.
13.86: Elternsprechtag: IServ-Terminseite kopieren und einfügen – je Gespräch alle Bewertungen aus allen Fächern, Entwicklung, Fehltage und Notizen, auch als Druck. Test mit Assistent jetzt in „Lernkontrolle“ und „＋ Test“. Übersetzungsvergleich: Gruppen aus dem Sitzplan übernehmen, Abschnitte mit gleicher Wortzahl; Teilnoten der Arbeiten als Grundlage für Gruppen und Lernpartner.
13.87: Test mit Assistent führt jetzt bis zum Ende: ausgeben, Abgaben einsammeln, prüfen, in die Noten, Ergebnisse freigeben – unterbrechbar mit „Fortsetzen“. Wiederholung und Übungen der Lektion wählbar. Elternsprechtag: Karten je Fach wie auf dem iPhone. iPhone: Blätter im Unterricht nach unten wegwischen.
13.88: Elternsprechtag-Knopf als Symbol (zwei Sprechblasen) neben der Schülerübersicht.
13.89: Elternsprechtag: Klingel zum Ende jedes Termins (Symbol oben, mit Countdown). Backup sichert jetzt auch Elternsprechtag, Übersetzungsvergleich, Gruppen, Synonyme und Reihenfolge der Reihen.
13.90: Elternsprechtag: Geschwister, die in IServ untereinander stehen, werden jetzt alle erkannt (einmal „Neu einlesen“).
13.91: Sitzplan: ältere Version „Für heute übernehmen“. Elternsprechtag: kompaktes Drucklayout und eine Knopfzeile mit Druckersymbol.
13.92: Sitzplan: ältere Version für das Datum übernehmen, von dem du kommst (z. B. „Für 24.11. übernehmen“), oder per Kalender für ein anderes Datum.
13.93: iPad-Tests: „Alle als PDF“ unter Abgaben – alle korrigierten Abgaben in der Schülerversion als eine PDF, jedes Kind auf neuer Seite.
13.94: Elternsprechtag: am iPhone unter Noten ab 7 Tage vorher ein Hinweis-Knopf; im Elternsprechtag-Fenster Datenschutzmodus neben der Klingel (nur ein Gespräch offen).
13.95: Elternsprechtag am iPhone: alle Knöpfe in einer Zeile (Neu einlesen als Symbol).
13.96: Elternsprechtag: fehlende Hausaufgaben/Material einzeln mit Datum, Gewichtungen wie auf dem iPhone; Datenschutzmodus: Noten unscharf (Fach antippen zeigt sie), Notizfeld lesbar.
13.97: Vokabel-PDF: auseinandergerissene Stammformen (z. B. „relī quī“) werden zusammengesetzt – keine falschen Formen wie „relistī“ mehr.
13.98: Vokabel-PDF: Abschnittsüberschriften wie „Repetitio“ werden nicht mehr als Vokabel gelesen oder in Tests verwendet.
13.99: Vokabeltests: kein ½ mehr (✓ oder f), Notengrenzen nach Fachvorgabe der Tests (Standard − ab 50 %); Lernordner scannt die QR-Codes des Übersetzungsvergleichs.
14.00: Elternsprechtag: Knopf „Einklappen“ (wie Karten verkleinern am iPhone) – je Termin nur Uhrzeit, Name, Klasse; Antippen klappt einzeln auf.
14.01: iPad-Tests: „Link für IServ kopieren“ – ein gemeinsamer Link für alle Gruppen; beim Öffnen wählt jeder seine Gruppe.
14.02: Test-Assistent: neuer Schritt „Die Vokabeln im Test“ – ansehen, Form/Bedeutung ändern, einzeln neu auslosen; Elternsprechtag: kurze Überschrift, Neu einlesen als Einfügen-Symbol.
14.03: Vokabeltest-Auswertung wie beim Schüler: Grundform Wort für Wort (grüner Haken, durchgestrichen, Fehlendes grün), Genus in der Grundform; eingeklappte Testliste repariert.
14.04: Vokabeltest-Auswertung: Kästchen vorne entfallen – Haken direkt an den Wörtern und der Bedeutung, doppelte Hinweise entfernt.
14.05: Auswertung: falsche Wörter rot unterstrichen mit schlankem f; Elternsprechtag standardmäßig eingeklappt (orange = ausgeklappt), Klingel klappt das laufende Gespräch auf.
14.06: Fenster: doppeltes „Schließen“ neben dem ✕ entfällt (außer Backup); Elternsprechtag: Notizfeld je Geschwisterkind, iPhone-Knopfzeile rechtsbündig.
14.07: Test-Assistent: bei IServ-Abgabe eigener Schritt „Test über IServ verteilen“ (Link kopieren, Aufgabe anlegen); Hinweis im Testfenster zeigt „Weiter mit …“.
14.08: Test-Assistent: oben „Klasse · Lektion · ändern“, Striche zählen nur offene Schritte; „So wird bewertet“ im Stil der Auswertung (Haken hinter dem Wort, rot unterstrichen mit f).
14.09: Vokabelbibliothek: Lesefehler aus den Buch-PDFs werden bereinigt (Randnotizen, Übungstexte, getrennte Wörter, falsches Genus bei marītus) – auch in der gespeicherten Bibliothek.
14.10: PDF-Export der Vokabeltests zeigt die neuen Korrekturzeichen (grüner Haken, rot unterstrichen mit f); Button heißt „Als PDF exportieren“
14.11: PDF-Export: falsche Wörter gerade rot unterstrichen statt Schlangenlinie
14.12: Vokabeltest-Ergebnis (PDF und Schüleransicht) in den Notenfarben der App, Zeichen dunkel; „--“/„---“ im PDF wieder sichtbar
14.13: Vokabeltest: rotes Auslassungszeichen vor fehlenden Teilen (Fenster, Schüleransicht und PDF)
14.14: Vokabeltest: Auslassungszeichen nur bei fehlenden Wörtern und als verlängerter Haken; Lösungen rot statt grün
14.15: Elternsprechtag-Datenschutzmodus: alle Namen unscharf (auch in der offenen Karte, Antippen zeigt sie), ohne Hinweistexte
14.16: Sperr-Schalter bei Tests und Klassenarbeiten: offenes Schloss, solange nicht gesperrt
14.17: Überall ✕ statt „Schließen“: Ergebnis-Übersicht, Abgabe-QR, QR-Scanner, Lösungen, Smartboard-Vollbild; Frühwarn-✕ einheitlich
14.18: Elternsprechtag am iPhone: ✕ oben rechts neben der Überschrift; Einlesen-Fenster mit ✕
14.19: Vokabel- und Grammatiktests (gemeinsamer Link): Schüler wählen erst Namen, dann Gruppe (endgültig); farbiger Rahmen je Gruppe (A blau, B orange) und Namensschild oben rechts
14.20: Lerneinheiten: Texte mit Zeilennummern im Blocksatz (Stationen, Material und PDF)
14.21: Unterricht: Seite aktualisiert sich beim Fachwechsel in derselben Klasse
14.22: Elternsprechtag: Termine nachtragen (＋) mit Auswahl freier 5-Minuten-Termine; nachgetragene Termine ändern, löschen, bleiben beim Neu-Einlesen
14.23: Elternsprechtag: ✕ beim Neu-Einlesen führt zurück zur Terminliste; Einfügen-Symbol vor dem Plus
14.24: Lerneinheiten: Aufzählungen mit eingerücktem Folgetext und im Flattersatz, gelbe Lösungskarten mit Etikett „Lösung“; Bibliothek: Upload-Symbol neben Bearbeiten
14.25: Elternsprechtag: in der Sek I Noten mit Tendenz (3,33 → 3−), Klassenarbeiten als ganze Noten
14.26: Elternsprechtag: Klassenarbeiten in der Sek I ebenfalls mit Tendenz
14.27: Elternsprechtag: Farbe der Notenfelder passt in der Sek I zur angezeigten Note (2 einfarbig, 2− gestreift) wie in der Notentabelle
14.28: Elternsprechtag: Termine abhaken (war da / nicht gekommen), 4 Notenpunkte mit eigener Schraffur, digitale Lerneinheiten ausgeblendet; Fachvorgaben: Anteil digitaler Lerneinheiten neben Tests
14.29: Elternsprechtag: Sonstige Mitarbeit mit Q1 und Q2, doppelte Quartalsnoten-Zeile entfällt, ohne Tests kein Mündlich-Ø; nachgetragene Termine: Haken rechts, Löschen im Ändern-Fenster; iPhone-Halbjahreskarte ebenso aufgeräumt
14.30: Elternsprechtag: eingetragene Quartalsnoten sind maßgeblich (ohne Eintrag Kommawert), Ø daraus; Stift direkt neben „nachgetragen“
14.31: Unterricht: Nachhilfe-Paket – Übersetzungs-Trainer mehrerer Lektionen als eine Datei für Schüler; Quartalsnoten: Gewichtung nur noch in den Fachvorgaben
14.32: Elternsprechtag: Notenkarte ausgerichtet – Titel, erste Notenreihe und Ø auf Höhe der Notenkästchen (auch im Druck)
14.33: Nachhilfe-Paket: nichts vorausgewählt, Lektionen per Rechteck ziehen wählen, „Speichern“ legt die Datei direkt in Downloads ab, ✕ mittig
14.34: Elternsprechtag: Schraffur nach Tendenz wie in der Notentabelle (2+ mehr Hellgrün, 1− mehr Dunkelgrün)
14.35: Elternsprechtag: Teilbereiche abgekürzt (SoMi, MM, HA, MA), Noten bündig, mehr Platz für die Noten
14.36: Nachhilfe-Paket: Schalter „Musterübersetzung mitgeben“ – die Schüler sehen sie nach „Übersetzungen abschließen“ zum Vergleichen
14.37: Aufgeräumt: tote Code-Zweige, unbenutzte Funktionen und Stile entfernt (keine sichtbare Änderung)
14.38: iPhone-Halbjahr: Ø der Sonstigen Mitarbeit aus Q1 und Q2 (eingetragene Quartalsnote maßgeblich); Gewichtung auch auf der Halbjahresnoten-Seite nur noch in den Fachvorgaben

14.39: iPhone: Ø-Werte mit Komma bekommen die Farbe ihrer Tendenz (4,05 einfarbig wie 4, 4,3 wie 4−, 4,5 wie 4−5), auch im Tendenz-Modus; Rechnung unverändert
14.40: Elternsprechtag: Kommawerte ohne eingetragene Quartalsnote in der Farbe ihrer Tendenz (wie am iPhone)
14.41: Tendenz genau in der Mitte zweier Stufen zeigt beide (z. B. 3/3−) – Elternsprechtag und iPhone; eingetragene Tendenznoten werden exakt gerechnet (3− = 3⅓)
14.42: Lerneinheiten: Falsch gelegte Karten bleiben nach dem Prüfen rot im falschen Feld liegen und werden in ein neues Feld gezogen (Sortieren, Tabelle, Karte beschriften); das Glossar zeigt alle Fachbegriffe sofort und schließt mit ✕
14.43: Nachhilfe-Paket Latein: Alle Stationen sind jederzeit frei – man muss sie nicht mehr nacheinander freischalten (gilt für neu gespeicherte Pakete)
14.44: Lerneinheiten: Fachbegriffe sind überall im Text unterstrichen, auch in Zusammensetzungen (z. B. Deviseneinnahmen); Karten mit Fachbegriffen bekommen ein „?“ mit Erklärung; beim Karte beschriften gibt es eine größere Trefferfläche um die Punkte
14.45: Elternsprechtag und iPhone-Noten: errechnete Werte als Tendenz in Zwischenschritten (3, 3/3−, 3−, 3-4, 4+, 4+/4, 4 …) statt Kommazahl – beide gleich dargestellt; iPhone startet auf Tendenz
14.46: Übersetzungsvergleich: Eingescannte Gruppenergebnisse bleiben erhalten, auch wenn der Text auf dem Gerät fehlt oder neu geladen wurde; iPhone: Sortieren nach Note und „Auffällig“ erkennen die Zwischenstufen (3/3−, 4+/4)
14.47: Lerneinheiten: Markier-Stationen zeigen den Text mit festen Zeilen und Zeilennummern wie im Material (Blocksatz) – Sätze bleiben über Zeilen hinweg antippbar
14.48: Datenschutz: Fenster aus „Unterricht“ (z. B. Nachhilfe-Paket, Übersetzungsvergleich) zeigen keine Notentabelle mehr im Hintergrund und kehren danach zuverlässig zu „Unterricht“ zurück; Nachhilfe-Paket als Datei für den Lernordner („Datei öffnen“)
14.49: Lernordner: Nachhilfe-Paket in einem eigenen Ordner, Lektionen in richtiger Reihenfolge (L2 vor L10, langer Lektionstext vor Ergänzungstext); Papierkorb beim Bearbeiten auch bei langen Titeln sichtbar
14.50: Übersetzungs-Trainer: Bei mehreren Sätzen mit eigenem Prädikat fragt die Subjekt-Aufgabe nach den Subjekten aller Sätze; Nachhilfe-Paket als Selbststudium – „Abschließen“ statt „Abgeben“, danach die Musterübersetzung
14.51: Lernordner: Ordner wie „Nachhilfe Latein“ oder „L16“ lassen sich samt Aufgaben löschen (Liste bearbeiten → Papierkorb am Ordner); Übersetzungsvergleich: Vornamen der Gruppe neben „Gruppe n“ (bei Gruppen aus dem Sitzplan aus der Einteilung)
14.52: Elternsprechtag und iPhone-Noten angeglichen: Ø bei der Mündlichen Mitarbeit auch ohne Tests; Klassenarbeit im Elternsprechtag mit Note und Datum; am iPhone entfallen leere Zeilen (ohne Klassenarbeit) und „Digitale Lerneinheiten“ bei 0 %
14.53: Klassenarbeit zählt mit der glatten Note (wie auf der Arbeit); Elternsprechtag und iPhone: Antippen der Klassenarbeit zeigt die genaue Note und die Halbjahresnote damit zum Vergleich, „!“ wenn sich die glatte Note ändern würde; 1+ wird nicht mehr als 1 angezeigt; Tests mit Bewertungszeichen; Excel-Halbjahresnote wie die App
14.54: Elternsprechtag und iPhone: Beim Antippen der Klassenarbeit wechselt auch die große Note oben mit (Vergleichswert mit der genauen Note, zählt nicht)
14.55: Klassenarbeit antippen: das Kästchen zeigt jetzt die genaue Note genauso wie der Durchschnitt (z. B. 1+/1).
14.56: Schülerübersicht mit Notenkarten wie im Elternsprechtag; Klick auf eine Karte startet die Notenbesprechung mit allen Fächern der Klasse nebeneinander (Selbsteinschätzung, Quartalsnote, Halbjahresnote – auch Zwischennoten wie 2-3).
14.57: Notenbesprechung: kleine Notenwahl direkt am Feld; Karten ein Drittel breit (bei vielen Noten halb, auf dem iPad je nach Breite halb oder ganz).
14.58: Text markieren: Einheiten können den Problem-Stift vor den Lösungsansatz stellen (Auftrag, Stifte und Zähler in derselben Reihenfolge).
14.59: Backup zusammenführen: iPad-Tests (mit Abgaben), Elternsprechtag und Ergebnisse werden zusammengeführt statt vom Backup überschrieben. Notenwahl in der Notenbesprechung mittig über dem Feld, immer im sichtbaren Bereich.
14.60: Tests: Detailseiten werden repariert (leere Seite beim Öffnen nach dem Zusammenführen), neue Tests bekommen eindeutige Seiten. Neu: „In anderen Test übernehmen“ für Nachschreiber (anteilig nach Prozent).
14.61: Nachschreiber: Nach „In anderen Test übernehmen“ lässt sich die iPad-Abgabe weiter über das i neben dem Namen öffnen.
14.62: Testseite: oben Thema, Tests-Übersicht (mittig), Datum und Zurückgegeben (rechts); darunter iPad-Auswertung und „In anderen Test übernehmen“ (weiß).
14.63: iPad-Tests: Der Hinweis „Test mit Assistent“ zeigt den richtigen Schritt und erscheint als schmale Leiste mit normalem Button.
14.64: Überall ✕ oben rechts statt „Schließen“. Nachschreiber: Die iPad-Abgabe wird samt eigenen Vokabeln in den Ziel-Test übernommen – der Nachschreibtest kann danach gelöscht werden.
14.65: ✕ steht auf einer Linie mit den Knöpfen daneben; das Fenster „iPad-Tests“ hat oben mehr Abstand.
14.66: Klassenarbeiten mit Teilnoten (z. B. Übersetzung/Aufgaben) in Schülerübersicht, Elternsprechtag und am iPhone; mehrere Klassenarbeiten in einer Zeile; Test/Tests und Klassenarbeit/Klassenarbeiten je nach Anzahl
14.67: Pfeiltasten links/rechts wechseln in Schülerübersicht und Notenbesprechung den Schüler; etwas mehr Abstand zwischen Prozentangabe und Noten; am iPhone „Test“ bei nur einem Test
14.68: Notenbesprechung: das Notenfenster schließt sich bei Klick oder Tipp außerhalb
14.69: Aufräumen ohne sichtbare Änderung: ungenutzte Fächertabelle und alte Stile entfernt, Notenkarten-Regeln zusammengefasst, Teilnoten für Mac und iPhone gemeinsam ausgelesen
14.70: Ergebnisse per AirDrop: beim Abgaben-Scannen (iPad-Tests, Lerneinheiten) mit „AirDrop“ an Mac oder iPad senden; der Backup-Pfeil und Ziehen ins Fenster laden Backups, Ergebnis-Dateien und Lerneinheiten/Reihen
14.71: Notentabellen (Mac/iPad): beim Scrollen gleiten Titelzeile und Hinweistext der Seite weg – mehr Zeilen sichtbar; ganz oben kommt alles zurück
14.72: Notentabellen: Titelzeile und Hinweistext scrollen fließend mit weg; neue ⓘ-Legende ganz rechts in der Werkzeugzeile jeder Notenseite
14.73: Legende unter den Notentabellen: Mitarbeitszeichen ohne Notenwörter (sehr stark · stark · solide · schwach · sehr schwach · keine)
14.74: Unterricht: die Seitenleiste lässt sich nicht mehr schmaler als 100 % ziehen (wie im Sitzplan)
14.75: ⓘ-Legende der Notenseiten: obere vier Symbole rund wie in der Leiste
14.76: Suchfeld der Hilfe endet vor dem ✕; Pfeil nach oben: Auswahl „Neuestes Backup“ oder „Datei auswählen …“ (Ergebnisse, Lerneinheiten, anderes Backup)
14.77: iPad-Tests ohne Sitzplan: A- und B-Gruppe werden angesagt, die Schüler:innen wählen ihre Gruppe am iPad (kein „laut Sitzplan“ mehr)
14.78: iPad-Tests ohne Sitzplan: die Gruppe wird nicht mehr aus gespeicherten Sitzplandaten vorgegeben – nach dem Namen wählen die Schüler:innen A oder B
14.79: iPad-Tests: „Alle iPad-Tests“ im Seitenmenü, Assistent mit Pfeiltasten und stets sichtbarem „Weiter“, IServ-Abgabe links und vorausgewählt, eigene Vokabelanzahl (wird gemerkt), schmalerer A/B-Schalter, „Am Smartboard zeigen“ rechts in der Reiterzeile; ✕ oben rechts sauber ausgerichtet
14.80: iPad-Tests: „Alle iPad-Tests“ im ＋-Test-Menü; bei IServ-Abgabe sind die Ausgabe-QR-Codes zugeklappt (nur falls der IServ-Link nicht geht)
14.81: iPad-Tests ganz ohne QR-Code: Test per AirDrop verteilen (auch im Assistenten), Ergebnisse per „Link kopieren“ (IServ) oder AirDrop freigeben – der QR-Code ist bei IServ-Abgabe zugeklappt; bei IServ-Tests kein Lernordner-Tipp mehr, Schüler öffnen den Ergebnis-Link in Safari und sichern ihr Ergebnis als PDF
14.82: Notenspiegel der Tests rundet jetzt wie die Spalte „ganze Noten“ (1,5 → 1, 2,5 → 2) – auch beim Vergleichen und im Live-Notenspiegel
14.83: Notenspiegel folgt dem Schalter der Mittelwert-Spalte: bei „2“ ganze Stufen, bei „2−“ und „2,3“ Zwischenstufen (++/+, +/o …) schraffiert wie in der Tabelle – für Tests und mündliche Mitarbeit gleich, schülerfreundlich gerundet
14.84: Schülerübersicht öffnet gleich mit der ersten Person der Liste – ohne Tastatur auf dem iPad
14.85: iPhone: Fenster des Test-Assistenten verrutschen nicht mehr, Zurück/Weiter mit Abstand zum Rand; Lernkontrolle: „Alle iPad-Tests“ statt „Ergebnisse und Abgaben“
14.86: Notenspiegel der Tests: bei eingeblendetem 1. Quartal Umschalter „Q2 | Q1 + Q2“ – zählt dann die Spalte „Testmittel Q1 + Q2“ mit deren Schalter (2 | 2− | 2,3)
14.87: Notenspiegel: Säule antippen (iPad) oder mit der Maus darauf zeigen – zeigt, wer diese Note hat, beste zuerst; für alle Notenspiegel, auch Q1 + Q2 und Live-Notenspiegel
14.88: Notenspiegel: doppelte Vornamen werden in der ganzen Klasse erkannt – dann steht der erste Buchstabe des Nachnamens dabei (Mia A., Mia B.)
14.89: Sitzplan: Legende-Knopf „i“ der unteren Leiste eckig wie die Knöpfe daneben
14.90: Aufräumen ohne sichtbare Änderung: gemeinsame Funktionen für AirDrop-Teilen, Notenspiegel-Rundung und Namenskürzel; ungenutzte CSS-Regeln entfernt
14.91: Aufräumen ohne sichtbare Änderung: nicht mehr benötigte Selektoren in den Datenschutz-Regeln entfernt
14.92: Neu: „Heute“-Blatt je Stunde aus dem Stundenplan (Knopf oben, am iPhone im Stundenplan „Was heute ansteht“) – gefährdete Leistungen ab 2 Monate vor Halbjahresende, Aufmerksamkeit, Nachschreiben, Hausaufgaben, Zurückgeben, Unterschriften unter Klassenarbeiten (Note 4 und schlechter, mit Erinnerung in der Glocke), Mitarbeit offen, letzte Stunde gefehlt
14.93: Gefährdete Leistungen: 2 Monate vor Halbjahresende Hinweis in der Glocke, Übersicht aller Lerngruppen (unter 4 bzw. unter 5 Punkten, knapp darüber) und Mitteilung an die Eltern als PDF mit eigenem Briefkopf
14.94: „Mein Stand“ in der Schülerübersicht: Blatt je Schüler als PDF (einzeln oder für alle) mit Gesamtstand, Klassenarbeiten, Tests, Mitarbeit, Hausaufgaben, Fehltagen und zwei eigenen Sätzen; Gesamtstand ohne Klassenarbeit korrekt (auch für gefährdete Leistungen)
14.95: „Auffällig“: Heute-Kachel und Liste im Noten-Manager mit gemeinsamen Regeln (Tests und Mitarbeit dreimal in Folge schwächer, Fehltage mit Muster). Sitzplan: neuer Knopf „Hausaufgaben“ (zur heutigen und zur nächsten Stunde), Suchfeld wächst beim Tippen mit. Aus „Heute“: „Zurück zu Heute“ in der Schülerübersicht, „Ergebnisse freigeben“ hervorgehoben. Kopfleiste neu geordnet, nach einem Update kurz die volle Versionsnummer. ✕ bleibt in allen Fenstern sichtbar.
14.96: Heute: „Auffällig“ zeigt höchstens 4 Schüler, der Rest per Scrollen. Nachschreiben: leere Felder und „A“ in Tests mit Noten zählen als verpasst, auch ohne Fehltag im Sitzplan; iPad-Tests auch vor der Übernahme in die Notentabelle. Nach einem Update erscheint die volle Versionsnummer jetzt zuverlässig für 2 Sekunden.
14.97: Heute: Digitale Lerneinheiten (Übersetzungs-Trainer) zählen nicht mehr als Tests – Nachschreiben und „Auffällig“ nur noch mit den Tests aus der Notentabelle. Nach einem Update blendet im Kopf nur die letzte Ziffer der Versionsnummer aus.
14.98: Kopfleiste: Kalendersymbol („Heute“) sitzt wieder mittig im Knopf.
14.99: Alle Symbole einheitlich groß und gleich dick (Kopfleiste, Sitzplan, Noten). iPad: Der Schalter Sitzplan · Unterricht · Noten wird nur so schmal wie nötig, damit die Kopfleiste passt. Noten: Beim Scrollen bleibt oben eine Datumszeile stehen.
15.00: Klausuren und Klassenarbeiten: Zu jeder Aufgabe lässt sich die ganze Aufgabenstellung einfügen; Name und Aufgabenstellung stehen in einer Zeile, Bearbeiten per Antippen. Mehrere nummerierte Teilaufgaben lassen sich auf eigene Aufgaben verteilen. Im Spaltenkopf erscheint die Aufgabenstellung beim Darüberfahren.
15.01: Klausuren und Klassenarbeiten: Der Kurzname im Spaltenkopf wird aus dem Operator der Aufgabenstellung gebildet (z. B. „1. Beschreibung“, „2. Analyse“, „3. Beurteilung“); ältere automatisch gekürzte Namen werden umgestellt. Versionsanzeige: letzte Ziffer auf gleicher Linie.
15.02: Klausuren und Klassenarbeiten: „Beurteilen“ wird im Spaltenkopf zu „Sachurteil“, „Stellung nehmen“ und „bewerten“ zu „Werturteil“; „gegenüberstellen“ wird erkannt. Bereits automatisch benannte Aufgaben werden umgestellt.
15.03: Klausuren und Klassenarbeiten: Aufgabenkarten kompakter (Aufgabe volle Breite, darunter Gewicht und Minus), „+ Aufgabe“ wieder quadratisch, Auswahlpfeil mit Abstand zum Rand. Gewichte im eingefügten Text („(25 %)“, „20 BE“, „12 Punkte“) werden ins Gewichtsfeld übernommen und aus der Aufgabenstellung entfernt.
15.04: Klausuren und Klassenarbeiten: Der Fortschritt erkennt, ob aufgabenweise korrigiert wird, und zeigt dann den Stand der aktuellen Aufgabe (z. B. „1. Beschreibung · 6 / 22“) mit einer Übersicht aller Aufgaben.
15.05: Nach einem Update blendet die letzte Ziffer der Versionsnummer im Kopf langsam aus.
15.06: Notenpunkte 0–15: Eine eindeutige Eingabe (0, 2–9, 10–15) wird sofort übernommen wie mit Enter; nach einer 1 wartet die App auf eine mögliche zweite Ziffer.
15.07: Live-Notenspiegel: Bei aufgabenweiser Korrektur zeigt er nur die Ergebnisse der aktuell korrigierten Aufgabe (z. B. „nur 1. Beschreibung“).
15.08: Klausuren und Klassenarbeiten: Das Gewichtsfeld der Aufgaben ist nur noch so breit wie zwei Ziffern, die Zahl steht in der Mitte.
15.09: Klausuren und Klassenarbeiten: Aufgaben mit Aufgabenstellung zeigen den Text ohne Symbol und nutzen die ganze Breite.
15.10: Noten: Passt die Kopfzeile über der Tabelle nicht in eine Zeile (z. B. iPad), steht der Titel oben und darunter Ansicht und Funktionen nebeneinander.
15.11: Schülerübersicht: Im Reiter „Name“ steht hinter jedem Namen der aktuelle Notenstand (Sek I mit Tendenz oder Zwischenstufe, Oberstufe mit einer Nachkommastelle, farbig und schraffiert wie im Hauptfenster), im Reiter „Fehltage“ die Fehltage. „Mein Stand“ heißt jetzt „Leistungsstand“ und zeigt alle Einzelnoten der mündlichen Mitarbeit. Der Fortschrittsbalken bleibt beim Scrollen knapp unter dem oberen Rand.
15.12: Schülerübersicht: oben nur Symbole (Bearbeiten, Geschlecht, Fächer vergleichen, Notenbesprechung); Drucken öffnet ein Menü – Leistungsstand für die ausgewählte Person, für alle oder die Übersicht wie angezeigt. Oberstufe: SoMi-Durchschnitt in Punkten, Klausuraufgaben in der richtigen Farbe. Fortschrittsbalken bleibt 19 px unter dem Rand stehen.
15.13: Schülerübersicht und Notenkarten: Die Teilergebnisse einer Klausur oder Klassenarbeit heißen jetzt „Aufg. 1“, „Aufg. 2“ … statt „Aufgab.“.
15.14: Kopfzeile: Passt sie nicht in die Breite (z. B. aufgeklapptes iPhone Duo), werden der Dreifachschalter und danach die Knöpfe rechts nur so weit schmaler wie nötig – im Querformat ist so auch der Titel wieder ganz zu sehen.
15.15: Mündliche Mitarbeit: Im Kopf jedes Termins steht die Bezeichnung oben, darunter das Datum, dann das schmalere Prozentfeld mit dem Minus daneben. Tests: Der Knopf „Schülerübersicht“ steht auf dem iPad hochkant wieder rechts bei den anderen Knöpfen.
15.16: Tabellenkopf bei Mündlicher Mitarbeit und Tests: alle Zeilen mittig über der Spalte – Name bzw. Bezeichnung oben, darunter das Datum, dann das schmale Prozentfeld mit dem Minus daneben (auch in Tests mit „Öffnen“). Behebt den verrutschten Test-Kopf aus 15.15.
15.17: Mündliche Mitarbeit und Tests: Der Hinweis „Leere Termine/Tests werden … nicht mitgerechnet“ steht jetzt unter der Tabelle (wie bei der Klassenarbeit) – die Tabelle rückt nach oben.
15.18: Live-Notenspiegel: Er erscheint nur noch auf der Seite, auf der er eingeschaltet wurde (je Fach, Lerngruppe und Seite), nicht mehr auf allen Seiten.
15.19: Leere Eingabefelder heißen genauer: „Notenpunkte“, wenn Notenpunkte direkt eingetragen werden, und „Rohpunkte“ bei Berechnungsseiten (statt „Punkte“). Platzhalter sind immer hellgrau.
15.20: „Unterschrift fehlt“ (Heute und Glocke): Aufgeführt werden nur noch Noten 5 und 6, in der Oberstufe 03 Punkte und weniger.
15.21: Navigation: „＋ Klasse“ und „＋ Aus Listen“ sind zu „＋ Klasse ▾“ zusammengefasst – im Menü „Neue Klasse“ oder „Aus Klassen-/Kurslisten“.
15.22: Navigation: Plus-Knöpfe zeigen nur noch „＋“ (Name beim Darüberfahren). Fenster der Plus-Knöpfe und der Zahnräder öffnen am iPad/iPhone ohne Tastatur; nach dem Entfernen springt sie nicht mehr auf. Halbjahre-Fenster: Datumsfeld bleibt im Rahmen. Drucker in Schülerübersicht und Vokabeltest ohne Pfeil.
15.23: Navigation: Die Plus-Knöpfe sind quadratisch.
15.24: Elternsprechtag: Seitenleiste mit Uhrzeit und Namen; rechts nur der gewählte Termin mit den Notenkacheln wie in der Schülerübersicht (‹ › oder Pfeiltasten). Notenkarten (iPhone, Sitzplan): im 2. Quartal oben die Halbjahresnote; Tendenzen jetzt aus den genauen Werten – wie in der Schülerübersicht.
15.25: Elternsprechtag: Die Pfeile zum Zurück- und Weiterblättern sitzen mittig im Knopf.
15.26: Notenbesprechung und Schülerübersicht: „−−“ und „−−−“ mit gleichem Abstand wie „++“; Aufräumen: ungenutzte Darstellungsregeln entfernt
15.27: Sitzplan: Ansicht „Ø mündliche Mitarbeit“ (Durchschnittsnote am Platz) ersetzt „Stand der Lerneinheit“
15.28: Notenbesprechung: große Note oben blasser, solange sie nur errechnet ist (wie am iPhone), Schrift immer dunkel; iPhone: „Halbjahr“ im Schalter Q1/Q2/Halbjahr mittig
15.29: Elternsprechtag öffnet den passenden Tag (heute bzw. den nächsten) und dort den laufenden bzw. nächsten Termin
15.30: Rückgängig: Verlauf (↶ gedrückt halten) springt mehrere Schritte zurück; Schritte brauchen viel weniger Speicher, Seitenwechsel zählen nicht mehr
15.31: Excel-Backup: Reiter nach Jahrgang sortiert (Oberstufenkurse wie EK1e28 ans Ende); gleiche Klasse in mehreren Fächern mit Fachkürzel, z. B. 8d (Ek)
15.32: Excel-Backup: nur noch die Namensspalte ist fixiert – Kopfzeilen scrollen einheitlich mit
15.33: Neues Navigationsmenü: Zeilen mit Überschrift (Fach, Klasse, Halbjahr, Quartal, Seite), flache graue Leisten, Auswahl dunkelblau, Plus und Zahnrad rechts – auch am iPhone
15.34: Symbolleiste oben neu: eine weiße Leiste mit Gruppen, Zähler und Klassen als Pille über dem Symbol, Backup als Menü (Jetzt sichern, Wiederherstellen, alle Optionen); Bereichsumschalter mit dunkelblauer Auswahl
15.35: Backup: die Auswahl bei „Wiederherstellen …“ öffnet sich jetzt unter dem Backup-Knopf statt oben links
15.36: Einheitliche Schalter: graue Leiste, Auswahl dunkelblau (z. B. Elternsprechtag-Tage, Name/Fehltage, A–Z, Sitzplan-Reiter, iPhone Q1/Q2/Halbjahr); Sitzplan/Unterricht/Noten so hoch wie die Symbolleiste
15.37: Navigationsmenü: Zeilen enger; iPhone: Knopf „Elternsprechtag“ vor dem Termin weiß, am Tag selbst dunkelblau
15.38: Auswahlfelder: einheitlicher Pfeil mit Abstand zum Rand (auch am iPad), z. B. bei „Gespeicherte Sitzpläne“
15.39: Navigationsmenü: „⋯“ statt Zahnrad; Plus und ⋯ erscheinen am Mac nur in der Zeile unter der Maus (iPad: immer sichtbar)
15.40: Fenster „… umbenennen/bearbeiten“ neu: gemeinsame Liste, rotes ⊖ rechts (Mac beim Darüberfahren), „⋯“ statt Zahnrad, „＋ … hinzufügen“ direkt im Fenster
15.41: Übersetzungs-Trainer in Teilen: Text schrittweise übersetzen und abgeben (nächster Teil nach der Abgabe), Zusatzübungen je Teil (Vokabeln, Satzanschluss, i-Deklination, Formen, Lückensatz); Übersetzungstexte auch über Backup › Datei auswählen laden
15.42: Backup › Wiederherstellen: kürzere Beschreibung bei „Datei auswählen …“, Menü schmaler
15.43: Sitzplan, Ansicht „Ø mündliche Mitarbeit“: in Oberstufenkursen Klassenschnitt und Werte in Notenpunkten
15.44: Symbolleiste neu gruppiert: Hilfe | Pinnwand · Glocke | Kalender · Stunde jetzt · zuletzt | Datenschutz · Rückgängig | Backup
15.45: Vokabeltest-PDF: Hinweis „Automatisch ausgewertet, von der Lehrkraft kontrolliert.“
15.46: Sitzplan: rotes „HA 3.“/„HA 5.“-Schild bei der 3. und 5. fehlenden Hausaufgabe – Klick öffnet den Elternbrief
15.47: IServ-Elternbrief: Brieftext wird beim Öffnen von IServ automatisch kopiert – dort nur ⌘V
15.48: Elternbrief: IServ öffnet sich zuverlässig (echter Link), Text wird dabei kopiert; ✕ oben rechts statt „Zurück“
15.49: Sitzplan: Rechtsklick/lange drücken auf Schüler – Tabu-Partner wählen, fester Platz, Brille (beim Verteilen vorne), Schülerprofil
15.50: „Heute“: ‹ › blättert durch die Schultage; Schüler-Menü im Sitzplan zeigt den ganzen Namen
15.51: IServ-Elternbrief im Splitscreen: IServ rechts als eigenes Fenster, App links
15.52: Sitzplan: HA-Schild über dem Rahmen, Noten-Pille darunter; IServ-Kopierknöpfe zuverlässig in der Chrome-Web-App
15.53: Elternbrief: Kopierknöpfe sofort sichtbar, blauer Knopf kopiert nur den IServ-Link
15.54: „Heute“ › Zurückgeben: Knopf „Erledigt“, Freigeben zählt automatisch; Ergebnis-Fenster mit ✕ und Esc; ✕-Knöpfe einheitlich (allein rund, in Knopfreihen eckig)
15.55: Backup-Knopf zeigt nach „Jetzt sichern“ und nach der automatischen Sicherung kurz „Gesichert ✓“
15.56: Sitzplan: Anker-Pille für feste Plätze (auch im Rechtsklick-Menü)
15.57: „Erledigt“ einheitlich als Haken-Knopf; „Unterschriften fehlen“ lässt sich als erledigt markieren
15.58: Nachschreiber in „Abgaben“ farbig mit Datum; gelöschte iPad-Tests werden per Backup auch auf anderen Geräten entfernt; Plus und ⋯ in der Navigation wieder dauerhaft sichtbar
15.59: iPad-Tests mit Schreibdatum (vorbelegt: nächste Stunde); Anzeige in „Heute“ und in den Erinnerungen
15.60: Test-Menü in Noten wie im Unterricht gruppiert; Schalter „Verteilung | Paare | Tabu | Feste Plätze“ so hoch wie der Kopf-Schalter
15.61: Hinweis zu Stundenbeginn, wenn in dieser Stunde ein iPad-Test geschrieben wird (Test öffnen · Später · ✕)
15.62: Pfeiltasten ← → blättern überall, wo es Vor-/Zurück-Knöpfe gibt (Tage, Stunden, Termine …)
15.63: Üben: Vokabelzettel-Lerneinheit (Angaben + Bedeutungen ausfüllen, Karteikarten, Abfrage, Selbsttest); Übersetzungs-Trainer: Weiter bei Grammatik-Beispielen im Teil-Modus repariert
15.64: Vokabelzettel (.cmueben) laden – erscheinen unten in der zugehörigen Lektion mit Ansehen, Link senden und Entfernen
15.65: iPad-Tests als Datei: Test und Ergebnis lassen sich als .cmtest/.cmergebnis speichern oder per AirDrop senden (z. B. für IServ-Aufgaben). Die Schüler öffnen sie im Lernordner mit „Datei öffnen“ und wählen ihren Namen wie bisher. Der Link bleibt als Option für iPads ohne Lernordner.
15.66: Vokabelzettel: Abfrage prüft wieder, Rückmeldung zeigt je Bedeutungsebene, was fehlt, und Bedeutungen werden auch ohne Komma erkannt. Gruppen-Rahmen im Test folgt der iPad-Tastatur. IServ-Abgaben lassen sich am Mac auch als von Safari entpackten Ordner laden (wählen oder hineinziehen).
15.67: iPad-Tests: Bedeutungen ohne Komma (z. B. „der die das“) zählen, wenn jedes Wort eine richtige Bedeutung ist. Abgabe-Ansicht: Kopf und Fuß bleiben stehen, nur die Tabelle scrollt, Spaltenüberschriften bleiben sichtbar.
15.68: iPad-Tests und Vokabelzettel: Bedeutungen ohne Komma werden in bekannte Bedeutungen zerlegt – auch mehrteilige (z. B. „Angst haben fürchten“), Synonyme und Tippfehler je Teil.
15.69: Übersetzungs-Trainer und Vokabelzettel-Abfrage: Bedeutungen ohne Komma werden erkannt (z. B. „Angst haben fürchten“), und „der, die, das“ zählt als eigene Bedeutung – Artikel fallen nur noch weg, wenn danach noch etwas übrig ist.
15.70: Interne Verbesserung: Die Bedeutungsprüfung für iPad-Tests, Vokabelzettel und Übersetzungs-Trainer liegt jetzt an einer gemeinsamen Stelle und wird bei jedem Update automatisch getestet. Die Bewertung bleibt unverändert.
15.71: Interne Verbesserung: ungenutzte Funktionen und tote Verweise entfernt. Für dich ändert sich nichts Sichtbares.
15.72: iPad-Tests mit IServ-Abgabe: Für Schüler mit Upload-Problemen steht nach der Abgabe eingeklappt „Probleme beim Hochladen?“ – Abgabe per AirDrop oder QR-Code. Neu: Handy als Abgaben-Scanner (Abgaben › „Mit dem Handy scannen …“), der alle gescannten Abgaben als eine Datei per AirDrop an den Mac schickt.
15.73: iPad-Tests: Ein Knopf „IServ-Abgaben laden …“ statt zwei – am Mac mit kleinem Menü für ZIP/Abgabe-Dateien oder den entpackten Ordner, am iPad direkt die Dateiauswahl.
15.74: iPad-Tests: Neue Fehleranalyse in der Auswertung – schwierigste Vokabeln zuerst, häufigste falsche Antworten, Fehlerarten, Gruppenvergleich, wer hatte was falsch (fürs Smartboard ausblendbar) und ein Übungszettel aus den schwierigsten Wörtern.
15.75: iPad-Tests: Eigener Reiter „Auswertung“ neben „Abgaben“ – oben Prüfen und Test anlegen (mit Hinweis auf fragliche Antworten), PDF-Export und Ergebnisse freigeben, darunter die Fehleranalyse. Der Reiter „Abgaben“ dient nur noch dem Einsammeln.
15.76: Fehleranalyse: Bei der Grundform steht nur noch der falsche Teil mit der erwarteten Form, z. B. „posui statt pōnō“ oder „pōnō fehlt“.
15.77: Fehleranalyse: Mauszeiger auf eine falsche Antwort (am iPad antippen) zeigt die Vornamen der Schüler, die sie gegeben haben – nicht bei „Namen ausblenden“.
15.78: iPad-Tests: Nachschreiber – im Reiter „Abgaben“ steht, wer noch fehlt. „Nachschreibtest erstellen …“ übernimmt alles vom Original-Test und lost neue Vokabeln derselben Lektion aus (ohne die schon abgefragten). Eine Person ohne Gruppen, ab zwei A/B fest zugeteilt; auf dem iPad stehen nur die Nachschreiber. Die Abgaben landen automatisch im Original-Test.
15.79: Fehleranalyse: nur Vornamen (bei gleichen Vornamen mit Anfangsbuchstabe des Nachnamens), Kachel-Text bleibt in der Kachel.
15.80: Übungszettel aus der Fehleranalyse jetzt in Stationen (frei wählbar): Lernen, Zuordnen, Grundform-Detektiv mit den echten Fehlern der Klasse, Schnellrunde und Abschluss-Check. Fehleranalyse: „4 von 13“ statt „4/13“, aufgeklappte Zeile bleibt markiert, kein Querscrollen. Notenspiegel bei Tests ohne Zwischenstufen.
15.81: Vokabel-Trainer (früher Übungszettel): öffnet direkt die Vorschau mit allen Stationen, oben „An die Klasse geben …“ mit Link kopieren, AirDrop oder QR-Code am Smartboard. Alleinstehende ✕ sind überall rund.
15.82: Menü ‚An die Klasse geben‘ schließt per zweitem Klick oder Klick daneben. Wiederholungs- und Lernvokabular üben jetzt als Trainer in Stationen mit Angaben-Detektiv; gewertet wird der Abschluss-Check.
15.83: ‚Ansehen‘ beim Lern- und Wiederholungsvokabular zeigt jetzt den Vokabel-Trainer in Stationen, mit dem Knopf ‚An die Klasse geben …‘ (Link, AirDrop, QR-Code am Smartboard).
15.84: Die Knöpfe zum Laden und Scannen der Abgaben stehen ohne Symbol in einer Reihe.
15.85: Lernvokabular: Haken ‚mit Übungsvokabeln‘ an der Kachel – dann sind die Übungsvokabeln beim Ansehen, Üben, Weitergeben und im gewerteten Abschluss-Check dabei.
15.86: Vokabel-Trainer aus der Fehleranalyse ist jetzt persönlich: Jeder wählt seinen Namen und übt die eigenen falschen Wörter. Wer alles richtig hatte oder fehlte, übt die schwierigsten Wörter der Klasse.
15.87: Persönlicher Vokabel-Trainer: mindestens 10 Wörter – zuerst die eigenen Fehlerwörter, dann die schwierigsten Wörter der Klasse.
15.88: Am Mac sind Knöpfe und Felder in Leisten und Seitenköpfen einheitlich 34 px hoch, Symbol-Knöpfe quadratisch – wie in der Kopfzeile.
15.89: Nachhilfe-Paket: neuer Knopf ‚Ansehen‘ – Lektion wählen und den Übersetzungs-Trainer so ansehen, wie der Schüler ihn bekommt.
15.90: Unterricht: auch dort sind alle Knöpfe am Mac 34 px hoch, Symbol-Knöpfe quadratisch.
15.91: Startbildschirm: in der Unterrichtszeit der Sitzplan der laufenden Klasse, beim ersten Mal je Stunde mit dem Blatt ‚Heute‘, sonst die zuletzt geöffnete Seite. IServ-Abgabe heißt jetzt ‚Abgabe Name – Test‘; hochgeladene Test-Dateien werden beim Einlesen gemeldet.
15.92: Blatt ‚Heute‘: Karte ‚Tests‘ listet alle iPad-Tests mit Datum; Namen unter ‚Nachschreiben‘ antippen öffnet den Nachschreibtest für alle, die ihn verpasst haben.
15.93: Hausaufgaben: nächste Stunde nur im gewählten Fach. Blatt ‚Heute‘: Hausaufgabe aus dem Sitzplan, Tests und Nachschreiben neueste oben mit Datum vorn, Auffällig zeigt 3 Schüler.
15.94: Das ✕ oben rechts in Fenstern bleibt beim Scrollen fest stehen – kein Wippen mehr am iPad.
15.95: Tipp auf eine Säule im Live-Notenspiegel zeigt am iPad nur die Namen; Fehleranalyse: Tipp auf ein Fehlerwort zeigt die Namen sofort; „nur für dich“ entfernt.
15.96: Live-Notenspiegel: Namen bleiben beim Tipp auf eine Säule an der Tippstelle stehen.
15.97: Backup: Bereich „Zusätzlich sichern“ mit Komplettsicherung und Übersicht; Briefkopf, Frühwarnung, Zufallsgruppen, „Mein Stand“-Texte und persönlicher Trainer jetzt im normalen Backup.
15.98: Abgabe eines Schülers: ✕ wieder oben rechts, Kopfzeile nicht mehr gestaucht.
15.99: Heute: „Zu dieser Stunde wechseln“ steht unten rechts.
16.00: Lernordner: eigener Eintrag je Übung, Fehler-Trainer im Lektionsordner, „Als Nächstes“, Lektionsstand, nur aktuelle Lektion offen, erledigt nach Abschluss-Check.
16.01: Unterricht: Knopf „Verteilen“ mit QR-Code, Link kopieren, Link/Datei per AirDrop, Datei speichern; Lernordner öffnet .cmuebung.
16.02: Tisch zuweisen: Anfangsbuchstaben tippen markiert den Namen, Eingabetaste weist zu.
16.03: Unterschriften ab Note 4; Abhaken direkt in der Notenliste der Klassenarbeiten (gemeinsam mit Heute und Glocke).
16.04: Unterricht: lange Titel in der Liste links überlappen nicht mehr (Mac).
16.05: Unterricht: Verteilen-Menü erscheint direkt am Knopf.
16.06: Unterricht: drei Knöpfe – Ansehen, Verteilen, Abgaben (mit Scannen); „Für Kollegen“ im Verteilen-Menü.
16.07: Unterricht: Plaketten „Pontes“ und „KI-generiert“; Training mit Verteilen; „Als Test“ bei Grammatik entfernt; Für Kollegen nicht mehr im ···-Menü.
16.08: Unterricht: Alternative Lateinarbeit mit Pontes-Plakette.
16.09: Abgaben: keine Fehlermeldung bei durchgeführten Übungen ohne Abgaben; Alternative Lateinarbeit mit Knopf „Abgaben“.
16.10: Alternative Lateinarbeit als Übungsklausur verteilen (Datei ohne Lösungen, im Lernordner unter der Lektion).
16.11: Vokabelzettel: Knopf „Entfernen“ mit Text; Alternative Lateinarbeit wieder „KI-generiert“.
16.12: Übersetzungs-Trainer verteilen; Unterschriften unter der Arbeit; Unterschriften im Backup; Gewicht im Spaltenkopf gerundet; Hilfe und Kurzanleitung aktualisiert.
1.613: Neues Versionsschema 1.NNN (1.613 setzt 16.12 fort); Update-Hinweis und Hilfe lesen beide Formate; Broschüre mit 30 + 10 Funktionen.
1.614: Lerneinheiten: nur noch Ansehen, Verteilen, Abgaben als Symbole; AirDrop im Menü Verteilen.
1.615: Kopfzeile: Kurzform 1.61 statt 1.6, nur die letzte Ziffer blendet aus.
1.616: Unterricht: alle Zeilen mit Symbol-Knöpfen; Drucken als Menü am Knopf; Farbgestaltung als Menü; Organisationsliste: Fenster an der Zelle; Unterschriften: Erledigt in der Glocke hakt nicht mehr ab.
1.617: Unterschriften als Option mit wählbarer Schwelle (Menü am Namenszug-Knopf), nicht mehr im Tabellenkopf; alte Häkchen einmalig entfernt.
1.618: Unterschriften je Klassenarbeit: Schwelle an der Arbeit, Knopf in der Ergebnis-Leiste zwischen Notenspiegel und Drucken.
1.619: Heute: Unterschriften-Stand, Knopf Zu dieser Stunde wechseln entfernt; Klassenarbeiten-Übersicht: Kopf wie bei Tests, Gewicht ab zwei Arbeiten, Plus-Feld quadratisch.
1.620: Unterricht: Symbol-Knöpfe in allen Fächern rechtsbündig und 34 × 34 wie in den Leisten.
1.621: Schulbuch-Zuordnung: Erdkunde (Diercke Praxis 5/6–9/10, Diercke Erdkunde 11) und Geschichte (Geschichte und Geschehen 1/2–5/6); Westermann-Pille vorbereitet.
1.622: Schulbuchzeile mit Verlagspille (Westermann, Klett); Hilfe: Kreuz auf Höhe des Suchfelds.
1.623: Ganze Lektion verteilen: alle Teile in einer Datei, Abschnitte wählbar; Lernordner ergänzt nur Fehlendes im Ordner der Lektion.
1.624: Knopf Ganze Lektion: kurze Beschriftung, Stil wie Lernkontrolle.
1.625: Heute: nachgereichte Hausaufgaben abhaken
1.626: Heute: Aufgabenstellung je Hausaufgaben-Kontrolle, nachtragbar
1.627: Lernordner: Lektionspaket holt Vorhandenes in den Lektionsordner
1.628: Lernordner: Lektionspaket ohne Doppelte, Sachinfo unter Latein; Vokabelzettel-Liste nur Ausgefülltes
1.629: Ganze Lektion: Lernpakete mit Buchübungen im Paket
1.630: Lernordner-Unterordner; Übersetzungs-Trainer: Sätze ohne Prädikat
1.631: Profil: verschickte Elternbriefe
1.632: Unterricht: Etikett nach Pontes
1.633: Hilfe: Etiketten Pontes / nach Pontes / KI-generiert
1.634: Backup laden: Ersetzen/Zusammenführen automatisch; automatische Tagesversion
1.635: Schulbuch Erdkunde 11: TERRA Einführungsphase (Klett)
1.636: Sitzplan-Druck ohne Anker- und Brillen-Pillen
1.637: Sitzplan-Druck: Ecke unten links vollständig
1.638: Sitzplan-Druck: Fehlende normal statt durchgestrichen
1.639: Tastaturkürzel, Ferien, Zeugnis-Check, Termine, Wochenrückblick, Backup-Prüfungen, Lernordner-Update
1.640: Meine Klassenarbeiten: planen, IServ-Import, Warnung bei fehlenden Arbeiten, Hinweis in Heute
1.641: Wochenansicht mit Ferien und Klassenarbeiten, Ferien Niedersachsen, Klassenarbeiten im Schuljahr-Menü
1.642: Stundenplan aus PDF/Untis übernehmen, Gilt ab, Vertretungen, Entfall, Verlegungen, Plus-/Minus-Konto
1.643: Drucken-Knöpfe nur als Symbol
1.644: Wochenstunden im Konto, Einrichten mit mehr Platz, Pfeiltasten in der Woche, Stundenplan-Hinweis, Korrekturen
1.645: Menüs schließen per Klick daneben, scrollbare Heute-Karten, Zeugnis-Check ins Schuljahr-Menü, Wochenrückblick im Stundenplan
1.646: Gehaltene Wochenstunden (inkl. Vertretungen, Entfall, Verlegungen), Konto neu gestaltet, scrollbare Konto-Liste
1.647: Stundenplan aus WebUntis-PDF (Doppelstunden, Zeiten), Konto mit Plus-Knopf, Halbjahressumme unter Stand, scrollbare Details
1.648: Konto schmaler, Details: nur Klassenliste scrollt, Bedienungsanleitung mit Stundenplan-Kapitel und Stichwortverzeichnis
1.649: Kontextmenüs schließen per Tipp daneben ohne Nebenwirkung und bleiben sichtbar, Drucken oben rechts in den Wochenstunden-Details, Bedienungsanleitung erweitert
1.650: Entfall wahlweise ohne Minusstunde (Wahl je Grund gemerkt), Punkteschnitt mit einer Nachkommastelle
1.651: Stunde gibt es erst ab …, Drucken mit Wochenwahl, Hochformat-Druck, Abweichungen rot/grün, Sortierung nach Klasse
1.652: Vertretung/Aufsicht in einer Stunde direkt bearbeiten
1.653: Raum bei Vertretung, Aufsicht und Entfall
1.654: Drucke hochkant (Stundenplan 2 Wochen je Seite, Querformat wählbar), laut Plan / tatsächlich gehalten, Enter speichert
1.655: Hilfe: Stundenplan und Konto, Klassenarbeiten planen, Elternsprechtag/Mein Stand/Organisation; Anleitungen und Broschüre aktualisiert
1.656: Sitzplan: Verteilen heißt jetzt Platzieren (Reiter Platzierung, Sitzordnung)
1.657: Schnellrunde: falsche Antworten zählen mit, Sperre nach Fehler, richtig/falsch/Quote
1.658: Stundenabrechnung einlesen (Untis, Halbjahresabrechnung) mit Abgleich, Verlauf Mehr-/Minderunterricht, Soll, Fahrten und Tagesexkursion
1.659: Verlauf: Soll je Schuljahr, breiteres Fenster, Einheit Halbjahreswochenstunden
1.660: ＋ in der Woche, SchiLf und Fortbildung, Reiter bei Einrichten, einheitliche Fenstergröße
1.661: Stundenplan-Fenster einheitlich 700 px, Einrichten kompakter, mehr Einstellungen im Backup
1.662: Konto: Schuljahre mit Abrechnungen in der Auswahl, Kurzinfo und Werte laut Abrechnung
1.663: Verlauf: Details je Halbjahr aufklappbar, Drucken (Übersicht oder mit Details)
1.664: Ferienwochen mit Tagesspalten, Jahreswechsel im Wochentitel, Datumsfelder auf dem iPad
1.665: Vorläufige Abrechnung im Aufbau der Schulabrechnung (druckbar), Untis-Rohdaten im Verlauf
1.666: Abrechnungen: „Alle Jahre“ im Konto, Details je Halbjahr direkt, Umbenennung von Verlauf
1.667: Konto „Alle Jahre“ im gleichen Aufbau wie Schuljahr
1.668: Konto: Plus grün, Minus rot; Fußzeile +/−; Details öffnen Alle Jahre
1.669: Konto als Kurve (Alle Jahre, Schuljahr, Halbjahr), weiße ＋-Knöpfe
1.670: Einrichten: Bereiche beim Öffnen eingeklappt, Raster sofort sichtbar
1.671: Konto: ＋ öffnet direkt Abrechnung einfügen; Alle Jahre ohne Daten fehlerfrei
1.672: Kurve: Ferien früherer Jahre, Achse auf Rasterlinien
1.673: Übersetzungs-Trainer: knappe Dateien ohne Absturz
1.674: Konto-Kurve vom ersten bis zum letzten Schultag
1.675: Konto: Doppelte zusammenfassen, Drucken mit Diagramm, kleinere Backups
1.676: Menü: „Früheres Schuljahr öffnen …“
1.677: Kurve: Kurzwochen hochgerechnet; Schuljahr-Menü schmaler
1.678: Drucken am iPad, PDF-Dateinamen, Legende
1.679: iPad-Web-App: Drucken als PDF mit Teilen-Menü
1.680: PDF-Titel am iPad; Achse Alle Jahre 23/24-1
1.681: Konto-Kurve: Kalenderwochen unter der Achse
1.682: Konto-Kurve: Monate als Klammer
1.683: Erinnerungen: Backup-Hinweis nur auf diesem Gerät
1.684: Konto: Räume eigener Klassen aus dem Stundenplan
1.685: Konto: Räume bei Verlegungen
1.686: iPhone: Konto unter Stundenplan (Tag | Konto) mit Stand, Kurve und allen Jahren
1.687: iPhone: Kurve aller Jahre zweizeilig beschriftet (Halbjahr, darunter Schuljahr)
1.688: Konto: Abgleich als Prüfliste (Schule hat recht / Ich habe recht / Geklärt, Rückfragen drucken), Erklärung, Lücken- und Länderhinweis
1.689: Lerneinheiten: auffällig ähnliche Abgaben, Bearbeitungszeit; Konto: Jahresübersicht drucken
1.690: Konto: Zwischenstand und Halbjahresübersicht drucken
1.691: Dein Name (Einrichten): auf Übersichten und Rückfragen, aus Abrechnungen übernommen, Warnung bei fremdem Namen
1.692: iPad: PDF-Vorschau in der App, Datei behält beim Sichern ihren Namen
1.693: iPad: beim Teilen keine zusätzliche Textdatei mehr
1.694: iPad: PDF-Vorschau mit Seitenrand
1.695: Alle Jahre drucken: Diagramm am Anfang, Abstand je Halbjahr, keine überlappenden Rohdaten
1.696: Eintrag: Plusstunde/Minusstunde ohne Vorzeichen
1.697: Druckmenüs Konto und Alle Jahre vereinheitlicht, Diagramm einzeln druckbar
1.698: Schülerübersicht: Notenstand je Fach in der Seitenleiste
1.699: Alle Jahre: Legende unter dem Diagramm
1.700: Woche: ohne Wort „Doppelstunde“ in den Kacheln
1.701: Lerneinheit: Knopf „Abgeben“ (Datei, AirDrop, QR) · Elternbrief mit Namen
1.702: Anderer Raum nur diesmal · Raum aus dem Stundenplan zuordnen · neue Sitzplan-Symbole
1.703: Räume aus dem Stundenplan ohne Rückfrage anlegen und beim Blättern wählen
1.704: Fenster schließen mit einem Tipp daneben (app-weit)
1.705: iPad/iPhone: keine Unschärfe unter der Statusleiste
1.706: Statusleiste: Kopfleiste verankert, App-Farbe wie Kopfleiste
1.707: Kopfleiste als App vom Home-Bildschirm enger
1.708: Fortschritt: Rand über dem Balken unscharf
1.709: Fortschritt: unscharfer Rand nur beim Kleben
1.710: Nach Updates suchen in der Farbgestaltung · Statusleiste im Dunkelmodus
1.711: Kopfzeilen-Symbol ohne Rand · weicher Hüpfer · Version und Updates im Farbgestaltungs-Menü
1.712: Nach Updates suchen: Kasten statt Unterstreichung
1.713: Kleinere Backups (komprimiert) · Strich-Symbole statt Emojis
1.714: Vorläufiger Notenspiegel bei aufgabenweiser Korrektur
1.715: PPP-Training (Latein) · Vokabelzettel-Test mit Hinweis auf Bedeutungsebenen und Autokorrektur
1.716: Passiv-Trainer · Rubrik Klassenarbeit · PPP-Training je Lektion · Raumwechsel sofort im Sitzplan
1.717: Passiv-Trainer: klarere Auswahl · Lesefehler -ūm in Vokabellisten korrigiert
1.718: Passiv-Trainer je Lektion (L15 Präsens/Imperfekt/Futur, L16 Perfekt/Plusquamperfekt)
1.719: Enter führt zur nächsten Aufgabe · Passiv-Trainer mit Geschlecht und Hinweis · kein Passiv intransitiver Verben
1.720: Lektion kompakt (L17) · Training i-Deklination und Satzanschluss · Abgeben als Datei, AirDrop oder QR
1.721: Einheitliche Symbole für Laden, Sichern und Teilen · Bearbeiten nur als Stift · Lektion kompakt mit Abgabe bei Bedarf
1.722: Eine weitere Aktion direkt als Symbol-Knopf statt ⋯ · Nach Updates suchen fett
1.723: Für Kollegen: Training L17 öffnet die L17-Übungen
1.724: Zeilen schmal: alle Schüler ohne Scrollen · Spalten-/Zeilen-Knöpfe aktiv orange mit 2 Strichen
1.725: Zeilen schmal: auch Kopfzeile und Durchschnittszeile schmal
1.726: Zeilen schmal: Ergebnis-Umschalter unter der Überschrift
1.727: Zeilen schmal: Tabelle füllt das Fenster, Fortschritt einzeilig, Live-Notenspiegel bündig
1.728: Zeilen schmal: gleicher Rand oben und unten, kein Verrutschen beim Scrollen
1.729: Aufgabenkarten über die ganze Breite · Zeilen schmal: Rand unten auch in Safari
1.730: Zeilen schmal: kein Nachrutschen beim Wischen; + Aufgabe quadratisch; Klausuren-Übersicht 34 px
1.731: Backup wiederherstellen: alter Stand überschreibt geladene Daten nicht mehr
1.732: Gummiband wie macOS: schnell zurückfedern, Schwung-Ende federt sofort zurück
1.733: Gummiband federt etwas langsamer zurück
1.734: Gummiband federt in ca. 0,6 s zurück
1.735: Stundenthema im Hausaufgaben-Fenster; Fächer einer Klasse getrennt (Datum, Hausaufgaben); Hilfe: Weitergeben
1.736: Sitzplan: Fachauswahl für Datum und Hausaufgaben greift jetzt
1.737: Uhr zeigt 30 Min. vorher die nächste Klasse; Ø Klausuren in Notenpunkten richtig gefärbt
1.738: Angaben-Detektiv: keine Klammer-Hinweise mehr als Antwort
1.739: Üben: Wendungen (z. B. pro/de + Abl.) im Stichwort; Abfrage-Prüfen repariert
1.740: Zuordnen: gleiche Bedeutungen getrennt; quod=weil-Bereinigung erweitert
1.741: Noten nach WebUntis: Kopieren-Knopf + Lesezeichen (untis.html)
1.742: Noten-Übertrag auch für iServ (Spaltenwahl); Knopf links neben Drucken
1.743: Noten kopieren (Untis/iServ): neues Symbol, Seite noten-eintragen.html
1.744: Leistenknöpfe einheitlich; Noten-eintragen-Fenster abgeschirmt, lädt Updates nach
1.745: Noten eintragen: Gestaltung in iServ, Textfeld wächst mit
1.746: Gummiband federt in ca. 0,7 s zurück
1.747: Kopfnoten (AV/SV) mit Vorschlag; Noten eintragen für ILE plus (mehrere Spalten)
1.748: Kopfnoten: Vorschläge grau in den Feldern, Spalte Mitarbeit; Gummiband 0,6 s
1.749: Kopfnoten nur in der Sek. I; Hinweis ILE plus-Fenster in Noten eintragen
1.750: Kopfnoten-Schalter mit neuem Symbol 1–6 / A–E
1.751: Kopfnoten: Vorschläge übernehmen (Zauberstab) und Noten kopieren als Symbole in der Leiste
1.752: Kopfnoten: Regeln für die Vorschläge einstellbar (Regler-Symbol)
1.753: Einstellungen einheitlich mit Regler-Symbol
1.754: Schneller: Klassenarbeiten-Zähler nur nach Änderungen, kein doppeltes Speichern
1.755: Kopfnoten-Regeln: kompakteres Fenster zum Scrollen, Anteil in Prozent, SV-Standard A–E; Auswahl nur A–E
1.756: Schneller: Schraffuren, Begriffe und Menü-Prüfung gebündelt, weniger Hintergrundarbeit
1.757: Gewichtung Q1 : Q2 für SoMi · Halbjahr (Knopf 1:1); Q1-Spalten in der Kompaktansicht grau
1.758: Q1 · Quartalsnote in der Quartalsübersicht fett
1.759: Quartalsübersicht übersichtlicher: Q1 einklappbar, Gruppenköpfe, kurze Beschriftungen, Ergebnisse kräftig, Halbjahr rechts fest
1.760: Quartalsübersicht: Halbjahresspalten bündig am Rand, Gruppenköpfe mittig, Klassenarbeit als KA
1.761: Quartalsübersicht: Gruppenköpfe an der schrägen Kopfleiste ausgerichtet
1.762: Quartalsübersicht: schräge Gruppenbänder mit durchgezogenen Kanten, digitale Lerneinheiten als Gruppe iPad
1.763: Quartalsübersicht: Doppelstrich Q1/Q2 bis oben, gleichmäßige Trennstriche
1.764: Quartalsübersicht: Gruppen farbig abwechselnd, HA und MA getrennt, Linien deckungsgleich
1.765: Quartalsübersicht: Striche, Kopfhöhe, iPad-Übungen
1.766: Quartalsübersicht: Q1-Chip +n/−n, mittige Köpfe
1.767: Halbjahresblock: SoMi Q1, SoMi Q2, SoMi Ø
1.768: Halbjahresblock: berechnete SoMi blass
1.769: Quartalsübersicht: Mündlich/Tests/iPad einklappbar
1.770: Schnellerer Start, Q2-Streifen mittelblau
1.771: Q2 ganz einklappbar, Q1 hellblau, Doppelstrich
1.772: Aufgabenkarten einzeilig, flacher Kopf
1.773: Bordeaux, kein Flackern, Live-Notenspiegel daneben
1.774: Rohwerte mit Komma, große Aufgabenkarten
1.775: Tabelle reicht bis zum Live-Notenspiegel
1.776: Wörterbuch Latein-Deutsch, Komma bei Rohwerten
1.777: Notengrenzen-Schieber mit halben Fehlern
1.778: Arbeiten ohne Kompaktansicht-Knopf, Kompaktansicht scrollbar
1.779: Platzhalter Rohpunkte ganz sichtbar
1.780: Q1-Knopf als Q1, Zahlen beim Einklappen richtig
1.781: Quartalsübersicht: Notenvorschlag, schmale Felder, vorläufig-Punkt
1.782: Menüleiste bleibt ruhig (Q1, Kopfnoten, Frühwarnung)
1.783: Vorläufige Σ-Werte blass statt Punkt
1.784: Notenspiegel als Säulen auf allen Übersichtsseiten, Schraffur-Umschalter, Bewertungszeichen nicht mehr blass
1.785: Notenspiegel-Schraffur auch im Datenschutzmodus
1.786: Neues App-Symbol, gleichmäßigere Abstände bei Klassenarbeiten
1.787: Speicheranzeige aufgeschlüsselt, App-Symbol wird zuverlässiger aktualisiert
1.788: Speicher: Bereich antippen zeigt die größten Einträge
1.789: Komplettsicherung nur mit Classroom-Manager-Daten, Speicher zeigt andere Apps getrennt
1.790: Bandbeschriftung exakt mittig
1.791: Statusleiste im Dunkelmodus auch nach Neuinstallation dunkel
1.792: Statusleisten-Farbe wird wirklich beim Start gesetzt
1.793: Dunkelmodus: Kopfleiste echt dunkel, damit iPadOS die Statusleiste dunkel färbt
1.794: Erscheinungsbild und Statusleiste ab dem ersten Bild richtig
1.795: Notenspiegel zeigt Namen auch im Datenschutzmodus, jetzt auch auf Übersichtsseiten
1.796: App-, Lernordner- und Fach-Symbole mit neuem Haken-Knopf
1.797: Handy-Karte: Ø mehrerer Klausuren in Notenpunkten
1.798: Überschrift in eigener Zeile, Leiste darunter: Ansicht links, Funktionen rechts; Anleitungen ergänzt
1.799: Halbjahresnote mit Sortierung A–Z / nach Note und Legende
1.800: Klassenarbeit: Tabelle nutzt die ganze Breite, am iPad hochkant schmaler
1.801: Navigationsmenü: umbrochene Leisten beginnen bündig
1.802: iPad/iPhone: Datumsfelder mittig wie in Chrome
1.803: Grammatik-Schwerpunkte bei Klassenarbeiten: Formen abhaken, Klassenquote
1.804: Grammatik-Schwerpunkte: gleich breite Spalten mit Abkürzungen, Karten neu angeordnet
1.805: Grammatik-Schwerpunkte: ＋ rechts neben der letzten Kartenreihe
1.806: Grammatik-Schwerpunkte: Auswertung je Form – wer hatte sie falsch
1.807: Fehleranalyse: optional per Knopf in der Menüleiste, Auswertung mit Vornamen
1.808: Fehleranalyse steht immer direkt unter den Aufgaben
1.809: Fehleranalyse-Knopf ausgeschaltet wie die übrigen Knöpfe
1.810: Formentest (Bestimmen und übersetzen); Notiz neben dem Namen auf allen Seiten
1.811: Formentest: Mischen; neues Notizfenster
1.812: Formentest: Individuell mit Lernstand, Pronomina, Mischen kombiniert, bessere Erkennung; ✕ in iPad-Test-Fenstern
1.813: Formentest: Mischen (markierte Merkmale dürfen sich ändern), Fenster ruhig, ohne Abbrechen
1.814: Formentest: Lernstand berücksichtigen, im Assistenten
1.815: Formentest im Assistenten Schritt für Schritt; Sitzplan-Spalte standardmäßig rechts
1.816: Formentest: Mischen beim Prüfen, Anzahl bei Texten; Fehleranalyse-Felder wie Notenfelder
1.817: Formentest: Anzahl stimmt; Fehleranalyse: Offenes blasser
1.818: Grammatiktest: Bestimmen, Übersetzen oder beides
1.819: aktuell und Testdatum untereinander; Grammatiktest ohne Abbrechen
1.820: Lernstand: auch Grammatiktests zählen
1.821: Individuelle Vokabel- und Grammatiktests mit Lernstand
1.822: Lernstand ausgegraut ohne Ergebnisse; alle Übersetzungen sichtbar
1.823: Grammatiktest bearbeiten; IServ-Abgabe als Standard
1.824: Bearbeiten-Knöpfe: Symbole mittig
1.825: Ø der Klassenarbeiten angetippt genau und gestrichelt
1.826: Notizen getrennt: Note und Klassenarbeit/Test
1.827: Fehleranalyse-Knopf: Punkt bei gespeicherten Einträgen
1.828: Fehleranalyse-Knopf auf dem iPad in voller Größe
1.829: Fehleranalyse: Plus hinter der letzten Karte
1.830: Übersetzungen mit Claude prüfen (Export/Import, Offline-Korrektur lernt)
1.831: Fehleranalyse der Übersetzung; Symbole wie in den Tests; ähnliche Abgaben eingeklappt
1.832: Gründliche Claude-Prüfung; Fehler je Schüler:in; Lösung per Tipp auf den Namen; Öffnen führt zur Auswertung
1.833: Test aus Fehlern; Fehleranalyse zeigt nur die Fehlerstelle
1.834: Test aus Fehlern: Satz einblendbar, Bedeutung aus dem Satz, auch ohne Übersetzung
1.835: Fehleranalyse: Schüler und Fehlerstellen einklappbar
1.836: Testseiten: Zeilen schmal repariert, einheitliche Knöpfe, Alle iPad-Tests, Entfernen in der Seitenleiste
1.837: Fehleranalyse mit Satznummer; Wendungen mit -wort; Perfekt Passiv als Zustand
1.838: Fehleranalyse in Reitern; Knopfleiste im Übersetzungs-Trainer umbricht
1.839: Noten eintragen: Prüfungsart KSA Sek. 1 und Bemerkung Klassenarbeit Nr. x automatisch
1.840: Umbenennen behält Noten, Warnung bei kleingeschriebenen Namen, Lesezeichen zeigt Stand
1.841: Umbenennen mit Sicherheitsnetz, fehlende Noten aus Backup ergänzen
1.842: Übersichten zeigen Noten nach dem Umbenennen sofort
1.843: KSA und Klassenarbeit Nr. bei allen Klassenarbeiten, Seitenleiste nach Umbenennen aktuell
1.844: Verspätung im Sitzplan mit automatischer Minutenberechnung
1.845: Notizen und Fehlzeiten im Profil, Notizen je Stunde, Verspätung per Kontextmenü
1.846: Legende in Schülerübersicht und Klassenarbeiten-Übersicht, Doch anwesend schließt Fenster
1.847: Alle iPad-Tests neben der Schülerübersicht, Legende in Tests und Ergebnis-Leiste
1.848: Noten kopieren: ohne Ergebnis keine 1 mehr
1.849: Verspätung direkt in der unteren Zeile des Bewertungsfensters
1.850: Nächste Stunde ab 18 Uhr, schmale Namensspalte, blasse Teilnoten
1.851: Uhr-Pille grau, Info-Knopf in der Übersicht rund
1.852: Gesamt statt Σ, berechnete Durchschnitte blass
1.853: Quartalsgrenze als dicker Strich
1.854: Notenvorschlag wieder sichtbar
1.855: Tabelle bleibt nach Enter stehen
1.856: Tabelle bleibt auch senkrecht stehen
1.857: Enter in der letzten Zeile beendet die Eingabe
1.858: Halbjahresnote ohne Neuaufbau der Seite
1.859: Halbjahresnoten für iServ kopieren
1.860: Eingetragene Noten in gleicher Schrift
1.861: Abgaben: ganzer Ordner auf einmal
1.862: Lerneinheiten: Abgaben-Ordner auf einmal
1.863: Abgaben einlesen mit Rückmeldung
1.864: Abgaben bei durchgeführten Einheiten einlesen
1.865: (übersprungen)
1.866: Uhr in Pausen, Zuordnen-Karten für mehrere Gruppen
1.867: Verwalten-Dialoge, schmalere Notenspalten
1.868: Minus im Verwalten-Dialog quadratisch
1.869: AV-Kachel im Sitzplan, --- per langem Druck
1.870: Hinweise zum Arbeits- und Sozialverhalten
1.871: Vorschau-Blase für ---, dunkleres Rot
1.872: Design-Prüfung: einheitliche Knöpfe, größere Tippflächen
1.873: Bereitschaft im Stundenplan
1.874: Nachschreibtermine, Klassenarbeit als Stundenthema
1.875: Klassenarbeit nachträglich bearbeiten (Format, Tendenzen)
1.876: Namen in Notentabellen vollständig
1.877: Fenster überarbeitet, Live-Notenspiegel daneben
1.878: Gewichtung Q1:Q2 ohne Schrägstrich, „:“ mittig
1.879: Jede Kommanote schraffiert, auch Halbjahr und Ergebnisse
1.880: Fehleranalyse blass, unvollständige Felder ohne Farbe
1.881: Nachschreiben im Wochenplan in den Stunden
1.882: Backup-Probe: fehlende Einträge ergänzt
1.883: Dunkler Modus: klare Notenfarben
1.884: Liste öffnen zeigt die richtige Klasse
1.885: Abläufe geprüft, Feiertage, kleine Korrekturen
1.886: Schnellerer Start der Notenverwaltung
1.887: Hilfe aktualisiert, bessere Lesbarkeit
1.888: Würfel ohne Zurücklegen, Design-Feinschliff
1.889: Stundenplan-Knöpfe quadratisch, Schülerübersicht schlank
1.890: Notenbesprechung mit Namensliste
1.891: Notenbesprechung mit Noten und Selbsteinschätzung, Semesterende 12/13
1.892: Breite Karte in der Notenbesprechung, großes Eingabefeld bei schmalen Zeilen
1.893: Eingabefeld bei schmalen Zeilen öffnet schneller
1.894: Zebrastreifen in den Notentabellen, Schatten am großen Feld
1.895: Namen eintippen markiert die Zeile, schlanker ＋-Knopf im Tabellenkopf
1.896: Fortschritt übersichtlicher
1.897: Name und Punkte in einem Rutsch eintippen
1.898: Kleinere Ecken bei schmalen Zeilen, Notiz-Symbol hinter dem Namen
1.899: Dark Mode: Klassenarbeitsfelder und iPhone-Leiste
1.900: Dark Mode: einheitliche Notenfarben, iPhone-Schülerübersicht passt
1.901: Druck aufgeräumt, Klassenarbeit-Fenster ohne Tendenzen-Schalter, PDF-Knopf repariert
1.902: Neues Fenster-Design im iPad-Stil für alle Fenster
1.903: Fenster-Design nachgebessert: Häkchen im Backup, mehr Luft, sichtbares Schließen
1.904: Aufgaben einzeln als Rohpunkte, Fehler oder Direkt bewerten
1.905: Dauerschleife auf Klassenarbeitsseiten behoben
1.906: Notenbesprechung je Quartal, Vorquartal blass zuschaltbar
1.907: Notenbesprechung mit Herleitungen, eigener und berechneter Quartalsnote
1.908: Notenbesprechung Q1 und Q2 nebeneinander, Herleitungen als Tabelle
1.909: Notenbesprechung: Teilnoten der Klassenarbeiten, Beschriftungen ausgeschrieben
1.910: Notenbesprechung: Teilnoten ohne Titel, Q1 normal
1.911: Notenbesprechung: Kopfnoten, Klassenarbeiten in Kästchen, Pfeil neben Fehltagen
1.912: Kopfnoten in der Notenbesprechung bei jedem Fach
1.913: Kopfnoten direkt wählen, Herleitung Halbjahr an richtiger Stelle
1.914: Klassenarbeit zählt wie eingestellt (2 | 2− | 2,3), Kopfnote per Pfeil übernehmen
1.915: Speicher sparen (gepackte Bereiche), Hinweis bei Speicherfehlern, Anheftungen zusammenführen
1.916: Live-Notenspiegel springt nicht mehr hin und her
1.917: Notenspiegel: Als Tendenzen (1+ … 6) und Wörterbuch-Rahmen
1.918: Notenspiegel: Schaltersymbole passen zur Beschriftung
1.919: Notenspiegel: Ansicht links, Als Noten/Tendenzen rechts
1.920: iPhone: mündliche Noten bei eingeschalteten Kopfnoten, Hinweis nennt fehlenden Bereich
1.921: iPhone: Kopfnoten-Ansicht aus, Noten sichtbar
1.922: Drucke korrigiert (KA-Übersicht, Notenspiegel, Hausaufgaben, Frühwarnung), Schülerübersicht ohne KA, Testnamen mit Quartal
1.923: 2. Halbjahr für mehrere Klassen anlegen (Q3/Q4), Vorschläge übernehmen, iPhone-Hänger behoben, SoMi-Schnitt Oberstufe
1.924: Oberstufe: Zwischenstufen als x,5 und wählbar, Notenbesprechung Q1 links
1.925: Notenbesprechung immer mit beiden Quartalen, Dezimalwert bei Zwischennoten
1.926: Sitzplan trägt im 2. Halbjahr richtig ein, Quartalsgrenzen aus den Ferien
1.927: Halbjahresnoten nur ganz (4− rot), Schuljahr aus berechneten Noten, Ganzjahresnote bei Epochalfächern, Dialoge
1.928: Abgewählte Lerngruppen beim 2. Halbjahr werden Epochalfach
1.929: Große Bildschirme (KA-Tabelle ungeteilt, Live-Notenspiegel automatisch), Design-Korrekturen
1.930: Notenbesprechung 2. Halbjahr (Q3/Q4, iPhone), KA-Tabelle iPad hochkant, Schuljahr-Namen
1.931: iPhone: Karten nach Neuladen, Klassen verwalten; Sitzplan schmale Fenster; lange Namen
1.932: iPhone: langer Klassenname mit „…“; sichtbarer Tastatur-Fokus
1.933: Epochal (2. Hj.) mit 2. Halbjahr, Klassen verwalten, Bedienungsanleitung
1.934: Epochal (2. Hj.): nur 2. Halbjahr sichtbar, fehlende Seiten ergänzt
1.935: Kopfnoten-Knöpfe als zusammenhängende Leiste
1.936: Ab 1. Februar Frage: 2. Halbjahr anlegen
1.937: Safari: Ergebnis-Tabellen nach dem Scrollen vollständig
1.938: Gesperrte Klausuren: Noten in Safari vollständig sichtbar
1.939: Dunkler Modus in Safari: Noten beim Scrollen sofort sichtbar
1.940: Dunkler Modus in Safari: Schraffur umschalten korrekt
1.941: Sprachrichtigkeit: Knopf RZG, Begründungssatz, Infotext
1.942: RZG blendet nur aus, Abzüge bleiben erhalten
1.943: Dunkler Modus: Abzug an der Endnote gut lesbar
1.944: Notenbesprechung: Warnung bei fehlendem Arbeitsverhalten
1.945: Selbsteinschätzung: Option „keine Angabe“ (k. A.)
1.946: Notenbesprechung: heute Abwesende durchgestrichen, Gewichtung Q1:Q2 im Halbjahresüberblick
1.947: Schülerübersicht in der Sitzplan-Leiste, Notenkarten öffnen Notenbesprechung, Namensklick im Noten-Manager
1.948: Notenkarten-Einzelansicht öffnet die Notenbesprechung
1.949: Seitenleiste: Klick in die Einzelansicht öffnet die Notenbesprechung, ✕ schließt ganz
1.950: Kompaktes Bewertungsfenster, Namen überall anklickbar, Sortierung nach Noten, runde Notiz-Sprechblase
1.951: Schülerübersicht: Fächervergleich entfernt
1.952: Notenkarten neben dem Sitzplan: kleinere Note neben dem Namen
1.953: Dunkler Modus: klare Notenfarben in Schülerübersicht, Notenbesprechung, Elternsprechtag
1.954: Dunkler Modus: Bewertungsfenster und Farbschalter; Notiz-Sprechblase bleibt
1.955: Dunkler Modus: App-Symbol oben links vollständig (iPad)
1.956: Aktive Knöpfe einheitlich orange (Fortschritt, Zuweisen, Perspektive, RZG)
1.957: Dunkler Modus: Ergebnis-Übersicht der Klassenarbeit mit klaren Farben, hellere Teilnoten
1.958: Namensklick auf Klassenarbeitsseiten, Tabellensymbol mit gleich breiten Spalten
1.959: iPad hochkant: Namensliste als Schublade, Listenknopf mit Pfeil, Ergebnis-Übersicht einspaltig
1.960: Zeugnis-Check: Fast fertig oben, Kopfnoten, eingetragene Halbjahresnoten
1.961: Schülerlisten: speichern, nach Jahrgang/Fach ansehen, Namenssuche, drucken
1.962: Schülerlisten: Klassenlisten-PDF direkt einlesen
1.963: Schülerlisten: mehrere PDFs auf einmal einlesen, Auswahl nach Abiturjahrgang
1.964: Schülerlisten: Jahrgang 11 nach Klassen, Kurse, Sonstige; Suchtreffer-Fix
1.965: Schülerlisten: gleiche Kurslisten einer Klasse zusammengefasst
1.966: Schülerlisten: Geschlecht in Kurslisten ergänzen
1.967: Schülerlisten im Backup
1.968: Zeugnis-Check: Namen öffnen die Notenbesprechung
1.969: Neuer Zeugnis-Check mit Notenbesprechung; Reihen rollen schmaler
1.970: Zeugnis-Check: nur Klassen des laufenden Halbjahres
1.971: 4- bei ILE plus: Kopie, Lesezeichen und Excel
1.972: Einträge zusammenführen; Kopieren-Symbol; Fächer erst ab ihrem Halbjahr
1.973: Halbjahresnote n. b. (nicht bewertbar)
1.974: Quartalsnote n. b.; Seitenleisten-Symbol
1.975: n. b. in der Namensliste
1.976: Halbjahresnote in der Namensliste; Noten eintragen: Prüfungsart korrigiert
1.977: Klassenwechsel behält die geöffnete Seite, auch die Klassenarbeit
1.978: Zeugnis-Check schneller; Wiederherstellen ohne Fehlalarm; Bedienungsanleitung ergänzt
1.979: Stundenplan: Stichtag gleich bei der ersten Änderung; Fahrten folgen dem Plan
1.980: Namenssuche in allen Notentabellen; Pfeil nach oben = aktuelle Woche
1.981: Umbenennen und Geräte-Abgleich sichern Halbjahresnoten und Kopfnoten; 2. Halbjahr; Rundung
1.982: Diagramm in der Schülerübersicht (Balken/Ring); Fachwechsel behält die Seite; Epochalfach erst ab dem 2. Halbjahr
1.983: Diagramm auch in der Notenbesprechung; neue Symbole für Balken und Ring
1.984: Gestaltung aus einem Guss: einheitliche Fenster, Dunkelmodus, iPhone
1.985: Schon übertragen? Änderungen nach dem Kopieren; Was brauche ich noch? im Diagramm; Anleitung nur beim ersten Mal
1.986: Umbau Schritt 1: Gestaltung geordnet, schnellerer Start
1.987: ✕ im Bewertungsfenster, Rahmen-Ansicht entfernt, Notenspiegel ohne Erklärtext, Umbau Schritt 2
1.988: Drucken mit ✕ und hellen Farben, zwei Leistungsstände je Seite, Fachkürzel im Zeugnis-Check, Umbau Schritt 3
1.989: Gruppen im Sitzplan zeigen (2er, 3er, 4er aus Sitznachbarn)
1.990: Gruppen im Sitzplan korrigiert, A–Z am iPhone markiert, Umbau Schritt 4 (Sitzplan)
1.991: Sitzplan-Druck mit halbem Abstand unter der Überschrift, Umbau Schritt 5 (Unterricht)
1.992: Umbenannte Personen behalten ihren Sitzplatz, Sitzplan-PDF am iPad richtig, Umbau Schritt 6 (Noten-Manager)
1.993: Gruppen als eigene Spalte im Sitzplan, mit Buchstaben, Gruppenpuzzle und Vollbild
1.994: Gruppen je Klasse gespeichert, Schalter Aus, Legende immer ganz im Bild
1.995: Gruppen ohne Buchstaben, Buchstaben nur im Puzzle
1.996: Sitzplan und Unterricht bleiben bei schlechtem Netz vollständig, weniger Speicher auf dem Gerät
1.997: Demo in der Hilfe: 14 Themen live in der App mit Beispieldaten
1.998: Einheitliche Farben, Schriftgrößen und Ecken
1.999: Fenster, Knöpfe und Umschalter aus einem Guss
2.000: Live-Notenspiegel ohne Leerraum, Gruppen bleiben bei Aus blass sichtbar, Sitzplan aufgeräumt
2.001: Notenspiegel-Knopf orange bei aktivem Live-Notenspiegel, Bereich Unterricht aufgeräumt
2.002: Hauptseite aufgeräumt
2.003: Noten aufgeräumt
2.004: Klassenarbeit im Diagramm antippen: Note, Punkte und Lage in der Klasse
2.005: Zur Klassenarbeit und zurück, Tendenz per Tipp
2.006: Rückweg aus der Klassenarbeit erscheint immer
2.007: Schülerlisten: Knöpfe wieder lesbar
2.008: Demo: Leiste oben, Rand scharf
2.009: Druckansicht am iPad und Legende korrigiert
2.010: Klassenarbeiten: ganze Note zählt, Tendenz per Tipp
2.011: Notengrenzen: alles in einer Zeile, Abstände korrigiert
2.012: Notengrenzen: ein Umschalter; Demo in den Farben der App
2.013: Halbe Punkte voreingestellt
2.014: Gruppen: Schalter, Spalten und klarere Bezeichnung
2.015: Zur Klassenarbeit mit Rückweg, Klasse in der Notenbesprechung, Gruppengrößen
2.016: Schulprofil für andere Schulen, Schalter bei den Gruppen
2.017: Schulprofil heißt jetzt Schulformate
2.018: Erster Start und Einrichtungs-Assistent
2.019: Notenfelder antippen: Einzelheiten zu jeder Note
2.020: Verlauf im Quartal in Notenfarben
2.021: Farbstreifen im Verlauf, Rückgängig im Sitzplan
2.022: Teilnoten antippen und mit der Klasse vergleichen
2.023: Verlauf der Klasse, einheitliche Knopfleisten
2.024: Korrektur beim Start, Namen in den Diagrammen
2.025: Mündliche Note im Verlauf, Korrekturen beim Drucken
2.026: Ein Drucklayout für alle Blätter
2.027: Verlauf auch für Tests
2.028: Sitzplan-Leiste aufgeräumt
2.029: Teilaufgaben im Vergleich, Diagramme am iPhone, Sitzplan-Druck
2.030: Notenbesprechung nur noch über den Knopf
2.031: Balken und Ring am iPhone
2.032: Diagramm in der Notenspalte neben dem Sitzplan
2.033: Farbgestaltung Schwarz, Notiz über Sprechblase
2.034: Farbgestaltung Schwarz korrigiert
2.035: Farben überall einheitlich
2.036: iPhone: Klassenwechsel im dunklen Modus, Teilaufgaben bei Klausuren
2.037: Tendenznote per Klick, Kopfnoten neben der Halbjahresnote
2.038: Probelauf vor den Zeugnissen, einzelne Noten neben dem Sitzplan
2.039: Leistungsstand für ILE, neue Farben Olive und Mokka
2.040: Zwischennoten im April, Elternbrief bei schwachen Klassenarbeiten
2.041: Ganzjahresnote, Elternbriefe auf der Seite der Klassenarbeit, Rechtsgrundlagen
2.042: Alle Einstellungen hinter dem Zahnrad, richtige Ziele beim Kopieren, kürzere Spaltenköpfe im Druck
2.043: Backup als Symbol, Gerätedaten in den Einstellungen, Demo mit 28 Themen
2.044: Rechtsgrundlagen mit §, Druck immer in Farbe, Demo mit mehr Inhalt, Regenbogen
2.045: Mac-App, Regenbogen-Rahmen auch am Drucker
2.046: Schneller auf iPad, iPhone und in der Mac-App
2.047: Automatische Sicherung lädt nichts mehr neu
2.048: Übrig gebliebene Seiten löschen, Regenbogen klarer und schneller
2.049: Hochscrollen ohne Hängenbleiben, Mac-App ruhiger und schneller
2.050: Kalender und Mitteilungen in der Mac-App, Klassenliste mit eigener Spaltenzahl
2.051: Mitteilungszeiten einstellbar, Demo mit Klassenvergleich, einheitlicher Regenbogen
2.052: Kurs aus mehreren Klassen, Konferenzübersicht, Schulbuch sichern, Tische umstellen
2.053: Demo mit Leistungsvergleich, Menü in der Bibliothek, Kopfzeile ohne Linie
2.054: Druckmenü im Zeugnis-Check, Beispielklassen fürs ganze Schuljahr, Demo mit Diagrammen
2.055: Klassenbuch mit Übernahme aus WebUntis, Klausuren & Abitur
2.056: Klassenbuch: Kurse aus WebUntis, Demo-Kachel; Sitzplan-Leisten mittig und ohne Sprung
2.057: Jg. 13: 4. Semester nur mit dem 3. Quartal, Notenspiegel bei Klausuren und Abitur, Klassenbuch: Stunde entfernen
2.058: Klassenbuch: Abwesende aus WebUntis; Abiturnoten für IServ kopieren; Suchfelder mit ✕; ganze farbige Rahmen
2.059: Klassenbuch-Import zuverlässiger, Abwesende in der Liste, epochale Klassen nur in ihrem Halbjahr
2.060: Demo mit 46 Themen: Stundenkonto, Kopfnoten, Noten übertragen, Elternsprechtag, Zeugnis-Check, Rechtsgrundlagen u. a.
2.061: Demo: zehn wichtigste Themen zuerst, Farbe und Hell/Dunkel wie in der App; Anleitungen: IServ statt QR-Code
2.062: Konferenzen: Terminplan einlesen, Zeugnis-Check nach Termin; Demo-Übersicht repariert
2.063: Konferenz: Klasse auf einen Blick; Sitzplan: Abstand über dem Hinweis
2.064: Konferenz: zur Halbjahresnote und zurück; epochale Klassen nur im eigenen Halbjahr
2.065: Dateien anderer Schulen durch Antippen lesen, Assistent, KI-Regel als Notlösung
2.066: Farbe Studio, Sitzplan in Breite und Höhe einpassen, Stundenplan anderer Schulen
2.067: Gewichtung in Prozent, Sitzplan-Regler nach dem Einpassen, Schulformate geordnet
2.068: Neues App-Symbol, Sitzplan eingepasst, Studio klarer, Kopfnoten und Druck korrigiert
2.069: App-Symbol ohne Zahl neu aufgeteilt, in Grün dunkler
2.070: App-Symbol cm in allen neun Farben
2.071: App-Symbol: neue Farben
2.072: Klassenbuch-Druck mit Abwesenden
2.073: Backup beim ersten Start laden
2.074: Sitzplan mit zwei Fingern vergrößern
2.075: Rechtliches zu Versäumtem, Rechtstexte aktualisieren
2.076: Rechtsgrundlagen mit Seitenmenü
2.077: Neuer Hausaufgabenerlass
2.078: Zoomen ohne Verschieben
2.079: App-Symbol mit mehr Luft
2.080: Nachschreibtermine aller Klassen, Prüfung nach dem Laden
2.081: Sitzplan: Größe ohne 1:1, schmale Karten
2.082: Klassenarbeiten-Übersicht mit neuen Knöpfen, Nachschreibtermine je Arbeit
2.083: Alle Notenspiegel auf einen Blick, Kopfnoten in den Rechtsgrundlagen
2.084: Notenspiegel-Übersicht sortieren, alle Noten aus dem Notenspiegel
2.085: Notenspiegel-Übersicht mit Mitarbeit, Namen bei den Teilaufgaben
2.086: Mitarbeit in einem Notenspiegel, Punktediagramm überall
2.087: Mitarbeit: Verlauf als Kurven unter dem Notenspiegel
2.088: Noten-Manager schneller, Notenschlüssel des Fachs gilt überall, Zurückgegebenes behält seine Noten
2.089: Notenspiegel in einer Zeile, Zwischennoten im April im Überblick, „Manuell“ bleibt erhalten
2.090: Punktediagramm: auch die Gesamtnote mit Schnitt und Zahl der schwachen Noten
2.091: 2. Halbjahr: beide Halbjahre in Schülerübersicht und Notenbesprechung, Quartal je Klasse nach Datum, schneller geöffnet
2.092: Kopfnoten in den Farben der Noten, Konferenz führt zur Schülerübersicht, Konferenztermine drucken, schnellerer Start
2.093: Sitzplan steht am Mac beim Öffnen bei 100 %, neues Symbol für Tischanordnung speichern
2.094: Bereiche in den Einstellungen ein- und ausschalten, Latein-Tests und Pontes-Bibliothek ohne Unterrichts-Manager
2.095: Zurück und Weiter oben, Kacheln beim Anlegen von Tests und Arbeiten, Live-Notenspiegel rechts oder oben, Lernordner einrichten
2.096: Backups laden ohne Nachfrage und ohne Verluste, Pontes-Bibliothek ansehen und berichtigen, Noten eintragen mit eindeutigen Namen, Sprachrichtigkeit schmaler
2.097: Vokabular bearbeiten auf Knopfdruck, Konferenzübersicht mit 2− und 2-3, Diskette im Sitzplan
2.098: Schieber am Seitenmenü des Sitzplans sitzt immer im Spalt
2.099: Lerneinheiten passen auf jedes Gerät, Aufgaben zu AFB I, Abgaben fremder Klassen mit Rückfrage, Hilfe und Anleitung auf dem Stand der App
2.100: iPad hochkant, Warndreieck statt −−− bei der mündlichen Mitarbeit, Rückgängig über mehrere Schritte, Datenschutzmodus ohne Lücken
2.101: Interne Rechnung bei Tests, 30-%-Regel in den Notengrenzen, Notenspiegel in Prozent, größerer Live-Notenspiegel, Quartalsnoten hochkant
2.102: Notenspiegel: jede Person ein Punkt (Tests, Klassenarbeiten, Klausuren, Live-Notenspiegel), Punkte über dem Schieber der Notengrenzen, Tests in Prozent in der Schülerübersicht, neues Zeichen f und Haken, zügig bewerten
2.103: Zu viele 5 und 6 rot und mit Knopf in allen Notenspiegeln, Live-Notenspiegel in den Notengrenzen immer da und mit Durchschnitt, Regel für die ganze Arbeit, Durchschnitt in Punkten und Fehlern, Konferenz: Wischen und Pfeiltasten
2.104: iPad drehen: Konferenzansicht und offene Fenster passen sich jedes Mal an
2.105: Auf 30 % anpassen zeigt immer sofort die Vorschau mit den neuesten Ergebnissen
2.106: Notengrenzen: Schieber bleibt nach dem Eintragen und in der Vorschau über der Tabelle, Vorschau hochkant einzeilig, Demo angepasst
2.107: Einstellungen › Schuljahr: einrichten, abschließen und Halbjahre an einer Stelle, Meldung nach jedem Speichern, Kopfzeile auf kleineren iPads einzeilig
2.108: Dateien am iPad und iPhone über das Teilen-Menü sichern, Excel-Dateien mit richtiger Endung
2.109: 30-%-Regel: Aufgaben auswählen, mit Notenspiegel je Aufgabe; Vorschau auch in der Punktetabelle; App-Symbol in HTML-Dateien
2.110: Ganze App oder die Noten eines Quartals oder Halbjahrs sperren; zurückgegebene Arbeiten ohne Lücke; Meldungen am iPhone über die ganze Breite
2.111: Übungen und Tests über IServ geben: Link und Datei nebeneinander, mit fertiger Nachricht an die Klasse; Erinnerung ans Schulrecht zum neuen Schuljahr; Gruppen A und B in iPad-Tests wieder farbig; mehr Abstand im Live-Notenspiegel
2.112: Leistungsstand mit Teilaufgaben; Abzug für Sprachrichtigkeit auch in Schülerübersicht, Zeugnis-Check, Excel und Leistungsstand; PDF am iPad mit Schrift auf der richtigen Höhe
2.113: Noten öffnen schneller; Export neu angelegter Fächer mit den richtigen Seiten; Unterrichts-Manager vollständig im Ordner unterricht/, die App lässt sich ohne ihn bauen; Lerneinheit ein zweites Mal in die Noten: vorhandene Spalte aktualisieren; Hinweis am Feld bei zu vielen Punkten, Noten mit Tendenz bei „Note direkt“ in Klassenarbeiten; genau auf der Notengrenze gilt die bessere Note, alte Noten bleiben; Klassenarbeiten ohne Datum gelten mit Ergebnissen nicht mehr als geplant; Tests entstehen nicht mehr in einem gesperrten Quartal; Zeugnisnoten lassen sich auch dann kopieren, wenn die Kopfnoten (A–E) beim Öffnen schon eingeschaltet sind; Rechtstexte zu versäumten Arbeiten klarer
2.114: Suche in der ganzen App (Lupe, ⌘F); Abhaken (Menü Schuljahr, am iPhone über der Klassenauswahl), auch Klassen ohne eigenen Unterricht, Namen kopieren; iPhone-Leiste mit Suche statt Unterricht, Bewerten quer, Notenspiegel mit Mitarbeit, Zeugnis und Überblick; eine Uhr statt zwei; Datenschutzmodus in jedem Fenster; Hilfe mit besserer Suche; Löschen nur mit Rückfrage
2.115: Abhaken in den Schülerlisten (Symbol links vom Drucker); Buchstaben und Zahlen am Sitzplan nur beim Umstellen und bei „Feste Plätze“, Plan dadurch größer und mittig; Gruppenrahmen sitzen auch im eingepassten Plan; Kopfleiste auf dem iPad bleibt beim Wechsel von Fenster zu Fenster scharf; Suche nach Kopfnoten (Stufen A bis E, Klasse, Person) und Rechtsgrundlagen, Bedeutung von A bis E auch in Hilfe und Bedienungsanleitung
2.116: Statusleiste auf dem iPad wieder in der Farbe der Kopfleiste, hell und dunkel; der Streifen über Fenstern liegt nur noch dort, wo Safari ihn braucht
2.117: Glocke und Fenster zählen gleich; Suche erklärt ihre Treffer, markiert die Zeile in den Einstellungen und findet unter „Rückgabe“ die offenen Klassenarbeiten; Statusleiste am iPad wechselt sofort zwischen hell und dunkel; Lupe links von der Nadel
2.118: iPad: nach dem Umschalten zwischen hell und dunkel lädt die App an derselben Stelle neu, damit auch die Statusleiste die Farbe wechselt
2.119: iPad: Die Kopfleiste verschwimmt nicht mehr, wenn die Suche oder ein anderes Fenster geschlossen wird
2.120: Die Suche zeigt einzelne Absätze der Rechtsgrundlagen mit §, auch zu Alltagswörtern; eine gesuchte Klasse führt in den Sitzplan oder in die Noten, und der Sitzplan wechselt sofort mit; am Mac öffnet der Plan mit 110 % oder so groß, dass die Knöpfe darunter zu sehen sind; Einstellungen der Kopfnoten nennen das Arbeitsverhalten
2.121: Schülerlisten: Beim Abhaken druckt der Drucker die geöffnete Liste mit den Haken, auf Wunsch mehrere Listen nebeneinander oder nur die offenen Namen
