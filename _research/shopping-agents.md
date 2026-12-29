---
title: "Thinking Harder Doesn't Lead to Better Choices: Reasoning Effort Increases the Confidence but Not the Correctness of LLM Shopping Agents"
authors: Adi Krishnamoorthy, X.Y. Han
kind: Working paper
venue: arXiv preprint
date: 2026-11-17
summary: Does asking an AI shopping agent to think harder help it pick better products? Across ten frontier models and three product-choice benchmarks, more reasoning effort raised the models' confidence without a meaningful gain in correctness.
links:
  - { name: arXiv, url: "https://arxiv.org/abs/2611.22033" }
  - { name: PDF, url: "https://arxiv.org/pdf/2611.22033" }
script: shopping-agents
---

People are starting to let AI models shop for them. Many of these models have a setting for how hard they should think, and it is natural to turn it up when money is involved. We asked two questions about that setting:

1. Does a model that thinks harder choose better products?
2. When a model says how sure it is, should you believe it?

We gave ten models the same kind of task over and over: a shopping request and ten products, exactly one of which was right. The tasks came from three benchmarks: WebShop (496 tasks), Amazon's SQID (500) and Wayfair's WANDS (330). Each model picked a product and rated its confidence from 0 to 10.

## Surer, but not more often right

Switch the effort from low to high and watch which dots move.

<div class="demo" id="effort-demo">
<div class="controls">
<div class="choices" id="benchmarks" role="group" aria-label="Benchmark"><button type="button" value="WebShop" aria-pressed="true">WebShop</button><button type="button" value="SQID" aria-pressed="false">SQID</button><button type="button" value="WANDS" aria-pressed="false">WANDS</button></div>
<div class="choices" id="efforts" role="group" aria-label="Reasoning effort"><button type="button" value="low" aria-pressed="true">Low effort</button><button type="button" value="high" aria-pressed="false">High effort</button></div>
</div>
<p class="legend"><span class="key right">How often it was right</span><span class="key sure">How sure it said it was</span></p>
<div class="effort-head"><div id="effort-axis" aria-hidden="true"></div><p>Change, low to high</p></div>
<ul id="effort-rows"></ul>
<p class="note">Changes are in percentage points, from Table 1 of the paper. Bold changes are statistically significant (p &lt; 0.05, before correcting for multiple comparisons).</p>
</div>
<script type="application/json" id="effort-data">{{ site.data.shopping_agents | jsonify }}</script>

Going from low to high effort raised confidence significantly in 20 of the 30 model and benchmark pairs. It raised accuracy significantly in 4.

The line between the two dots is the gap between how sure a model is and how often it is right. That gap depends mostly on which model you use. The two Claude models were much better calibrated than the other eight, which were overconfident on all three benchmarks at every effort level.

## Asking a second model doesn't help much

You might hope that a second model would catch the first one's mistakes. But the models tend to fail on the same tasks. On WebShop at low effort, all ten models were wrong on 47 of 493 tasks. If their mistakes were independent, we would expect that to happen about zero times.

They also fail in the same way. When at least two models got a task wrong, over 80% of the wrong picks landed on the same wrong product.

## What to take from it

For this kind of shopping task, choosing a well-calibrated model matters more than turning up its effort. Neither a model's confidence nor its agreement with other models is a reliable sign that it picked the right product.

These results cover the final choice only. The models were handed ten products, so the study does not say whether more effort helps an agent search a store.
