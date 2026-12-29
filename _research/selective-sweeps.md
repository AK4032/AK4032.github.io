---
title: On Selective Sweeps with Recombination
authors: Adi Krishnamoorthy
kind: Undergraduate thesis
venue: Honors thesis, UC San Diego
date: 2025-06-01
summary: When a helpful mutation spreads through a population, it can carry its neighbors on the chromosome along with it. I model how recombination breaks that link, using Markov chains and differential equations.
links:
  - { name: PDF, url: "https://math.ucsd.edu/sites/math.ucsd.edu/files/Adi%20Krishnamoorthy_Honors_Thesis_Final.pdf" }
script: selective-sweep
---

This was my honors thesis in mathematics, advised by Jason Schweinsberg.

When a helpful mutation appears, its carriers leave more descendants, and it can spread until everyone has it. This is a selective sweep. Whatever sat next to the mutation on the chromosome gets a free ride. Recombination, which mixes pieces of two parents' chromosomes, can separate the two.

My thesis asks how many chromosomes still carry the mutation's original neighbor as the sweep goes on.

## Watch a sweep

Each bar is a chromosome. The top half shows whether it has the beneficial allele. The bottom half shows whether the neighboring gene descends from the chromosome where the mutation first appeared.

<div class="demo" id="sweep-demo">
<p class="legend"><span class="key beneficial">Beneficial allele</span><span class="key original">Original neighbor</span><span class="key other">Neither</span></p>
<svg id="population" viewBox="0 0 420 222" aria-hidden="true"></svg>
<div class="sliders">
<label>Selection s <input type="range" id="selection" min="0.1" max="0.5" step="0.05" value="0.2"><output></output></label>
<label>Recombination r / s <input type="range" id="recombination" min="0" max="0.9" step="0.1" value="0.3"><output></output></label>
</div>
<div class="controls">
<div class="choices" id="population-sizes" role="group" aria-label="Population size"><button type="button" data-size="300" aria-pressed="false">300</button><button type="button" data-size="3000" aria-pressed="true">3,000</button><button type="button" data-size="30000" aria-pressed="false">30,000 chromosomes</button></div>
<button type="button" class="action" id="start-sweep">Start the sweep</button>
</div>
<svg id="sweep-chart" viewBox="0 0 600 240" preserveAspectRatio="none" role="img" aria-label="Share of the population with the beneficial allele and with its original neighbor over time">
<path class="grid" d="M0 0H600M0 120H600M0 240H600"/>
<polyline class="beneficial model" id="model-beneficial"/><polyline class="original model" id="model-original"/>
<polyline class="beneficial" id="run-beneficial"/><polyline class="original" id="run-original"/>
</svg>
<p class="note">Share of the population over time, from 0% to 100%. Solid lines are one random run. Dashed lines are the differential equations.</p>
<p id="sweep-summary" aria-live="polite"></p>
</div>

Two things to try:

- **Turn recombination up.** With none, the original neighbor sweeps along with the mutation. With more, fewer chromosomes keep it.
- **Change the population size.** A run of 300 can wander far from the dashed lines, while a run of 30,000 follows them closely. My thesis proves that as the population grows, the random process converges to the equations.

The demo starts with one chromosome in ten carrying the mutation, so you see the middle of the sweep. The grid shows 300 chromosomes from the population.

## The model

It extends the Moran model, a standard model of a population with a fixed size. At random times one chromosome dies and a new one is born.

- **Selection.** If a birth would replace a beneficial allele with an ancestral one, it is rejected with probability $$s$$.
- **Recombination.** With probability $$r$$, the new chromosome takes its two genes from two separately chosen parents. The thesis assumes $$r < s$$.

The share $$L$$ with the beneficial allele follows a logistic curve:

$$L' = sL(1 - L)$$

Chromosomes that carry the original neighbor come in two types: $$w$$ have the beneficial allele and $$y$$ have the ancestral one. In the limit studied in the thesis, where these carriers are a small part of a large population:

$$w' = (s - r)(1 - L)\,w + rL\,y$$

$$y' = r(1 - L)\,w - (r + s)L\,y$$

In the first equation, selection grows $$w$$ while recombination breaks the pair apart, and $$rLy$$ is recombination putting it back together. The demo solves the full four-type version from Theorem 2.2, because its carriers are not a small part of the population.

## The start and the end

The thesis treats the very beginning and end of a sweep separately. Building on work by Schweinsberg and Durrett, it argues that recombination is unlikely in either stage. Most of it happens in the middle, where the equations apply.
