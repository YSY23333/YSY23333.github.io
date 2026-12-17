---
layout: personal
permalink: /research/
title: Research & Publications
excerpt: Topics I've worked on and papers across physiological sensing, wireless sensing, and nondestructive testing.
---

<section class="content-section" markdown="1">
# Research &amp; Publications {#research}

<div class="research-overview">
  <p class="research-overview__lead">My research focuses on efficient and reliable signal processing and on-device AI for physical-world sensing. Across wearables, wireless environments, and industrial systems, I combine signal physics, compact representation learning, and model distillation so sensing systems hold up under tight compute, noise, and domain shift.</p>
  <div class="research-pillars">
    <a class="research-pillar" href="#physiological-sensing">
      <div class="research-pillar__top">
        <span class="research-pillar__num">01 · Wearables &amp; Health</span>
        <span class="research-pillar__count">2 papers</span>
      </div>
      <p>On-device ECG monitoring, user attribution, and LLM protocol auditing.</p>
    </a>
    <a class="research-pillar" href="#wireless-sensing">
      <div class="research-pillar__top">
        <span class="research-pillar__num">02 · Wireless &amp; Efficient AI</span>
        <span class="research-pillar__count">4 papers</span>
      </div>
      <p>WiFi CSI–SLM alignment, 60 GHz mmWave, and fast diffusion distillation.</p>
    </a>
    <a class="research-pillar" href="#nondestructive-testing">
      <div class="research-pillar__top">
        <span class="research-pillar__num">03 · Industrial NDT</span>
        <span class="research-pillar__count">7 papers</span>
      </div>
      <p>Real-time steel wire rope MFL inspection with physics-guided deep learning.</p>
    </a>
  </div>
</div>

<nav class="jump" aria-label="Research topics">
  <a href="#physiological-sensing">Wearables</a>
  <a href="#wireless-sensing">Wireless sensing</a>
  <a href="#nondestructive-testing">Nondestructive testing</a>
</nav>

<div class="paper-tools" hidden>
  <div class="paper-summary">
    <button type="button" data-group="published" aria-pressed="false"><strong></strong><span>Published</span></button>
    <button type="button" data-group="draft" aria-pressed="false"><strong></strong><span>Manuscripts</span></button>
    <button type="button" data-group="lead" aria-pressed="false"><strong></strong><span>First or co-first</span></button>
  </div>
  <label>Topic<select id="topic"><option value="">All topics</option></select></label>
  <label>Year / status<select id="year"><option value="">All years</option></select></label>
  <output id="matches" aria-live="polite"></output>
  <button type="button" id="reset-papers">Reset</button>
</div>
<p class="paper-legend">† Equal contribution (co-first authors) · * Corresponding author</p>
</section>

<section class="content-section" markdown="1">
## 01 · Wearable and Physiological Sensing {#physiological-sensing}

Using ECG and wearable sensors for physiological monitoring, user attribution, and activity recognition—trying to make measurements hold up across different people and noisy real-world conditions.

<div class="paper-list">
  <article class="paper-card" data-year="2026" data-kind="inproceedings">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/physdox.png' | relative_url }}" alt="PhysDox illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <p class="paper-card__title"><a href="https://aclanthology.org/2026.findings-emnlp.264/" target="_blank" rel="noopener">PhysDox: Benchmarking LLMs on Physical Feasibility Auditing of Physiological Sensing Protocols</a></p>
      <p class="paper-card__authors">He Liu, Boyuan Gu, Shuaiqi Cheng, Haiyang Sun, <strong>Siyu You</strong>, Xuming Hu*</p>
      <p class="paper-card__venue"><em>Findings of the Association for Computational Linguistics: EMNLP 2026</em></p>
      <div class="paper-card__links">
        <a href="https://aclanthology.org/2026.findings-emnlp.264/" target="_blank" rel="noopener">Paper</a>
      </div>
    </div>
  </article>

  <article class="paper-card" data-year="2026" data-kind="article">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/dt4ecg.jpg' | relative_url }}" alt="DT4ECG illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <span class="author-role">Co-first author</span>
      <p class="paper-card__title"><a href="https://doi.org/10.1088/2057-1976/aebbc3" target="_blank" rel="noopener">DT4ECG: A Subject-Aware ECG Monitoring Framework for Joint User Attribution and Human Activity Recognition</a></p>
      <p class="paper-card__authors"><strong>Siyu You</strong>†, Boyuan Gu†, Yanhui Yang, Shuaiqi Cheng, Sheng Yu, Shisheng Guo*</p>
      <p class="paper-card__venue"><em>Biomedical Physics &amp; Engineering Express</em>, vol. 12, no. 6, Art. no. 065017, 2026 · † Equal contribution</p>
      <div class="paper-card__links">
        <a href="https://doi.org/10.1088/2057-1976/aebbc3" target="_blank" rel="noopener">Paper</a>
      </div>
    </div>
  </article>
