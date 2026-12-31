+++
title = "Projekte"
description = "Software- und Forschungsprojekte von João Machado de Freitas."
+++

## Ausgewählte Projekte

{{< cards >}}

{{< card title="Verschleißprognose für die Stahlproduktion" meta="TU Graz mit RHI Magnesita · 2024–2025" summary="Prädiktive Überwachung des Verschleißes feuerfester Auskleidungen auf Basis begrenzter und heterogener Betriebsdaten. Konzeption der Experimente und Vergleich verschiedener Lernparadigmen, darunter überwachtes Lernen, Sequenzmodelle, Multiple Instance Learning und Meta-Learning." >}}
![Eine Stahlpfanne von oben, deren Auskleidung innen orange glüht](/images/projects/wear-photo.webp "Foto: <a href='https://commons.wikimedia.org/wiki/File:HKM116399.jpg'>Rainer Halama</a>, <a href='https://creativecommons.org/licenses/by-sa/3.0/deed.de'>CC BY-SA 3.0</a>, zugeschnitten")

![Eine Stahlpfanne im Schnitt: flüssiger Stahl, die Auskleidung ringsum und eine gestrichelte Linie, wo die Auskleidung vor dem Verschleiß war](/images/projects/wear-cover.svg)
{{< /card >}}

{{< card title="Regalplanung für den Lebensmittelhandel" meta="Bei Hitachi Consulting für dunnhumby (Tesco) · 2017–2018" summary="Optimierung von Regallayouts und Flächenzuteilung auf Basis von Warenkorbaffinitäten und Absatzmengen. Weiterentwicklung der Lösung vom Prototyp zur Produktionsreife in einem gemeinsamen Team in Lissabon und London sowie Abstimmung der Empfehlungen auf die physischen Gegebenheiten am Regal." >}}
![Ein Regal mit Flaschen, Gläsern und Schachteln, jede Produktgruppe in einer eigenen Farbe](/images/projects/shelf-cover.svg)
{{< /card >}}

{{< card title="Bestandsanalyse für den Modehandel" meta="Know-Center · 2016–2017" summary="Analyse der Bestandsperformance auf Basis von Millionen per RFID erfasster Artikelbewegungen. Definition der Ausreißerkriterien gemeinsam mit dem Kunden, Vergleich der Artikel über ähnliche Filialen hinweg und Ableitung von Empfehlungen für Warennachschub und Nachbestellung." >}}
![Eine Kleiderstange mit T-Shirts, jedes mit RFID-Etikett, eines davon in Orange](/images/projects/inventory-cover.svg)
{{< /card >}}

{{< /cards >}}

## 2015–2019

{{< cards >}}

{{< card title="Software zur Analyse von Zellbildern" meta="Universität Lissabon · 2018–2019" summary="Desktop-Software zur Erkennung von Zellen in Mikroskopiebildern und zur Quantifizierung ihrer räumlichen Anordnung. Portierung der Oberfläche von MATLAB nach Python und Erweiterung des Funktionsumfangs." >}}
![Mikroskopiebild von Zellen mit einem darübergelegten Netzwerk aus roten Punkten und gestrichelten Linien](/images/projects/cells-network.webp)

---

Segmentierung von Zellkernen und Aufbau eines Netzwerks benachbarter Zellen, mit manueller Korrektur der Ergebnisse und Zuordnung der Zellzyklusphasen.

---

![Mikroskopiebild von Zellen links einer diagonalen Linie, rechts davon ihre Kerne als einzelne farbige Flächen](/images/projects/cells-segmentation.webp "Mikroskopiebild und segmentierte Zellkerne")

![Ein Bildausschnitt mit roten und grünen Zellkernen in drei diagonalen Streifen: blass, klarer und als weiße Flächen auf dunklem Grund](/images/projects/cells-contrast.webp "Originalbild, Kontrastverstärkung und Segmentierungsmaske")

![Desktop-Fenster mit umrandeten Zellkernen auf einem Mikroskopiebild](/images/projects/cells-editing.webp "Manuelle Korrektur der erkannten Zellkerne (Auswahl in Gelb)")

![Desktop-Fenster mit Zellen, die durch gestrichelte Linien verbunden sind](/images/projects/cells-interface.webp "Netzwerk benachbarter Zellen")

![Fenster mit einem vergrößerten Zellkern und einer Schaltfläche je Zellzyklusphase](/images/projects/cells-labeller.webp "Zuordnung der Zellzyklusphasen")
{{< /card >}}

{{< card title="Klassifikation der Brustdichte aus Tomosynthesen" meta="Universität Lissabon · 2018–2019" summary="Projekt mit dem Ziel der automatischen Klassifikation der Brustdichte aus Tomosynthesebildern (3D-Röntgen) mittels unüberwachten Lernens und Bildverarbeitung." >}}
![Eine Brustaufnahme in drei diagonalen Streifen: das Original, verzweigte Strukturen in Weiß und farbige Bereiche](/images/projects/tomosynthesis-steps.webp "Originalaufnahme, Milchgänge und automatisch gruppierte Gewebebereiche")

