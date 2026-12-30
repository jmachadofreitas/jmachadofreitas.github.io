+++
title = "Projects"
description = "Software and research projects by João Machado de Freitas."
+++

## Selected Work

{{< cards >}}

{{< card title="Wear Prediction for Steel Production" meta="TU Graz with RHI Magnesita · 2024–2025" summary="Compared multiple learning paradigms for wear monitoring of refractory linings in steel production, using scarce and heterogeneous plant data." >}}
![A steel ladle seen from above, with its lining glowing orange inside](/images/projects/wear-photo.webp "Photo: <a href='https://commons.wikimedia.org/wiki/File:HKM116399.jpg'>Rainer Halama</a>, <a href='https://creativecommons.org/licenses/by-sa/3.0'>CC BY-SA 3.0</a>, cropped")

![A steel ladle cut in half: molten steel, the lining around it, and a dashed line where the lining was before it wore down](/images/projects/wear-cover.svg)
{{< /card >}}

{{< card title="Shelf Layouts for Grocery Retail" meta="At Hitachi Consulting for dunnhumby (Tesco) · 2017–2018" summary="Data-driven optimisation of shelf layout and space allocation, based on basket affinity and unit sales. Within a joint Lisbon–London team, advanced the solution from prototype to production readiness and aligned its recommendations with physical shelf constraints." >}}
![A shelf with bottles, jars and boxes, each product group in its own colour](/images/projects/shelf-cover.svg)
{{< /card >}}

{{< card title="Inventory Analytics for Fashion Retail" meta="Know-Center · 2016–2017" summary="Inventory performance diagnostics for fashion retail, based on millions of RFID-tracked item movements. Defined the outlier criteria with the client, benchmarked articles across comparable stores, and translated the findings into replenishment and reorder recommendations." >}}
![A rail of T-shirts, each with an RFID label, one of them in orange](/images/projects/inventory-cover.svg)
{{< /card >}}

{{< /cards >}}

## 2015–2019

{{< cards >}}

{{< card title="Cell Image Analysis Tool" meta="University of Lisbon · 2019" summary="A desktop tool to find cells in microscopy images and measure how they are arranged." >}}
![Microscopy image of cells with a network of red points and dashed lines drawn over it](/images/projects/cells-network.webp)

---

Finds nuclei and links neighbouring cells into a network. Results can be corrected by hand.

I ported the interface from Matlab to Python and added more features.

---

![Microscopy photo of cells on the left of a diagonal line, and their nuclei as separate coloured shapes on the right](/images/projects/cells-segmentation.webp "Microscopy image and segmented nuclei.")

![One field of red and green nuclei in three diagonal strips: dim, clearer, and as white shapes on a dark background](/images/projects/cells-contrast.webp "Original, contrast enhancement and mask.")

![Desktop window with nuclei outlined on a microscopy image](/images/projects/cells-editing.webp "Editing the detected nuclei (selected in yellow).")

![Desktop window with cells joined by dashed lines](/images/projects/cells-interface.webp "The network of neighbouring cells.")

![Window with an enlarged nucleus and a button for each cell-cycle stage](/images/projects/cells-labeller.webp "Labelling the cell-cycle stage of each nucleus.")
{{< /card >}}

{{< card title="Breast Density Classification from Tomosynthesis" meta="University of Lisbon · 2018" summary="Automatic classification with little data." >}}
![One breast scan in three diagonal strips: the original, branching structures in white, and coloured areas](/images/projects/tomosynthesis-steps.webp)

---

Filters that bring out the structure of breast tissue in 3D X-ray images.

Cover: the original scan, the ducts, and similar areas grouped automatically.

---

![Part of a breast scan next to the same part after filtering, where the ducts and fibres stand out more clearly](/images/projects/tomosynthesis-vessels.webp "Before and after vessel enhancement.")

![The same breast scan four times: original, Perona-Malik, coherence enhancement and vessel enhancement](/images/projects/tomosynthesis-filters.webp "The original and the three filters tested.")
{{< /card >}}

{{< card title="Mouse Locomotion Tracking" meta="Champalimaud Foundation · 2015–2016" summary="Tracking a walking mouse in video, then finding where the tracking failed." >}}
![Side and bottom views of a walking mouse, with a chain of red points along its tail and a coloured point on each paw](/images/projects/tail-cover.mp4)

![Oscillating signal with regular stretches in blue and irregular stretches in red](/images/projects/failure-cover.webp)

---

**Tracking.** The tail is modelled as a chain with a fixed number of segments and a fixed length.

**Finding failures.** Cycles are reduced with PCA and clustered with a Gaussian mixture model.

---

![Video of the tail tracked in side and bottom views while a mouse walks](/images/projects/tail-tracking.mp4 "1. Tracking the tail from the side and from below.")

![Window with a video of a walking mouse above a plot of its paw positions over time](/images/projects/failure-interface.webp "2. Selecting recordings and labelling gait phases.")

![Scatter plot of two clusters in principal component space, and the cycles in each cluster](/images/projects/failure-clusters.webp "3. Regular cycles (blue) and failures (red).")
{{< /card >}}

{{< card title="Analysis of Electronic Medical Records" meta="Master’s Thesis · 2015" summary="Statistics and survival analysis for rheumatoid arthritis patients on biological therapies." >}}
![Outline of two hands and a body with red circles on the joints, largest on the wrists and knuckles, over a faded chart](/images/projects/thesis-body.webp)

![Timeline with one row per patient, coloured by drug, with periods of remission in black](/images/projects/thesis-timeline.webp)

---

Records of 436 patients from the Reuma.pt register, analysed in R.

Kaplan-Meier curves, Cox regression and recurrent event models.

---

![Area charts of disease activity over four years for eight biological drugs](/images/projects/thesis-activity.webp "Disease activity (DAS28) over four years, by drug.")

![Four plots comparing disease activity between eight biological drugs](/images/projects/thesis-response.webp "Disease activity (DAS28) by drug: average and distribution.")

![Two Kaplan-Meier plots with one curve for each of eight biological drugs](/images/projects/thesis-survival.webp "Kaplan-Meier: time on the drug and time to remission.")
{{< /card >}}

{{< /cards >}}

## Side Projects

### Dorc

[`dorc`](https://github.com/jmachadofreitas/dorc) a Python-first **Dotfile ORChestration**.

### Marquee.nvim

[`marquee.nvim`](https://github.com/jmachadofreitas/marquee.nvim) is a **neovim marks manager** with signs, filtering, `Telescope`, and `which-key` integration
