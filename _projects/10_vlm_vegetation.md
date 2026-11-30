---
layout: page
title: Vision–Language Models for Vegetation Analysis
description: TUM Data Innovation Lab project with DLR on adapting instruction-tuned vision–language models to vegetation analysis in aerial imagery
technologies: Vision–Language Models | Deep Learning | Computer Vision | Remote Sensing | Instruction Tuning | PaliGemma | PyTorch | Python
img: assets/img/vlm_vegetation.jpg
importance: 1
category: Professional
related_publications: false
---

**TUM Data Innovation Lab, WS 2026/27 (ongoing)**  
**Role:** VLM Expert (data pipelines, model training and fine-tuning)  
**Sponsors:** TUM School of Life Sciences and German Aerospace Center (DLR)  
**Scientific Leads:** Dr. Jiaojiao Tian, Dr. Ksenia Bittner, Mareike Weishaupt, Guneet Mutreja

<div style="display: flex; justify-content: center; gap: 2rem; align-items: center; margin-bottom: 2rem;">

  <a href="https://www.mdsi.tum.de/en/di-lab/vergangene-projekte/ws26-tum-life-sciences-instruction-tuned-vision-language-models-for-vegetation-analysis/" target="_blank" rel="noopener noreferrer" style="text-decoration: none; text-align: center;">
    <i class="fas fa-external-link-alt fa-3x"></i><br>
    <span>Project Description</span>
  </a>

  <a href="https://doi.org/10.3390/rs16111935" target="_blank" rel="noopener noreferrer" style="text-decoration: none; text-align: center;">
    <i class="fas fa-database fa-3x"></i><br>
    <span>BAMFORESTS Dataset</span>
  </a>

</div>

---

## **Abstract**

This project is part of the TUM Data Innovation Lab, carried out in a student team in collaboration with the TUM School of Life Sciences and the German Aerospace Center (DLR). Within the team, I work as the VLM expert, responsible for the data pipelines, model training and fine-tuning.

Vegetation analysis from aerial and satellite imagery supports environmental monitoring, precision agriculture, climate studies and land-use planning. Conventional pipelines rely on separate task-specific models for segmentation, species classification, biomass estimation and vegetation-index analysis. These pipelines are effective for individual tasks, but they are rigid and cannot be queried in natural language.

Vision–language models (VLMs) offer an alternative: a single model that understands images and follows natural-language instructions. Adapting such models to high-resolution remote-sensing imagery and vegetation-specific tasks remains an open challenge. The project investigates whether a general-purpose, instruction-tuned VLM such as PaliGemma can be adapted into a unified framework for vegetation analysis in aerial imagery, as a more scalable, flexible and interpretable alternative to specialised pipelines.

<ul>
    <li>Building data pipelines that convert existing remote-sensing annotations, such as vegetation masks and tree-crown labels, into instruction–response training samples for segmentation, classification, visual question answering and captioning.</li>
    <li>Training and fine-tuning an open-source, instruction-capable vision–language model (e.g. PaliGemma) to interpret high-resolution aerial imagery and perform vegetation tasks from natural-language prompts.</li>
    <li>Benchmarking the adapted model against conventional task-specific models for segmentation and classification using standard quantitative metrics.</li>
    <li>Working with the BAMFORESTS benchmark provided by DLR: very-high-resolution UAV RGB imagery with 27,160 labelled individual tree crowns covering 105 hectares of forest and urban parks around Bamberg, Germany.</li>
</ul>

<p style="font-size: 0.85rem; color: var(--global-text-color-light);">Dataset: J. Troles, U. Schmid, W. Fan, J. Tian. BAMFORESTS: Bamberg Benchmark Forest Dataset of Individual Tree Crowns in Very-High-Resolution UAV Images. <em>Remote Sensing</em> 16(11), 1935, 2024.</p>