</div>
</section>

<section class="content-section" markdown="1">
## 02 · Wireless Sensing and Representation Learning {#wireless-sensing}

Working with WiFi CSI and 60 GHz mmWave radar for contactless sensing, alongside multimodal representation learning. My undergraduate thesis (**WiFi-LLM**) received **Outstanding Thesis (Top 10%)**, and **WiSenseHub** pulls together 25 public WiFi sensing datasets in one place.

<div class="paper-list">
  <article class="paper-card" data-year="2026">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/wibridge.jpg' | relative_url }}" alt="WiBridge framework illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <span class="author-role">First author</span>
      <p class="paper-card__title">WiFi-LLM: Aligning Self-Supervised WiFi CSI Representations with Large Language Models for Human Activity Recognition</p>
      <p class="paper-card__authors"><strong>Siyu You</strong></p>
      <p class="paper-card__venue"><em>Undergraduate Thesis</em>, University of Electronic Science and Technology of China &amp; University of Glasgow, 2026 · <strong class="paper-award">Outstanding Thesis (Top 10%)</strong></p>
    </div>
  </article>

  <article class="paper-card" data-year="2025" data-kind="inproceedings">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/mmwave-vmd.jpg' | relative_url }}" alt="mmWave VMD heartbeat estimation illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <p class="paper-card__title"><a href="https://doi.org/10.1109/SMC58881.2025.11342664" target="_blank" rel="noopener">Improved VMD Based Remote Heartbeat Estimation Utilizing 60GHz mmWave Radar</a></p>
      <p class="paper-card__authors">Boyuan Gu, Yanhui Yang, <strong>Siyu You</strong>, Haiyang Sun, Shisheng Guo*</p>
      <p class="paper-card__venue"><em>IEEE International Conference on Systems, Man, and Cybernetics (SMC)</em>, 2025</p>
      <div class="paper-card__links">
        <a href="https://doi.org/10.1109/SMC58881.2025.11342664" target="_blank" rel="noopener">Paper</a>
      </div>
    </div>
  </article>
  <article class="paper-card" data-year="Manuscripts">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/tamedflow.jpg' | relative_url }}" alt="TamedFlow trajectory-aware distillation illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <p class="paper-card__title"><a href="https://arxiv.org/abs/2610.26025" target="_blank" rel="noopener">TamedFlow: Trajectory-Aware Distillation for Teacher-Assisted Diffusion Sampling</a></p>
      <p class="paper-card__authors">Shuaiqi Cheng, Jiahao Zhang, Boyuan Gu, <strong>Siyu You</strong>, Yuxi Chen, Haiying Xu, Zexin Lu, Huiyu Zhou, Xuming Hu*</p>
      <p class="paper-card__venue"><em>arXiv preprint</em> arXiv:2610.26025, 2026</p>
      <div class="paper-card__links">
        <a href="https://arxiv.org/abs/2610.26025" target="_blank" rel="noopener">arXiv</a>
      </div>
    </div>
  </article>
  <article class="paper-card" data-year="Manuscripts">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/prvr-grounding.png' | relative_url }}" alt="Evidence grounding illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <p class="paper-card__title"><a href="https://arxiv.org/abs/2609.08999" target="_blank" rel="noopener">Concentrate After Imagination: Text-Conditioned Evidence Grounding for Partially Relevant Video Retrieval</a></p>
      <p class="paper-card__authors">Shuaiqi Cheng, <strong>Siyu You</strong>, Y. Wu, Y. Chen, Jiahao Zhang, Xuming Hu*</p>
      <p class="paper-card__venue"><em>arXiv preprint</em> arXiv:2609.08999, 2026</p>
      <div class="paper-card__links">
        <a href="https://arxiv.org/abs/2609.08999" target="_blank" rel="noopener">arXiv</a>
      </div>
    </div>
  </article>
