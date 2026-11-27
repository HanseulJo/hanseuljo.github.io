---
title: "Position Coupling: Improving Length Generalization of Arithmetic Transformers Using Task Structure"
collection: publications
permalink: /publication/Position-Coupling
date: 2024-09-26
toc: true
toc_sticky: true
authors:
    - me*
    - JC*
    - PranjalA
    - SrinadhB
    - AnupamG
    - CY
venue: <a href="https://neurips.cc/Conferences/2024"><b>NeurIPS 2024</b></a> (Short version at ICML 2024 Workshop on <a href="https://longcontextfm.github.io"> Long-Context Foundation Models (LCFM)</a>)
award: 
paperurl: https://openreview.net/forum?id=5cIRdGM1uG
arxiv: https://arxiv.org/abs/2405.20671
pdf: https://openreview.net/pdf?id=5cIRdGM1uG
code: HanseulJo/position-coupling
doi: "10.48550/arXiv.2405.20671"
scholar: "qjMakFHDy7sC"
x:
linkedin: https://www.linkedin.com/posts/hanseul-cho_icml2024-activity-7257572668348981250-qP5f
categories: 
    - NeurIPS
    - ICML Workshop
tags:
    - Transformers
    - Generalizability
    - Length Generalization
    - Position Coupling
    - Positional Encoding
    - Out-of-distribution Generalization
    - Arithmetic Tasks
    - Algorithmic Tasks
---
<!-- markdownlint-disable MD033 -->

<br>
📣💁🏻‍♂️ Interested? Please check out our **multi-position extension of Position Coupling with scratchpads** [(Click here to see the paper)](/publication/Position-Coupling-Scratchpad) for extending the scope of generalization in both summand *lengths* and their ***count***!

## Main Figures

![Position_Coupling1](/assets/img/position-coupling/Addition_EM_Method_Comparison.png)
  
![Position_Coupling2](/assets/img/position-coupling/Addition_EM_median_Large.png)
  
![Position_Coupling3](/assets/img/position-coupling/PositionCouplingForAddition.png)

## Abstract

Even for simple arithmetic tasks like integer addition, it is challenging for Transformers to generalize to longer sequences than those encountered during training. To tackle this problem, we propose position coupling, a simple yet effective method that directly embeds the structure of the tasks into the positional encoding of a (decoder-only) Transformer. Taking a departure from the vanilla absolute position mechanism assigning unique position IDs to each of the tokens, we assign the same position IDs to two or more "relevant" tokens; for integer addition tasks, we regard digits of the same significance as in the same position. On the empirical side, we show that with the proposed position coupling, our models trained on 1 to 30-digit additions can generalize up to 200-digit additions (6.67x of the trained length). On the theoretical side, we prove that a 1-layer Transformer with coupled positions can solve the addition task involving exponentially many digits, whereas any 1-layer Transformer without positional information cannot entirely solve it. We also demonstrate that position coupling can be applied to other algorithmic tasks such as Nx2 multiplication and a two-dimensional task. Our code is available at [github.com/HanseulJo/position-coupling](https://github.com/HanseulJo/position-coupling).

## Poster

![Position_Coupling4](/assets/img/position-coupling/Poster_PoCo_NeurIPS2024.png)

## Slides

<iframe title="Presentation slides" loading="lazy" src="https://www.slideshare.net/slideshow/embed_code/key/iNEl39UaLR9HAF" width="960" height="540" frameborder="0" marginwidth="0" marginheight="0" scrolling="no" style="border:1px solid #CCC; border-width:1px; margin-bottom:5px; max-width: 100%;" allowfullscreen> </iframe> <div style="margin-bottom:5px"> </div>

<p class="embed-link"><a href="https://www.slideshare.net/slideshow/embed_code/key/iNEl39UaLR9HAF">Open slides</a></p>

## Read the Full Paper

<object data="{{ page.pdf }}" width="960" height="1000" type='application/pdf'></object>

<p class="embed-link"><a href="{{ page.pdf }}">Open paper PDF</a></p>
