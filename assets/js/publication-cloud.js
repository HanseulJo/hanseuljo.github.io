const publicationCloud = document.querySelector('[data-publication-cloud]');

if (publicationCloud) {
  const topicStatus = publicationCloud.querySelector('[data-cloud-status]');
  const tagList = publicationCloud.querySelector('#publication-cloud-tags');
  const gap = Number.parseFloat(getComputedStyle(tagList).columnGap);
  let packedWidth;

  // Find the first available position starting from the cloud's vertical center.
  function findTop(word, left, obstacles) {
    let top = -word.height / 2;
    for (const other of obstacles) {
      if (top + word.height + gap <= other.top) break;
      if (left + word.width + gap <= other.left || other.left + other.width + gap <= left) continue;
      top = Math.max(top, other.top + other.height + gap);
    }
    return top;
  }

  function packTags() {
    const width = tagList.getBoundingClientRect().width;
    if (!width || !Number.isFinite(gap)) return;
    packedWidth = width;
    tagList.setAttribute('data-packed', '');

    const words = [...tagList.children]
      .map((element) => {
        const bounds = element.getBoundingClientRect();
        return { element, width: bounds.width, height: bounds.height };
      })
      .filter((word) => word.height > 0);
    const placed = [];
    let radius = 0;

    for (const word of words) {
      const rightmost = width - word.width;
      const lefts = new Set([0, rightmost / 2, rightmost]);
      for (const other of placed) {
        lefts.add(other.left - word.width - gap);
        lefts.add(other.left + other.width + gap);
        lefts.add(other.left);
        lefts.add(other.left + other.width - word.width);
      }
      const mirrored = placed
        .map((other) => ({ left: other.left, width: other.width, height: other.height, top: -other.top - other.height }))
        .sort((a, b) => a.top - b.top);

      let bestScore = Infinity;
      for (const left of lefts) {
        if (left < 0 || left > rightmost) continue;
        const below = findTop(word, left, placed);
        const above = -findTop(word, left, mirrored) - word.height;
        for (const top of [below, above]) {
          const verticalOffset = Math.abs(top + word.height / 2);
          const horizontalOffset = Math.abs(left - rightmost / 2);
          const score = Math.max(radius, verticalOffset + word.height / 2) + verticalOffset * 0.2 + horizontalOffset * 0.04;
          if (score < bestScore) {
            bestScore = score;
            word.left = left;
            word.top = top;
          }
        }
      }

      placed.push(word);
      placed.sort((a, b) => a.top - b.top);
      radius = Math.max(radius, -word.top, word.top + word.height);
    }

    for (const word of placed) {
      word.element.style.left = `${word.left}px`;
      word.element.style.top = `${word.top + radius}px`;
    }
    tagList.style.height = `${radius * 2}px`;
  }

  publicationCloud.addEventListener('click', (event) => {
    const topic = event.target.closest('button[data-topic-count]');
    if (!topic) return;

    publicationCloud.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
    topic.setAttribute('aria-pressed', 'true');
    const count = Number(topic.dataset.topicCount);
    topicStatus.textContent = `${topic.textContent.trim()} · ${count} ${count === 1 ? 'publication' : 'publications'}`;
  });

  packTags();
  const resizeObserver = new ResizeObserver((entries) => {
    if (entries.some((entry) => entry.target !== tagList || entry.contentRect.width !== packedWidth)) {
      packTags();
    }
  });
  resizeObserver.observe(tagList);
  for (const tag of tagList.children) {
    const hue = Math.floor(Math.random() * 360);
    tag.style.setProperty('--topic-color', `hsl(${hue}, 55%, 27%)`);
    resizeObserver.observe(tag);
  }
}
