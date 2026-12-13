const tools = document.querySelector('.paper-tools');
const topic = document.querySelector('#topic');
const year = document.querySelector('#year');
const viewer = document.querySelector('.paper-viewer');
const image = viewer.querySelector('img');
const citation = viewer.querySelector('textarea');
const copy = document.querySelector('#copy-citation');
const papers = [...document.querySelectorAll('.paper-card')];
const groups = [...document.querySelectorAll('.paper-list')].map(list => list.closest('section'));

function filterPapers() {
  let count = 0;
  for (const group of groups) {
    const heading = group.querySelector('h2');
    for (const paper of group.querySelectorAll('.paper-card')) {
      paper.hidden = Boolean((topic.value && topic.value !== heading.id) ||
        (year.value && year.value !== paper.dataset.year));
      if (!paper.hidden) count++;
    }
    group.hidden = !group.querySelector('.paper-card:not([hidden])');
  }
  document.querySelector('#matches').textContent = count === 0 ? 'No matches' :
    count + (count === 1 ? ' result' : ' results');
}

function bibtex(paper, title) {
  const authors = paper.querySelector('.paper-card__authors').textContent.replaceAll('†', '').split(', ');
  const venue = paper.querySelector('.paper-card__venue');
  const link = paper.querySelector('.paper-card__title a');
  const key = authors[0].split(' ').pop() + paper.dataset.year + title.match(/\w+/)[0];
  const fields = {
    title: '{' + title + '}',
    author: authors.join(' and '),
    year: paper.dataset.year,
    [paper.dataset.kind === 'article' ? 'journal' : 'booktitle']: venue.querySelector('em').textContent,
    url: link.href
  };
  if (link.hostname === 'doi.org') fields.doi = link.pathname.slice(1);
  const info = venue.textContent;
  const volume = info.match(/vol\. (\d+)/);
  const issue = info.match(/no\. (\d+)/);
  const pages = info.match(/pp\. (\d+)–(\d+)/);
  if (volume) fields.volume = volume[1];
  if (issue) fields.number = issue[1];
  if (pages) fields.pages = pages[1] + '--' + pages[2];
  const lines = Object.entries(fields).map(([name, value]) =>
    '  ' + name + ' = {' + value.replaceAll('&', '\\&') + '}');
  return '@' + paper.dataset.kind + '{' + key + ',\n' + lines.join(',\n') + '\n}';
}

function openViewer(title, figure, text) {
  viewer.querySelector('h2').textContent = title;
  image.hidden = !figure;
  if (figure) {
    image.src = figure.src;
    image.alt = figure.alt;
  }
  citation.hidden = copy.hidden = !text;
  citation.value = text || '';
  copy.textContent = 'Copy BibTeX';
  viewer.showModal();
}

copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(citation.value);
    copy.textContent = 'Copied';
  } catch {
    citation.focus();
    citation.select();
    copy.textContent = 'Selected · copy manually';
  }
};

for (const group of groups) {
  const heading = group.querySelector('h2');
  const shortcut = document.querySelector('.jump a[href="#' + heading.id + '"]');
  topic.add(new Option(shortcut?.textContent || heading.textContent, heading.id));
}
for (const value of new Set(papers.map(paper => paper.dataset.year))) {
  year.add(new Option(value, value));
}
for (const paper of papers) {
  const title = paper.querySelector('.paper-card__title').textContent;
  const thumb = paper.querySelector('.paper-card__thumb');
  const enlarge = document.createElement('button');
  enlarge.className = 'enlarge';
  enlarge.setAttribute('aria-label', 'Enlarge figure for ' + title);
  enlarge.onclick = () => openViewer(title, thumb.querySelector('img'));
  thumb.append(enlarge);
  if (paper.dataset.kind) {
    const cite = document.createElement('button');
    cite.textContent = 'BibTeX';
    cite.onclick = () => openViewer(title, null, bibtex(paper, title));
    paper.querySelector('.paper-card__links').append(cite);
  }
}
topic.onchange = year.onchange = filterPapers;
document.querySelector('#reset-papers').onclick = () => {
  topic.value = year.value = '';
  filterPapers();
};
tools.previousElementSibling.hidden = true;
tools.hidden = false;
filterPapers();
