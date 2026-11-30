---
layout: page
title: "Transolver: Transformer Solver for PDEs"
description: Seminar presentation on Transolver, a fast Transformer-based neural PDE solver for general geometries (ICML 2024)
technologies: Scientific Machine Learning | Neural Operators | Transformers | PDEs | CFD | Surrogate Modeling | Deep Learning
img: assets/img/transolver.jpg
importance: 2
category: Academic
related_publications: false
---

**Seminar:** [Deep Learning for Dynamical Simulations](https://cvg.cit.tum.de/teaching/ws2026/dl-dynamics), Technical University of Munich, WS 2026/27  
**Paper:** H. Wu, H. Luo, H. Wang, J. Wang, M. Long. [Transolver: A Fast Transformer Solver for PDEs on General Geometries](https://arxiv.org/abs/2402.02366). ICML 2024.

<div style="display: flex; justify-content: center; gap: 2rem; align-items: center; margin-bottom: 2rem;">

  <a href="/assets/pdf/Transolver_Seminar.pdf" target="_blank" rel="noopener noreferrer" style="text-decoration: none; text-align: center;">
    <i class="fas fa-file-pdf fa-3x"></i><br>
    <span>View Slides</span>
  </a>

  <a href="https://arxiv.org/abs/2402.02366" target="_blank" rel="noopener noreferrer" style="text-decoration: none; text-align: center;">
    <i class="ai ai-arxiv fa-3x"></i><br>
    <span>Original Paper</span>
  </a>

  <a href="https://rad-eclair-e05dac.netlify.app/" target="_blank" rel="noopener noreferrer" style="text-decoration: none; text-align: center;">
    <i class="fas fa-external-link-alt fa-3x"></i><br>
    <span>Interactive Playground</span>
  </a>

</div>

---

## **Abstract**

This presentation was prepared for the seminar _Deep Learning for Dynamical Simulations_ at the Technical University of Munich. It reviews Transolver, a Transformer-based neural PDE solver that learns solution operators directly on point clouds, structured meshes and unstructured meshes.

Classical CFD solvers are accurate but expensive, and they must be re-run for every new design. Neural surrogates can predict a new design in milliseconds. Transformers are a natural fit for this task because self-attention acts as a learned kernel integral over all mesh points. However, the cost of attention grows quadratically with the number of mesh points, which makes plain Transformers infeasible on realistic engineering meshes.

Transolver's key idea is to attend to **physical states** instead of mesh points. Its Physics-Attention block softly assigns the N mesh points to M learned slices, aggregates each slice into a single token, applies attention among the M tokens, and broadcasts the result back to the mesh. This reduces the cost from O(N²C) to O(NMC + M²C), which is linear in the number of mesh points. The talk connects these steps to familiar CFD concepts: slicing and aggregation act like the restriction step of agglomeration multigrid, and deslicing acts like prolongation.

<ul>
    <li>Introduced the background: the Navier-Stokes equations, mesh-based CFD workflows and the cost of the engineering design loop.</li>
    <li>Compared the three main families of neural PDE solvers: Fourier Neural Operators, Graph Neural Networks and Transformers.</li>
    <li>Explained Physics-Attention in four steps (Slice, Aggregate, Attend, Deslice) and its linear computational complexity.</li>
    <li>Reviewed results on 8 benchmarks, including Shape-Net Car and AirfRANS: about 22% average error reduction on standard benchmarks, 35% lower car drag error and 30% lower airfoil lift error.</li>
    <li>Analysed the learned slices, the ablation on the number of slices, scaling to large meshes and out-of-distribution generalisation.</li>
    <li>Gave a critical assessment of strengths and drawbacks, including the qualitative evidence for "physical" slices, the mostly steady-state evaluation and the still-large out-of-distribution error.</li>
    <li>Created original plots and illustrations for the talk from the paper's reported results.</li>
</ul>

<p style="font-size: 0.85rem; color: var(--global-text-color-light);">Thumbnail figure: Wu et al., Transolver, ICML 2024, Fig. 2.</p>
