---
layout: default
title: Chicago Restaurants
---

# Ranking Restaurants in Chicago

<!-- Add restaurants in _data/restaurants.yml. -->
<div class="tiers">
{% for tier in site.data.restaurants %}
<section class="tier tier-{{ tier[0] | downcase }}">
    <h2 aria-label="{{ tier[0] }}-Tier">{{ tier[0] }}</h2>
    {% if tier[1].size > 0 %}
    <ul>
        {% for place in tier[1] %}
        <li>
            <strong>{% if place.link %}<a href="{{ place.link }}">{{ place.name }}</a>{% else %}{{ place.name }}{% endif %}</strong>
            {% if place.area %}<span>{{ place.area }}</span>{% endif %}
            {% if place.note %}<p>{{ place.note }}</p>{% endif %}
        </li>
        {% endfor %}
    </ul>
    {% else %}
    <p class="empty">None yet</p>
    {% endif %}
</section>
{% endfor %}
</div>
