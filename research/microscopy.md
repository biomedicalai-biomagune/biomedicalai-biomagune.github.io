---
layout: research
title: AI for microscopy
short: microscopy
line: microscopy
section: /research/
lead: "We develop AI tools that extract reliable measurements from large volumes of microscopy images, from whole-slide histopathology to new techniques used at CIC biomaGUNE."
image: /assets/img/research/microscopy.jpg
image_alt: "Melanoma tissue regions segmented by the top teams of the PUMA challenge, compared with the ground truth"
credit: 'Adapted from Schuiveling, …, Galdran et al., <i>Medical Image Analysis</i> 115:104334 (2027), <a href="https://doi.org/10.1016/j.media.2026.104334">CC BY 4.0</a>.'
topics:
  - Segmentation and classification in whole-slide histopathology images
  - Reliable recognition of tissue types unseen during training
  - Evaluation and adaptation of foundation models
  - Large-scale quantification of tissues and cells
  - Co-design of AI tools with microscopy researchers
pubs: [puma, synthetic-xai, fm-encoders, glomeruli, open-set]
---

Microscopy images hold a wealth of quantitative information on tissues and cells, but at the scale of modern acquisitions manual analysis quickly becomes impractical. Building on years of work on histopathological image analysis, we develop AI tools that extract reliable measurements from large volumes of microscopy images. At CIC biomaGUNE, the goal is to extend this experience to new microscopy techniques relevant to the centre's research, co-designing tools with the groups that acquire the images so that the methods address their scientific questions from the origin of the data.

**Computational histopathology.** Digital pathology turns tissue slides into gigapixel images, and analysing them requires methods that work at the scale of a whole slide. Building on earlier work on image retrieval for histopathology biobanks and a patent on histological image analysis, we develop segmentation methods for structures such as kidney glomeruli, paying attention to whether good performance on small image patches translates into good results across a full slide. We also take part in international challenges, for example on the detection of immune cells in melanoma, where the best-performing algorithms were applied to slides from more than 1,100 patients treated with immunotherapy, showing that only lymphocytes within the tumour were consistently linked to treatment response and survival.

**Reliable recognition.** Models trained on a fixed set of tissue types will sooner or later meet images of types they have never seen, and a reliable model should flag these cases instead of confidently assigning them to a known class. We develop strategies to detect such unknown cases in histopathological images, for example by predicting the transformations applied to an image at test time. This connects the line with our transversal work on the reliability of AI models.

**Foundation models and synthetic data.** Foundation models, pretrained on very large image collections, promise general-purpose representations that can be adapted to many tasks with few annotations. Together with Tecnalia and the University of the Basque Country (UPV/EHU), we evaluate how well these models perform when segmenting histopathological images, and study how to adapt them to new microscopy modalities in which annotated data are scarce. We also study how the synthetic images increasingly used to train histopathology models affect their explainability, and in particular whether models preserve the biological concepts that pathologists rely on.
