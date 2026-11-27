const archiveSearch = document.querySelector('[data-archive-search]');
const queryInput = archiveSearch.querySelector('input');
const searchStatus = archiveSearch.querySelector('[data-search-status]');

const groups = Array.from(document.querySelectorAll('[data-archive-group]'), (element) => ({
  element,
  entries: Array.from(element.querySelectorAll('[data-archive-entry]'), (entry) => ({
    element: entry,
    text: `${entry.textContent} ${entry.dataset.keywords || ''}`.toLowerCase(),
  })),
}));

function filterArchive() {
  const words = queryInput.value.trim().toLowerCase().split(/\s+/u).filter(Boolean);
  let count = 0;

  for (const group of groups) {
    let visible = 0;
    for (const entry of group.entries) {
      const matches = words.every((word) => entry.text.includes(word));
      entry.element.hidden = !matches;
      if (matches) visible += 1;
    }
    group.element.hidden = visible === 0;
    count += visible;
  }

  searchStatus.textContent = count ? `${count} ${count === 1 ? 'result' : 'results'}` : 'No results found.';
}

queryInput.addEventListener('input', filterArchive);
archiveSearch.querySelector('[data-search-clear]').addEventListener('click', () => {
  queryInput.value = '';
  filterArchive();
  queryInput.focus();
});
filterArchive();
archiveSearch.hidden = false;