---

Bildverbesserung, Zusammenfassung von 3D-Bildern und Gruppierung ähnlicher Gewebebereiche.

---

![Ausschnitt einer Brustaufnahme neben demselben Ausschnitt nach der Filterung, in dem Milchgänge und Fasern deutlicher hervortreten](/images/projects/tomosynthesis-vessels.webp "Vor und nach der Gefäßverstärkung (Vessel Enhancement)")

![Dieselbe Brustaufnahme viermal: Original, Perona-Malik, Kohärenzverstärkung und Gefäßverstärkung](/images/projects/tomosynthesis-filters.webp "Originalaufnahme und die drei Filter")
{{< /card >}}

{{< card title="Bewegungstracking bei Mäusen" meta="Champalimaud Foundation · 2015–2016" summary="Videobasierte Analyse der Fortbewegung von Mäusen für die neurowissenschaftliche Forschung. Entwicklung des Schwanztrackings und der automatischen Erkennung von Trackingfehlern zur Reduzierung des manuellen Aufwands." >}}
![Seiten- und Unteransicht einer laufenden Maus, mit einer Kette roter Punkte entlang des Schwanzes und einem farbigen Punkt auf jeder Pfote](/images/projects/tail-cover.mp4)

![Schwingendes Signal mit regelmäßigen Abschnitten in Blau und unregelmäßigen in Rot](/images/projects/failure-cover.webp)

---

**Schwanztracking.** Messung der Schwanzbewegung aus Seiten- und Unteransichten im Video.

**Fehlererkennung.** Automatische Trennung zuverlässiger Gangzyklen von Trackingfehlern zur Verbesserung der Datenqualität für die Analyse.

---

![Video des verfolgten Schwanzes in Seiten- und Unteransicht, während eine Maus läuft](/images/projects/tail-tracking.mp4 "1. Schwanztracking in Seiten- und Unteransicht")

![Fenster mit dem Video einer laufenden Maus über einem Diagramm ihrer Pfotenpositionen im Zeitverlauf](/images/projects/failure-interface.webp "2. Auswahl der Aufnahmen und Markierung der Gangphasen")

![Streudiagramm zweier Cluster im Raum der Hauptkomponenten und die Zyklen jedes Clusters](/images/projects/failure-clusters.webp "3. Regelmäßige Zyklen (blau) und Trackingfehler (rot)")
{{< /card >}}

{{< card title="Therapieergebnisse bei rheumatoider Arthritis" meta="Masterarbeit, Instituto Superior Técnico (Universität Lissabon) · 2015" summary="Post-Marketing-Studie zu acht Biologika auf Basis der Daten von 436 Patienten aus dem Register Reuma.pt. Vergleich ihrer Wirksamkeit in der klinischen Praxis: Krankheitsaktivität, Therapiedauer und Zeit bis zur Remission." >}}
![Umriss zweier Hände und eines Körpers mit roten Kreisen auf den Gelenken, am größten an Handgelenken und Fingergrundgelenken, vor einem verblassten Diagramm](/images/projects/thesis-body.webp)

![Zeitachse mit einer Zeile pro Patient, nach Medikament eingefärbt, Zeiten in Remission in Schwarz](/images/projects/thesis-timeline.webp)

---

Direkt auf die Kundenanalyse übertragbare Methoden: Überlebenszeitanalyse zu Abwanderung und Kundenbindung sowie Modelle für wiederholte Ereignisse bei wiederkehrenden Kunden.

---

![Flächendiagramme der Krankheitsaktivität über vier Jahre für acht Biologika](/images/projects/thesis-activity.webp "Krankheitsaktivität (DAS28) über vier Jahre, je Medikament")

![Vier Diagramme zum Vergleich der Krankheitsaktivität bei acht Biologika](/images/projects/thesis-response.webp "Krankheitsaktivität (DAS28) je Medikament: Mittelwert und Verteilung")

![Zwei Kaplan-Meier-Diagramme mit je einer Kurve für acht Biologika](/images/projects/thesis-survival.webp "Kaplan-Meier-Kurven: Therapiedauer und Zeit bis zur Remission")
{{< /card >}}

{{< /cards >}}

## Nebenprojekte

### Dorc

[`dorc`](https://github.com/jmachadofreitas/dorc) ist ein Tool zur **Orchestrierung von Dotfiles**, bei dem Python im Mittelpunkt steht.

### Marquee.nvim

[`marquee.nvim`](https://github.com/jmachadofreitas/marquee.nvim) ist ein Plugin zur **Verwaltung von Neovim-Marks** mit Symbolen in der Zeichenspalte, Filterfunktionen sowie Integration von `Telescope` und `which-key`.
