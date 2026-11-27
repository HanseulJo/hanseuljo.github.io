---
title: "Convergence and Implicit Bias of Gradient Descent on Continual Linear Classification"
collection: publications
permalink: /publication/Continual-Linear-Classfication-GD
date: 2025-01-23
toc: true
toc_sticky: true
authors:
    - Hyunji Jung*
    - me*
    - CY
venue: <a href="https://iclr.cc/Conferences/2025"><b>ICLR 2025</b></a>
award: <b>Best Paper Award</b> at the 2024 Joint Conference of Korean Artificial Intelligence Association (<a href="https://aiassociation.kr/Conference/ConferenceView.asp?AC=0&CODE=CC20240901&CpPage=282#CONF">JKAIA 2024</a>)
paperurl: https://openreview.net/forum?id=DTqx3iqjkz
arxiv: https://arxiv.org/abs/2504.12712
pdf: https://openreview.net/pdf?id=DTqx3iqjkz
code:
x:
linkedin:
doi: "10.48550/arXiv.2504.12712"
scholar: "WF5omc3nYNoC"
categories: 
    - ICLR
    - ArXiv
    - KAIA
tags:
    - Continual Learning
    - Sequential Learning
    - Adaptability
    - Optimization
    - Gradient Descent
    - Linear Classification
    - Convergence
    - Implicit Bias
---
<!-- markdownlint-disable MD033 -->

## Abstract

We study continual learning on multiple linear classification tasks by sequentially running gradient descent (GD) for a fixed budget of iterations per each given task. When all tasks are jointly linearly separable and are presented in a cyclic/random order, we show the directional convergence of the trained linear classifier to the **joint (offline) max-margin** solution. This is surprising because GD training on a single task is implicitly biased towards the individual max-margin solution for the task, and the direction of the joint max-margin solution can be largely different from these individual solutions. Additionally, when tasks are given in a cyclic order, we present a non-asymptotic analysis on **cycle-averaged forgetting**, revealing that (1) alignment between tasks is indeed closely tied to catastrophic forgetting and backward knowledge transfer and (2) the amount of forgetting vanishes to zero as the cycle repeats. Lastly, we analyze the case where the tasks are no longer jointly separable and show that the model trained in a cyclic order converges to the unique minimum of the joint loss function.

## Poster

![Continual_GD](/assets/img/continual-linear-classification-gd/Poster_ICLR2025_CL.png)

## Slides

<iframe title="Presentation slides" loading="lazy" src="https://iclr.cc/media/iclr-2025/Slides/30455.pdf" width="960" height="540" style="max-width: 100%;"> </iframe>

<p class="embed-link"><a href="https://iclr.cc/media/iclr-2025/Slides/30455.pdf">Open slides</a></p>
For mobile: [**View PDF**](https://iclr.cc/media/iclr-2025/Slides/30455.pdf)

## Read the Full Paper

<object data="{{ page.pdf }}" width="960" height="1000" type='application/pdf'></object>

<p class="embed-link"><a href="{{ page.pdf }}">Open paper PDF</a></p>
