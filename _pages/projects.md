---
layout: personal
permalink: /projects/
title: Projects
excerpt: Open-source tools and research infrastructure for sensing systems.
---

<section class="content-section content-section--last" markdown="1">
# Projects {#projects}

<div class="project-card">
  <div class="project-cover">
    <p class="project-card__eyebrow">WiFi Sensing · Open-Source Infrastructure</p>
    <h2>WiSenseHub</h2>
    <p class="project-card__subtitle">A unified data hub for WiFi sensing</p>
  </div>
  <p>An open-source collaboration with Prof. Hanqing Guo at Indiana University Bloomington, unifying 25 public WiFi sensing datasets under standardized CSI representations, dataset-specific adapters, preprocessing pipelines, cross-domain evaluation protocols, automated conversion, quality checks, and interactive visualization.</p>
  <div class="project-card__meta">
    <span><strong>Coverage:</strong> 25 public datasets</span>
    <span><strong>Stack:</strong> Python, PyTorch</span>
    <span><strong>Collaboration:</strong> Indiana University Bloomington</span>
  </div>
  <div class="project-card__links">
    <a href="https://github.com/YSY23333/WiSenseHub" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>
    <a href="https://ysy23333.github.io/WiSenseHub/" target="_blank" rel="noopener">Project website <i class="fas fa-external-link-alt" aria-hidden="true"></i></a>
  </div>
</div>

<div class="project-card">
  <div class="project-cover project-cover--piano">
    <p class="project-card__eyebrow">Music · Interactive Practice Studio</p>
    <h2>PianoLens</h2>
    <p class="project-card__subtitle">Turn any piano sheet music into an interactive practice companion</p>
  </div>
  <p>Import printed PDFs, scanned scores, or MusicXML to listen to any passage, practice left and right hands separately, loop and slow down tricky measures, read built-in musical marking tips, and automatically spot scan mistakes—all offline on your own machine.</p>
  <div class="project-card__meta">
    <span><strong>Platform:</strong> macOS &amp; Web</span>
    <span><strong>Highlights:</strong> Hand separation, looping, tempo &amp; offline coaching</span>
    <span><strong>Privacy:</strong> 100% local &amp; open-source</span>
  </div>
  <div class="project-card__links">
    <a href="https://github.com/YSY23333/PianoLens" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>
    <a href="https://ysy23333.github.io/PianoLens/" target="_blank" rel="noopener">Project website <i class="fas fa-external-link-alt" aria-hidden="true"></i></a>
    <a href="https://ysy23333.github.io/PianoLens/demo/" target="_blank" rel="noopener">Live demo <i class="fas fa-external-link-alt" aria-hidden="true"></i></a>
  </div>
</div>

<div class="projects-grid">
  <div class="project-card">
    <p class="project-card__eyebrow">Nondestructive Testing · IEEE ICASSP 2027</p>
    <h2>CFO-MFL-Demo</h2>
    <p class="project-card__subtitle">Minimal tri-axis MFL demo for steel wire rope inspection</p>
    <div class="project-card__thumb">
      <img src="{{ '/images/papers/cfo-mfl.png' | relative_url }}" alt="CFO-MFL tri-axis signals illustration" loading="lazy">
    </div>
    <p>Lightweight Python demonstration accompanying our paper on channel-first temporal-offset modeling for tri-axis magnetic flux leakage (MFL) signals, featuring a real inspection example for robust local flaw detection.</p>
    <div class="project-card__links">
      <a href="https://github.com/YSY23333/CFO-MFL-Demo" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>
      <a href="https://arxiv.org/abs/2609.15440" target="_blank" rel="noopener">arXiv <i class="fas fa-external-link-alt" aria-hidden="true"></i></a>
    </div>
  </div>

  <div class="project-card">
    <p class="project-card__eyebrow">Nondestructive Testing · IEEE Sensors Journal 2025</p>
    <h2>AS-TFO</h2>
    <p class="project-card__subtitle">Adaptive pyramid image fusion across spatial resolution</p>
    <div class="project-card__thumb">
      <img src="{{ '/images/papers/as-tfo.png' | relative_url }}" alt="AS-TFO pyramid image fusion illustration" loading="lazy">
    </div>
    <p>Official MATLAB implementation for steel wire rope local flaw detection using adaptive pyramid image fusion across spatial sampling resolutions, addressing multi-resolution inspection consistency.</p>
    <div class="project-card__links">
      <a href="https://github.com/YSY23333/AS-TFO" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>
      <a href="https://doi.org/10.1109/JSEN.2025.3564297" target="_blank" rel="noopener">Paper <i class="fas fa-external-link-alt" aria-hidden="true"></i></a>
    </div>
  </div>

  <div class="project-card">
    <p class="project-card__eyebrow">Undergraduate Thesis · Outstanding Thesis (Top 10%)</p>
    <h2>WiFi-LLM</h2>
    <p class="project-card__subtitle">Bridging WiFi CSI and large language models</p>
    <div class="project-card__thumb">
      <img src="{{ '/images/papers/wibridge.jpg' | relative_url }}" alt="WiFi-LLM framework illustration" loading="lazy">
    </div>
    <p>Senior undergraduate thesis project exploring how large language models can align with and reason over WiFi Channel State Information (CSI) for contactless human sensing and activity understanding.</p>
    <div class="project-card__meta">
      <span><strong>Award:</strong> Outstanding Thesis (Top 10%)</span>
      <span><strong>Domain:</strong> WiFi CSI, Multimodal LLM</span>
    </div>
    <div class="project-card__links">
      <a href="{{ '/research/#wireless-sensing' | relative_url }}">Research details →</a>
    </div>
  </div>
</div>
</section>
