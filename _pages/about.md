---
permalink: /
title: ""
excerpt: "Siyu You's personal page — engineering, open-source tools, and notes from along the way."
layout: personal
redirect_from: 
  - /about/
  - /about.html
  - /news/
---

<section class="welcome" id="about-me">
  <div>
    <p class="welcome__place">Chengdu, China &nbsp; / &nbsp; <time></time></p>
    <img class="welcome__portrait" src="{{ site.author.avatar | prepend: "/" | relative_url }}" width="1254" height="1254" alt="{{ site.author.name }} · {{ site.author.name_zh }}" fetchpriority="high">
    <h1><em lang="en">Siyu You</em>{% if site.author.name_zh != '' %} <span lang="zh-CN">{{ site.author.name_zh }}</span>{% endif %}</h1>
    <p>I study how sensors perceive the world and build open-source tools. Away from my desk, I play piano and keep a <a href="{{ '/blog/' | relative_url }}">travel journal.</a></p>
    <p class="welcome__bio">I studied electronic information engineering at UESTC and electronics and electrical engineering at the University of Glasgow, earning a bachelor's degree from each.</p>
    <div class="welcome__links">
      <a href="mailto:{{ site.author.email }}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 7l9 6 9-6"/></svg>Email
      </a>
      <a href="https://github.com/{{ site.author.github }}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 22v-3c0-1 .2-1.8 1-2.4-4-.4-7-2-7-7 0-1.6.6-3 1.6-4.1C4.2 4 4.4 2.9 5 2c1.2 0 2.8.7 4 1.5a14 14 0 0 1 6 0C16.2 2.7 17.8 2 19 2c.6.9.8 2 .4 3.5A6 6 0 0 1 21 9.6c0 5-3 6.6-7 7 .8.6 1 1.4 1 2.4v3M9 20c-5 1-4-3-7-3.5"/></svg>GitHub
      </a>
      <a href="{{ site.author.googlescholar }}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 9l11-5 11 5-11 5L1 9Zm4 2v5q7 6 14 0v-5m3-1v7"/></svg>Scholar
      </a>
      <a href="{{ '/files/cv.pdf' | relative_url }}" download>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 0v6h6M8 12h8m-8 5h6"/></svg>CV
      </a>
    </div>
  </div>
</section>

<section class="content-section content-section--last" markdown="1">
## Explore {#index}

<div class="editorial-index">
  <a class="editorial-index__row" href="{{ '/research/' | relative_url }}" target="_self">
    <span class="editorial-index__label">Research</span>
    <span class="editorial-index__desc">11 papers across physiological sensing, wireless perception, and NDT.</span>
    <span aria-hidden="true">→</span>
  </a>
  <a class="editorial-index__row" href="{{ '/projects/' | relative_url }}" target="_self">
    <span class="editorial-index__label">Projects</span>
    <span class="editorial-index__desc">WiSenseHub and open-source engineering tools.</span>
    <span aria-hidden="true">→</span>
  </a>
  <a class="editorial-index__row editorial-index__row--warm" href="{{ '/blog/' | relative_url }}" target="_self">
    <span class="editorial-index__label">Journal</span>
    <span class="editorial-index__desc">Short notes and essays outside engineering.</span>
    <span aria-hidden="true">→</span>
  </a>
  <a class="editorial-index__row editorial-index__row--warm" href="{{ '/gallery/' | relative_url }}" target="_self">
    <span class="editorial-index__label">Gallery</span>
    <span class="editorial-index__desc">Travel photos, a map of 25 cities, and my piano repertoire.</span>
    <span aria-hidden="true">→</span>
  </a>
</div>
</section>

<section markdown="1">
## Recent updates {#news}

- *2026.10* I completed my research internship at Shokz.
- *2026.08* I joined Shokz as a Research Intern in late August.
- *2026.08* Our paper **PhysDox: Benchmarking LLMs on Physical Feasibility Auditing of Physiological Sensing Protocols** was accepted to the Findings of EMNLP 2026.
- *2026.06* I graduated from UESTC and the University of Glasgow with a bachelor's degree from each.
- *2026.06* Awarded Outstanding Individual in Academic and Scientific Innovation at UESTC.
- *2026.06* Our team was named one of the Top Ten Scientific Innovation Teams of the Year at Glasgow College, UESTC.
- *2026.06* Final-year project **WiFi-LLM** was awarded Outstanding Thesis (Top 10%).
- *2025.10* Our paper **Weak Local Flaw Signal Detection Based on Multiscale Phase Spectrum Reconstruction for Steel Wire Ropes** received the **Best Paper Award** at IEEE PHM Xi'an 2025.
- *2025.05* Our work on nondestructive testing of steel wire ropes received a Gold Medal at the International Exhibition of Inventions Geneva.
</section>
