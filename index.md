---
layout: default
title: Adi Krishnamoorthy
wide: true
---

<div class="home-hero">
    <!-- Replace assets/imgs/profile.png with a photo whenever you want. -->
    <img src="{{ '/assets/imgs/profile.png' | relative_url }}" alt="Adi Krishnamoorthy">
    <!-- The animated introduction. Add, remove or reorder the roles here. -->
    <p class="roles">I am <span class="role">a PhD student</span><span class="role" hidden>a researcher</span><span class="role" hidden>an academic</span><span class="role" hidden>a builder</span><span class="role" hidden>a rock climber</span><span class="role" hidden>a hiker</span><span class="role" hidden>a world traveler</span><span class="role" hidden>a foodie</span></p>
    <div class="bio">
        <h1>Adi Krishnamoorthy</h1>
        <p>I am a second year PhD student at the <a href="https://www.chicagobooth.edu/">University of Chicago Booth School of Business</a>, with a concentration in <a href="https://www.chicagobooth.edu/phd/dissertation-areas/management-science-and-operations-management">Management Science and Operations Management</a>. Before my PhD, I graduated from <a href="https://ucsd.edu/">UC San Diego</a> in 2025 with a B.S. with Honors in Mathematics and Computer Science and a minor in Economics. My research interests are in applied AI and stochastic modeling. </p>
        <p>I grew up in Orange County, CA, and as such, I am a very outdoorsy person. Outside of research, I enjoy rock climbing, hiking, and weightlifting. I am also a longtime fan of EDM Music. If you would like to chat, you can reach me at adikpenn@gmail.com.</p>
    </div>
    <ul class="places">
        <li title="Currently in">{% include icons/pin.svg %}<span class="sr-only">Currently in</span> Chicago, IL</li>
        <li title="Home">{% include icons/home.svg %}<span class="sr-only">Home:</span> Irvine, CA</li>
    </ul>
</div>

<!-- This shows the newest paper in _research/. -->
<section class="home-section">
    <h2>Selected Research</h2>
    {% assign newest = site.research | sort: "date" | last %}
    <article class="paper">
        <p class="paper-meta">{{ newest.venue }}, {{ newest.date | date: "%B %Y" }}</p>
        <h3><a href="{{ newest.links.first.url }}">{{ newest.title }}</a></h3>
        <p class="paper-authors">{{ newest.authors }}</p>
        <p>{{ newest.summary }}</p>
        <p class="paper-links"><a href="{{ newest.url | relative_url }}">Interactive explanation</a>{% for link in newest.links %}<a href="{{ link.url }}">{{ link.name }}</a>{% endfor %}</p>
    </article>
    <p class="paper-links"><a href="{{ '/pages/research.html' | relative_url }}">All my research</a><a href="{{ site.scholar }}">Google Scholar</a></p>
</section>

<!-- Favorites come from _data/favorites.yml. This section stays hidden until that file has entries. -->
{% if site.data.favorites.size > 0 %}
<section class="home-section">
    <h2>Favorites</h2>
    {% for shelf in site.data.favorites %}
    <h3 class="shelf-title">{{ shelf.shelf }}</h3>
    <ul class="shelf" tabindex="0" aria-label="{{ shelf.shelf }}">
        {% for item in shelf.entries %}
        <li>
            {% if item.image %}<img src="{{ item.image | prepend: '/assets/imgs/' | relative_url }}" alt="" loading="lazy">{% endif %}
            <strong>{% if item.link %}<a href="{{ item.link }}">{{ item.title }}</a>{% else %}{{ item.title }}{% endif %}</strong>
            {% if item.detail %}<span>{{ item.detail }}</span>{% endif %}
        </li>
        {% endfor %}
    </ul>
    {% endfor %}
</section>
{% endif %}
