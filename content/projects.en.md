+++
title = "Projects"
description = "Software and research projects by João Machado de Freitas."
+++

## Selected Work

{{< cards >}}

{{< card title="Wear Prediction for Steel Production" meta="TU Graz with RHI Magnesita · 2024–2025" summary="Predictive monitoring of refractory lining wear, using scarce and heterogeneous plant data. Designed the experiments and benchmarked learning paradigms including supervised learning, sequence models, multiple instance learning and meta-learning." >}}
![A steel ladle seen from above, with its lining glowing orange inside](/images/projects/wear-photo.webp "Photo: <a href='https://commons.wikimedia.org/wiki/File:HKM116399.jpg'>Rainer Halama</a>, <a href='https://creativecommons.org/licenses/by-sa/3.0'>CC BY-SA 3.0</a>, cropped")

![A steel ladle cut in half: molten steel, the lining around it, and a dashed line where the lining was before it wore down](/images/projects/wear-cover.svg)
{{< /card >}}

{{< card title="Shelf Layouts for Grocery Retail" meta="At Hitachi Consulting for dunnhumby (Tesco) · 2017–2018" summary="Optimisation of shelf layout and space allocation, based on basket affinity and unit sales. Advanced the solution from prototype to production readiness within a joint Lisbon–London team, and aligned its recommendations with physical shelf constraints." >}}
![A shelf with bottles, jars and boxes, each product group in its own colour](/images/projects/shelf-cover.svg)
{{< /card >}}

{{< card title="Inventory Analytics for Fashion Retail" meta="Know-Center · 2016–2017" summary="Inventory performance diagnostics from millions of RFID-tracked item movements. Defined the outlier criteria with the client, benchmarked articles across comparable stores, and translated the findings into replenishment and reorder recommendations." >}}
![A rail of T-shirts, each with an RFID label, one of them in orange](/images/projects/inventory-cover.svg)
{{< /card >}}

{{< /cards >}}

## 2015–2019

{{< cards >}}

{{< card title="Cell Image Analysis Software" meta="University of Lisbon · 2018–2019" summary="Desktop software for detecting cells in microscopy images and quantifying their spatial arrangement. Ported the interface from MATLAB to Python and extended its functionality." >}}
![Microscopy image of cells with a network of red points and dashed lines drawn over it](/images/projects/cells-network.webp)

---

Segmentation of cell nuclei and construction of a network of neighbouring cells, with manual correction of results and labelling of cell-cycle stages.

---

![Microscopy photo of cells on the left of a diagonal line, and their nuclei as separate coloured shapes on the right](/images/projects/cells-segmentation.webp "Microscopy image and segmented nuclei")

![One field of red and green nuclei in three diagonal strips: dim, clearer, and as white shapes on a dark background](/images/projects/cells-contrast.webp "Original image, contrast enhancement and segmentation mask")

![Desktop window with nuclei outlined on a microscopy image](/images/projects/cells-editing.webp "Manual correction of detected nuclei (selection in yellow)")

![Desktop window with cells joined by dashed lines](/images/projects/cells-interface.webp "Network of neighbouring cells")

![Window with an enlarged nucleus and a button for each cell-cycle stage](/images/projects/cells-labeller.webp "Cell-cycle stage labelling")
{{< /card >}}

{{< card title="Breast Density Classification from Tomosynthesis" meta="University of Lisbon · 2018–2019" summary="Project aimed at the automatic classification of breast density from tomosynthesis (3D X-ray) images, using unsupervised learning and image processing." >}}
![One breast scan in three diagonal strips: the original, branching structures in white, and coloured areas](/images/projects/tomosynthesis-steps.webp "Original scan, ducts and automatically grouped tissue regions")

---

Image enhancement, summarisation of 3D images and grouping of similar tissue regions.

---

![Part of a breast scan next to the same part after filtering, where the ducts and fibres stand out more clearly](/images/projects/tomosynthesis-vessels.webp "Before and after vessel enhancement")

![The same breast scan four times: original, Perona-Malik, coherence enhancement and vessel enhancement](/images/projects/tomosynthesis-filters.webp "Original scan and the three filters")
{{< /card >}}

{{< card title="Mouse Locomotion Tracking" meta="Champalimaud Foundation · 2015–2016" summary="Video-based analysis of mouse locomotion for neuroscience research. Developed the tail tracking and the automatic detection of tracking failures, reducing manual labour." >}}
![Side and bottom views of a walking mouse, with a chain of red points along its tail and a coloured point on each paw](/images/projects/tail-cover.mp4)

![Oscillating signal with regular stretches in blue and irregular stretches in red](/images/projects/failure-cover.webp)

---

**Tail tracking.** Measurement of tail movement from side and bottom video views.

**Failure detection.** Automatic separation of reliable gait cycles from tracking errors, improving the quality of the data used for analysis.

---

![Video of the tail tracked in side and bottom views while a mouse walks](/images/projects/tail-tracking.mp4 "1. Tail tracking in side and bottom views")

![Window with a video of a walking mouse above a plot of its paw positions over time](/images/projects/failure-interface.webp "2. Recording selection and gait-phase labelling")

![Scatter plot of two clusters in principal component space, and the cycles in each cluster](/images/projects/failure-clusters.webp "3. Regular cycles (blue) and tracking failures (red)")
{{< /card >}}

{{< card title="Treatment Outcomes in Rheumatoid Arthritis" meta="Master’s Thesis, Instituto Superior Técnico (University of Lisbon) · 2015" summary="Post-marketing study of eight biological drugs, based on the records of 436 patients from the Reuma.pt register. Compared their effectiveness in clinical practice: disease activity, treatment persistence and time to remission." >}}
![Outline of two hands and a body with red circles on the joints, largest on the wrists and knuckles, over a faded chart](/images/projects/thesis-body.webp)

![Timeline with one row per patient, coloured by drug, with periods of remission in black](/images/projects/thesis-timeline.webp)

---

Methods directly applicable to customer analytics: survival analysis for churn and retention, and recurrent event models for returning customers.

---

![Area charts of disease activity over four years for eight biological drugs](/images/projects/thesis-activity.webp "Disease activity (DAS28) over four years, by drug")

![Four plots comparing disease activity between eight biological drugs](/images/projects/thesis-response.webp "Disease activity (DAS28) by drug: mean and distribution")

![Two Kaplan-Meier plots with one curve for each of eight biological drugs](/images/projects/thesis-survival.webp "Kaplan-Meier curves: treatment persistence and time to remission")
{{< /card >}}

{{< /cards >}}

## Side Projects

### Dorc

[`dorc`](https://github.com/jmachadofreitas/dorc) a Python-first **Dotfile ORChestration**.

### Marquee.nvim

[`marquee.nvim`](https://github.com/jmachadofreitas/marquee.nvim) is a **neovim marks manager** with signs, filtering, `Telescope`, and `which-key` integration
