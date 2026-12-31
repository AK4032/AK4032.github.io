---
layout: default
title: Research
---

# Research

I study applied AI and stochastic modeling. Each page below explains a paper in plain language, with something to play with.

{% assign kinds = "Working paper,Publication,Undergraduate thesis" | split: "," %}
{% for kind in kinds %}
{% assign papers = site.research | where: "kind", kind | sort: "date" | reverse %}
{% if papers.size > 0 %}
<section class="papers">
<h2>{{ kind }}{% if papers.size > 1 %}s{% endif %}</h2>
{% for paper in papers %}{% include paper.html paper=paper %}{% endfor %}
</section>
{% endif %}
{% endfor %}
