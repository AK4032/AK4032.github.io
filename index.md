---
layout: default
title: Adi Krishnamoorthy
home: true
---

<section class="intro" aria-labelledby="name">
    <img class="surface" src="{{ '/assets/imgs/surface.webp' | relative_url }}" width="1440" height="1000" alt="">
    <div class="bio">
        <div class="location">
            <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
            Chicago, IL
        </div>
        <h1 id="name">{{ site.name }}</h1>
        <p>I’m a PhD student in Management Science and Operations Management at the <a href="https://www.chicagobooth.edu/">University of Chicago Booth School of Business</a>.</p>
        <p>My research interests are <span class="interest">applied AI</span> and <span class="interest">stochastic modeling</span>.</p>
        {% include contact.html %}
    </div>
</section>

<section id="research" class="home-section">
    <h2>Selected Research</h2>
    <div class="projects">
        {% for post in site.posts %}
        {% if post.feature %}
        <a class="project {{ post.illustration }}" href="{{ post.url | relative_url }}">
            <img src="{{ '/assets/imgs/' | append: post.illustration | append: '.webp' | relative_url }}" width="150" height="160" alt="">
            <div>
                <div class="project-meta">{{ post.feature }} <span>·</span> {{ post.date | date: "%Y" }}</div>
                <h3>{{ post.feature_title | default: post.title }}</h3>
                <p>{{ post.summary }}</p>
            </div>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>
        </a>
        {% endif %}
        {% endfor %}
    </div>
</section>

<section id="education" class="home-section">
    <h2>Education</h2>
    <ol class="timeline">
        <li>
            <span>2025 – Present</span>
            <div>
                <h3><a href="https://www.chicagobooth.edu/">University of Chicago Booth School of Business</a></h3>
                <p>PhD student in Management Science and Operations Management</p>
            </div>
        </li>
        <li>
            <span>2025</span>
            <div>
                <h3><a href="https://ucsd.edu/">UC San Diego</a></h3>
                <p>B.S. with Honors in Mathematics and Computer Science, minor in Economics</p>
            </div>
        </li>
    </ol>
</section>

<section class="home-section personal">
    <h2>Outside Research</h2>
    <p>I grew up in Orange County, California. Outside of research, I enjoy rock climbing, hiking, and weightlifting. I’m also a longtime fan of electronic dance music. I write about <a href="{{ '/pages/travel.html' | relative_url }}">my travels</a> and <a href="{{ '/pages/blog.html' | relative_url }}">life on and off campus</a>.</p>
    <p>If you’d like to chat, you can reach me at <a href="mailto:adikpenn@gmail.com">adikpenn@gmail.com</a>.</p>
</section>
