---
layout: research
title: AI for radiology
short: radiology
line: radiology
section: /research/
lead: "We develop methods to delineate anatomical structures automatically in CT, MRI and PET, from patients in hospitals to small animals in preclinical studies."
image: /assets/img/research/radiology.jpg
image_alt: "Three MR angiography projections of the Circle of Willis"
banner_dark: true
credit: 'Adapted from Vos, …, Galdran et al., <i>Medical Image Analysis</i> 105:103650 (2025), <a href="https://doi.org/10.1016/j.media.2025.103650">CC BY 4.0</a>.'
topics:
  - Automatic segmentation of organs, lesions and vessels in CT, MRI and PET
  - Topology-aware segmentation of vascular structures
  - Organ delineation in preclinical imaging
  - Learning from partial and scarce annotations
  - Co-design of AI tools with imaging researchers
pubs: [topcow, autopet, multirater-ct, curvas, ldct, clce]
---

Imaging techniques such as computed tomography (CT), magnetic resonance imaging (MRI) and positron emission tomography (PET) provide three-dimensional views of anatomy and function, but turning them into quantitative information still relies heavily on manual work. At CIC biomaGUNE, this line aims to co-develop AI tools with the centre's imaging groups, adapted to their research questions, and the challenges that arise in these collaborations in turn drive the development of new AI methods.

**Organ and lesion segmentation.** We develop methods to segment organs and lesions across imaging modalities, from the liver in MRI and lung nodules and lobes in CT to tumour lesions in PET/CT and multiple abdominal organs in CT. A key question is how well these models generalise: we take part in international challenges such as autoPET, where models trained on data from a single source still struggle with data from other centres and tracers. We also build public datasets in which each scan is annotated by several radiologists, to study how much experts disagree when delineating organs.

**Vascular structures.** Blood vessels are thin, branching structures, and small segmentation errors can break the connectivity of the whole vascular tree and invalidate any measurement taken from it. We develop training strategies that preserve this topology without sacrificing accuracy, and take part in international challenges such as TopCoW, on segmenting the Circle of Willis, the ring of arteries at the base of the brain, in both CT and MR angiography.

**Evaluation and uncertainty.** Radiology is also where much of our transversal work on benchmarking takes place. We co-organise MICCAI challenges such as CURVAS, in which segmentation models are assessed not only on accuracy but also on whether their uncertainty reflects the disagreement between radiologists. We also develop models that assess image quality as radiologists perceive it, without needing a reference image, an approach that obtained the best results in the first international challenge on low-dose CT quality assessment.

**Preclinical imaging.** Preclinical imaging of small rodents is central to many research programmes at CIC biomaGUNE, but annotated data to train AI models are scarce. We are developing ways to reuse partial annotations accumulated over years of studies, such as the regions drawn for PET quantification, to train multi-organ segmentation models for preclinical CT in a data-efficient manner. The aim is to provide tools that reduce manual work in new studies and stay close to the needs of the researchers who acquire the images.
