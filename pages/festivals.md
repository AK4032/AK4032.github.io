---
layout: default
title: Festivals
---

# Festivals I've been to

Notes from the floor. Add sets, nights, and recs here.

<!-- Add festivals in _data/festivals.yml. -->
{% for festival in site.data.festivals %}
<article class="festival">
    <h2>{{ festival.name }}</h2>
    {% if festival.date or festival.place %}<p class="post-meta">{{ festival.date }}{% if festival.date and festival.place %}, {% endif %}{{ festival.place }}</p>{% endif %}
    {% if festival.note %}<p>{{ festival.note }}</p>{% endif %}
    {% if festival.sets %}<ul class="sets" aria-label="Favorite sets">{% for set in festival.sets %}<li>{{ set }}</li>{% endfor %}</ul>{% endif %}
</article>
{% endfor %}
