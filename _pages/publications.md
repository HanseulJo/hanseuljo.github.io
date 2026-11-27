---
layout: archive
title: Publications
description: Publications by Hanseul Cho on optimization, machine learning theory, and large language models.
permalink: /publications/
author_profile: false
archive_variant: true
archive_search: true
---
<nav class="archive-links" aria-label="Browse publications">
  <a href="{{ '/categories/' | relative_url }}#venues">By venue</a>
  <a href="{{ '/tags/' | relative_url }}#topics">By topic</a>
  {% if site.author.googlescholar %}<a href="https://scholar.google.com/citations?hl=en&amp;user={{ site.author.googlescholar }}">Google Scholar</a>{% endif %}
</nav>

{% include archive-search.html label="Search publications" placeholder="Title, author, venue, or topic" %}

{% assign papers = site.publications | sort: "date" | reverse %}
{% assign years = papers | group_by_exp: 'paper', 'paper.date | date: "%Y"' %}
{% for year in years %}
  <section class="archive-group" aria-labelledby="year-{{ year.name }}" data-archive-group>
    <h2 id="year-{{ year.name }}">{{ year.name }}</h2>
    {% for paper in year.items %}
      {% include publication-entry.html paper=paper searchable=true show_emoji=true %}
    {% endfor %}
  </section>
{% endfor %}