</div>
</section>

<section class="content-section content-section--last" markdown="1">
## 03 · Nondestructive Testing {#nondestructive-testing}

Combining magnetic flux leakage (MFL) signals with deep learning and physical priors to spot local flaws and anomalies in steel wire ropes reliably.

<div class="paper-list">
  <article class="paper-card" data-year="2025" data-kind="article">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/as-tfo.png' | relative_url }}" alt="AS-TFO pyramid image fusion illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <span class="author-role">First author</span>
      <p class="paper-card__title"><a href="https://doi.org/10.1109/JSEN.2025.3564297" target="_blank" rel="noopener">Local Flaw Detection with Adaptive Pyramid Image Fusion Across Spatial Sampling Resolution for SWRs</a></p>
      <p class="paper-card__authors"><strong>Siyu You</strong>, Huayi Gou, Leilei Yang, Zhiliang Liu*, Mingjian Zuo</p>
      <p class="paper-card__venue"><em>IEEE Sensors Journal</em>, vol. 25, no. 12, pp. 22138–22150, 2025</p>
      <div class="paper-card__links">
        <a href="https://doi.org/10.1109/JSEN.2025.3564297" target="_blank" rel="noopener">Paper</a>
        <a href="https://github.com/YSY23333/AS-TFO" target="_blank" rel="noopener">Code</a>
      </div>
    </div>
  </article>

  <article class="paper-card" data-year="2025" data-kind="article">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/uca-ilf.jpg' | relative_url }}" alt="Uniform circular array ILF illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <p class="paper-card__title"><a href="https://doi.org/10.1016/j.ndteint.2025.103403" target="_blank" rel="noopener">ILF Diagnosis for Steel Wire Ropes Based on Physical Information under Uniform Circular Array</a></p>
      <p class="paper-card__authors">Leilei Yang, Zhiliang Liu*, <strong>Siyu You</strong>, Mingjian Zuo</p>
      <p class="paper-card__venue"><em>NDT &amp; E International</em>, vol. 155, Art. no. 103403, 2025</p>
      <div class="paper-card__links">
        <a href="https://doi.org/10.1016/j.ndteint.2025.103403" target="_blank" rel="noopener">Paper</a>
      </div>
    </div>
  </article>

  <article class="paper-card" data-year="2025" data-kind="inproceedings">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/signal-matrix-padding.svg' | relative_url }}" alt="Signal matrix with padding rows and boundary arrows" loading="lazy">
    </div>
    <div class="paper-card__body">
      <span class="author-role">First author</span>
      <p class="paper-card__title"><a href="https://ieeexplore.ieee.org/document/11120707/" target="_blank" rel="noopener">A Signal Matrix-Based Local Flaw Detection Framework for Steel Wire Ropes Using Convolutional Neural Networks</a></p>
      <p class="paper-card__authors"><strong>Siyu You</strong>, Leilei Yang, Zixu Kuang, Huayi Gou, Longlong Zhang, Zhiliang Liu*</p>
      <p class="paper-card__venue"><em>IEEE International Conference on Mechatronics and Automation (ICMA)</em>, 2025 · <strong>Oral Presentation</strong></p>
      <div class="paper-card__links">
        <a href="https://ieeexplore.ieee.org/document/11120707/" target="_blank" rel="noopener">Paper</a>
      </div>
    </div>
  </article>

  <article class="paper-card" data-year="2025" data-kind="inproceedings">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/phase-spectrum.jpg' | relative_url }}" alt="Multiscale phase spectrum reconstruction illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <p class="paper-card__title"><a href="https://doi.org/10.1109/PHM-Xian66756.2025.11427823" target="_blank" rel="noopener">Weak Local Flaw Signal Detection Based on Multiscale Phase Spectrum Reconstruction for Steel Wire Ropes</a></p>
      <p class="paper-card__authors">Leilei Yang, <strong>Siyu You</strong>, Hailin Zhou, C. Zhou, H. Liu, C. Wang, Zhiliang Liu*</p>
      <p class="paper-card__venue"><em>IEEE PHM-Xi'an</em>, 2025 · <strong class="paper-award">Best Paper Award</strong></p>
      <div class="paper-card__links">
        <a href="https://doi.org/10.1109/PHM-Xian66756.2025.11427823" target="_blank" rel="noopener">Paper</a>
      </div>
    </div>
  </article>

  <article class="paper-card" data-year="Manuscripts">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/mflformer.svg' | relative_url }}" alt="MFLFormer illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <span class="author-role">First author</span>
      <p class="paper-card__title">MFLFormer: A Circular-Topology-Aware and Physics-Guided Unsupervised Framework for Local Flaw Detection in Steel Wire Ropes</p>
      <p class="paper-card__authors"><strong>Siyu You</strong>, Leilei Yang, Shengbo Xu, Yibo Zhang, W. Wen, B. Du, F. Xie, Zhiliang Liu*</p>
      <p class="paper-card__venue">In revision at <em>IEEE Transactions on Industrial Informatics</em></p>
    </div>
  </article>

  <article class="paper-card" data-year="Manuscripts">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/cfo-mfl.png' | relative_url }}" alt="CFO-MFL tri-axis signals illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <span class="author-role">Co-first author</span>
      <p class="paper-card__title"><a href="https://arxiv.org/abs/2609.15440" target="_blank" rel="noopener">From Time to Channels: Robust and Efficient Local Flaw Detection in Steel Wire Ropes Using Tri-Axis MFL Signals</a></p>
      <p class="paper-card__authors"><strong>Siyu You</strong>†, Yibo Zhang†, W. Wen, B. Du, F. Xie, Zhiliang Liu*</p>
      <p class="paper-card__venue">Under review at <em>IEEE ICASSP 2027</em> · † Equal contribution</p>
      <div class="paper-card__links">
        <a href="https://arxiv.org/abs/2609.15440" target="_blank" rel="noopener">arXiv</a>
        <a href="https://github.com/YSY23333/CFO-MFL-Demo" target="_blank" rel="noopener">Code</a>
      </div>
    </div>
  </article>

  <article class="paper-card" data-year="Manuscripts">
    <div class="paper-card__thumb">
      <img src="{{ '/images/papers/swr-ad.png' | relative_url }}" alt="SWR-AD illustration" loading="lazy">
    </div>
    <div class="paper-card__body">
      <span class="author-role">Co-first author</span>
      <p class="paper-card__title">SWR-AD: Simulation-Supervised Waveform-Aware Anomaly Detection for Steel Wire Rope Inspection</p>
      <p class="paper-card__authors"><strong>Siyu You</strong>†, Yuanke Li†, Jingying Liu, X. Dong, Zhiliang Liu*</p>
      <p class="paper-card__venue">Under review at <em>IEEE Transactions on Instrumentation and Measurement</em> · † Equal contribution</p>
    </div>
  </article>
</div>
</section>

<dialog class="paper-viewer" aria-labelledby="viewer-title">
  <form method="dialog"><button>Close</button></form>
  <h2 id="viewer-title"></h2>
  <img alt="" hidden>
  <pre class="citation" tabindex="0" aria-label="BibTeX" hidden></pre>
  <button type="button" id="copy-citation">Copy BibTeX</button>
</dialog>
