+++
title = "Projekte"
description = "Software- und Forschungsprojekte von João Machado de Freitas."
+++

## Ausgewählte Projekte

{{< cards >}}

{{< card title="Verschleißprognose für die Stahlproduktion" meta="TU Graz mit RHI Magnesita · 2024–2025" summary="Vergleich mehrerer Lernparadigmen zur Verschleißüberwachung feuerfester Auskleidungen in der Stahlproduktion auf Basis begrenzter und heterogener Betriebsdaten." >}}
![Eine Stahlpfanne von oben, deren Auskleidung innen orange glüht](/images/projects/wear-photo.webp "Foto: <a href='https://commons.wikimedia.org/wiki/File:HKM116399.jpg'>Rainer Halama</a>, <a href='https://creativecommons.org/licenses/by-sa/3.0/deed.de'>CC BY-SA 3.0</a>, zugeschnitten")

![Eine Stahlpfanne im Schnitt: flüssiger Stahl, die Auskleidung ringsum und eine gestrichelte Linie, wo die Auskleidung vor dem Verschleiß war](/images/projects/wear-cover.svg)
{{< /card >}}

{{< card title="Regalplanung für den Lebensmittelhandel" meta="Bei Hitachi Consulting für dunnhumby (Tesco) · 2017–2018" summary="Datengestützte Optimierung von Regallayouts und Flächenzuteilung auf Basis von Warenkorbaffinitäten und Absatzmengen. Weiterentwicklung der Lösung vom Prototyp zur Produktionsreife in einem gemeinsamen Team in Lissabon und London sowie Abstimmung der Empfehlungen auf die physischen Gegebenheiten am Regal." >}}
![Ein Regal mit Flaschen, Gläsern und Schachteln, jede Produktgruppe in einer eigenen Farbe](/images/projects/shelf-cover.svg)
{{< /card >}}

{{< card title="Bestandsanalyse für den Modehandel" meta="Know-Center · 2016–2017" summary="Analyse der Bestandsperformance im Modehandel auf Basis von Millionen per RFID erfasster Artikelbewegungen. Definition der Ausreißerkriterien gemeinsam mit dem Kunden, Vergleich der Artikel über ähnliche Filialen hinweg und Ableitung von Empfehlungen für Warennachschub und Nachbestellung." >}}
![Eine Kleiderstange mit T-Shirts, jedes mit RFID-Etikett, eines davon in Orange](/images/projects/inventory-cover.svg)
{{< /card >}}

{{< /cards >}}

## 2015–2019

{{< cards >}}

{{< card title="Analyse von Zellbildern" meta="Universität Lissabon · 2019" summary="Ein Desktop-Tool, das Zellen in Mikroskopiebildern findet und ihre Anordnung misst." >}}
![Mikroskopiebild von Zellen mit einem darübergelegten Netzwerk aus roten Punkten und gestrichelten Linien](/images/projects/cells-network.webp)

---

Findet Zellkerne und verbindet Nachbarn zu einem Netzwerk. Von Hand korrigierbar.

Ich habe die Oberfläche von Matlab nach Python übertragen und um Funktionen erweitert.

---

![Mikroskopiebild von Zellen links einer diagonalen Linie, rechts davon ihre Kerne als einzelne farbige Flächen](/images/projects/cells-segmentation.webp "Mikroskopiebild und segmentierte Zellkerne.")

![Ein Bildausschnitt mit roten und grünen Zellkernen in drei diagonalen Streifen: blass, klarer und als weiße Flächen auf dunklem Grund](/images/projects/cells-contrast.webp "Original, Kontrastverstärkung und Maske.")

![Desktop-Fenster mit umrandeten Zellkernen auf einem Mikroskopiebild](/images/projects/cells-editing.webp "Bearbeiten der gefundenen Zellkerne (Auswahl in Gelb).")

![Desktop-Fenster mit Zellen, die durch gestrichelte Linien verbunden sind](/images/projects/cells-interface.webp "Das Netzwerk benachbarter Zellen.")

![Fenster mit einem vergrößerten Zellkern und einer Schaltfläche je Zellzyklusphase](/images/projects/cells-labeller.webp "Zuordnen der Zellzyklusphase jedes Zellkerns.")
{{< /card >}}

{{< card title="Klassifikation der Brustdichte aus Tomosynthesen" meta="Universität Lissabon · 2018" summary="Automatische Klassifikation mit wenigen Daten." >}}
![Eine Brustaufnahme in drei diagonalen Streifen: das Original, verzweigte Strukturen in Weiß und farbige Bereiche](/images/projects/tomosynthesis-steps.webp)

