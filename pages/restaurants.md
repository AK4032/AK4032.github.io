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
            <strong>{{ place.name }}</strong>
            <span>{{ place.area }}</span>
            <span class="food" role="img" aria-label="{{ place.food }}" title="{{ place.food }}">{{ place.icon }}</span>
        </li>
        {% endfor %}
    </ul>
    {% else %}
    <p class="empty">None yet</p>
    {% endif %}
</section>
{% endfor %}
</div>
