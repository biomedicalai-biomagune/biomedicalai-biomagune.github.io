---
layout: research
title: AI for ophthalmology
short: ophthalmology
line: ophthalmology
section: /research/
lead: "We develop models that measure the retina objectively, with a main current focus on retinopathy of prematurity together with Hospital Sant Joan de Déu."
image: /assets/img/research/ophthalmology.jpg
image_alt: "Retinal arteries and veins segmented in a fundus image and an OCT angiography scan, and retinal layers in an OCT scan"
banner_dark: true
topics:
  - Support for retinopathy of prematurity screening
  - Retinal anatomy segmentation
  - Objective measurement of vascular biomarkers
  - Diabetic retinopathy and glaucoma screening
pubs: [ocular, justraigs, dme, deepdrid, vessels, cost-sensitive]
---

The retina is the only organ in the body where blood vessels and nervous tissue can be observed directly and non-invasively, which makes retinal images a rich source of information on the health of the eye and beyond. This line continues a decade of work on retinal image analysis, which started with diabetic retinopathy screening and later extended to glaucoma and other diseases. Adrian Galdran is a founding member of the [MICCAI Special Interest Group on Ophthalmic Image Analysis](https://miccai.org/sig/sig-ophtha/).

**Retinopathy of prematurity.** Our main current project is a collaboration with Hospital Sant Joan de Déu (Barcelona) on retinopathy of prematurity, a disease of the retinal vessels that affects very premature babies and can cause blindness if not treated in time. The decision to treat depends largely on how dilated and tortuous the retinal vessels have become, which ophthalmologists currently assess by eye, with substantial expert disagreement. With the hospital's ophthalmologists, we co-develop tools to measure these changes objectively and follow their evolution over time, in support of the Catalan screening programme.

**Retinal anatomy segmentation.** Quantitative assessment of the retina first requires delineating its structures. We develop models that segment retinal anatomy with state-of-the-art accuracy, including artery/vein discrimination, from the vessels in fundus images to other structures across imaging modalities. For arteries and veins, we have recently built OCULAR, curating the largest public collection of annotated fundus images, and developed OCULAR-Net, a segmentation model that preserves clinically meaningful vascular biomarkers. These segmentation maps are the starting point for the vascular biomarkers we develop for retinopathy of prematurity and other diseases, such as the tortuosity and dilation of arteries and veins, which allow the subtle changes that precede disease progression to be quantified over time.

**Diabetic retinopathy, macular edema and glaucoma.** Diabetic retinopathy grading is an ordinal problem: grades follow a natural order, and mistaking a mild case for a severe one is worse than confusing neighbouring grades. We develop training strategies that take this order into account, calibrated models that predict the progression of diabetic macular edema from ultra-wide field images, and data-centric approaches for explainable glaucoma screening. We also take part in international challenges such as DeepDRiD and JustRAIGS, on diabetic retinopathy grading and glaucoma screening.