---

Filter, die die Struktur des Brustgewebes in 3D-Röntgenbildern hervorheben.

Titelbild: die Originalaufnahme, die Milchgänge und automatisch gruppierte ähnliche Bereiche.

---

![Ausschnitt einer Brustaufnahme neben demselben Ausschnitt nach der Filterung, in dem Milchgänge und Fasern deutlicher hervortreten](/images/projects/tomosynthesis-vessels.webp "Vor und nach der Gefäßverstärkung (Vessel Enhancement).")

![Dieselbe Brustaufnahme viermal: Original, Perona-Malik, Kohärenzverstärkung und Gefäßverstärkung](/images/projects/tomosynthesis-filters.webp "Das Original und die drei getesteten Filter.")
{{< /card >}}

{{< card title="Bewegungstracking bei Mäusen" meta="Champalimaud Foundation · 2015–2016" summary="Eine laufende Maus im Video verfolgen und finden, wo das Tracking versagt hat." >}}
![Seiten- und Unteransicht einer laufenden Maus, mit einer Kette roter Punkte entlang des Schwanzes und einem farbigen Punkt auf jeder Pfote](/images/projects/tail-cover.mp4)

![Schwingendes Signal mit regelmäßigen Abschnitten in Blau und unregelmäßigen in Rot](/images/projects/failure-cover.webp)

---

**Tracking.** Der Schwanz wird als Kette mit fester Anzahl von Segmenten und fester Länge modelliert.

**Fehler finden.** Zyklen per PCA reduziert und mit gaußschem Mischmodell geclustert.

---

![Video des verfolgten Schwanzes in Seiten- und Unteransicht, während eine Maus läuft](/images/projects/tail-tracking.mp4 "1. Tracking des Schwanzes von der Seite und von unten.")

![Fenster mit dem Video einer laufenden Maus über einem Diagramm ihrer Pfotenpositionen im Zeitverlauf](/images/projects/failure-interface.webp "2. Aufnahmen auswählen und Gangphasen markieren.")

![Streudiagramm zweier Cluster im Raum der Hauptkomponenten und die Zyklen jedes Clusters](/images/projects/failure-clusters.webp "3. Regelmäßige Zyklen (blau) und Fehler (rot).")
{{< /card >}}

{{< card title="Analyse elektronischer Krankenakten" meta="Masterarbeit · 2015" summary="Statistik und Überlebenszeitanalyse zu Patienten mit rheumatoider Arthritis unter Biologika-Therapie." >}}
![Umriss zweier Hände und eines Körpers mit roten Kreisen auf den Gelenken, am größten an Handgelenken und Fingergrundgelenken, vor einem verblassten Diagramm](/images/projects/thesis-body.webp)

![Zeitachse mit einer Zeile pro Patient, nach Medikament eingefärbt, Zeiten in Remission in Schwarz](/images/projects/thesis-timeline.webp)

---

Daten von 436 Patienten aus dem Register Reuma.pt, ausgewertet in R.

Kaplan-Meier-Kurven, Cox-Regression und Modelle für wiederkehrende Ereignisse.

---

![Flächendiagramme der Krankheitsaktivität über vier Jahre für acht Biologika](/images/projects/thesis-activity.webp "Krankheitsaktivität (DAS28) über vier Jahre, je Medikament.")

![Vier Diagramme zum Vergleich der Krankheitsaktivität bei acht Biologika](/images/projects/thesis-response.webp "DAS28 je Medikament: Mittelwert und Verteilung.")

![Zwei Kaplan-Meier-Diagramme mit je einer Kurve für acht Biologika](/images/projects/thesis-survival.webp "Kaplan-Meier: Therapiedauer und Zeit bis zur Remission.")
{{< /card >}}

{{< /cards >}}

## Nebenprojekte

### Dorc

[`dorc`](https://github.com/jmachadofreitas/dorc) ist ein Tool zur **Orchestrierung von Dotfiles**, bei dem Python im Mittelpunkt steht.

### Marquee.nvim

[`marquee.nvim`](https://github.com/jmachadofreitas/marquee.nvim) ist ein Plugin zur **Verwaltung von Neovim-Marks** mit Symbolen in der Zeichenspalte, Filterfunktionen sowie Integration von `Telescope` und `which-key`.
