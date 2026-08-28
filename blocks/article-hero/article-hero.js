export default function decorate(block) {
  const rows = [...block.children];

  let pictureElement = null;
  let categoryText = 'Origem';
  let titleText = '';
  let dateText = '';
  let readTimeText = '';
  let excerptText = '';
  let backLinkHref = '/hub';
  let backLinkLabel = '← Voltar ao Hub';

  rows.forEach((row) => {
    const cols = [...row.children];
    if (cols.length === 0) return;

    const firstCol = cols[0];
    const pic = firstCol.querySelector('picture') || (cols[1] && cols[1].querySelector('picture'));
    if (pic && !pictureElement) {
      pictureElement = pic;
    }

    const heading = row.querySelector('h1, h2, h3, h4');
    if (heading && !titleText) {
      titleText = heading.textContent.trim();
    }

    const link = row.querySelector('a');
    if (link && (link.textContent.toLowerCase().includes('hub') || link.textContent.toLowerCase().includes('voltar'))) {
      backLinkHref = link.getAttribute('href') || '/hub';
      backLinkLabel = link.textContent.trim();
    }

    cols.forEach((col) => {
      const pElements = [...col.querySelectorAll('p')];
      pElements.forEach((p) => {
        const text = p.textContent.trim();
        if (text.toLowerCase().includes('min de leitura') || text.toLowerCase().includes('min read')) {
          readTimeText = text;
        } else if (text.match(/\d{1,2}\s+de\s+[a-zA-ZçÇ]+\s+de\s+\d{4}/i) || text.match(/\d{2}\/\d{2}\/\d{4}/)) {
          dateText = text;
        } else if (['origem', 'preparo', 'produtores'].includes(text.toLowerCase())) {
          categoryText = text;
        } else if (text.length > 30 && !titleText.includes(text) && !excerptText) {
          excerptText = text;
        }
      });
    });
  });

  if (!titleText) {
    const fallbackHeading = block.querySelector('h1, h2, h3, h4, strong');
    if (fallbackHeading) {
      titleText = fallbackHeading.textContent.trim();
    } else {
      titleText = document.title ? document.title.split('—')[0].trim() : 'Artigo Especial';
    }
  }

  const container = document.createElement('div');
  container.className = 'bruma-article-hero-container';

  const coverSection = document.createElement('section');
  coverSection.className = 'bruma-article-hero-cover';

  if (pictureElement) {
    pictureElement.classList.add('bruma-article-hero-image');
    coverSection.appendChild(pictureElement);
  } else {
    const placeholder = document.createElement('div');
    placeholder.className = 'bruma-article-hero-placeholder';
    coverSection.appendChild(placeholder);
  }

  const gradient = document.createElement('div');
  gradient.className = 'bruma-article-hero-gradient';
  coverSection.appendChild(gradient);

  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'bruma-article-hero-content-wrapper';

  const content = document.createElement('div');
  content.className = 'bruma-article-hero-content';

  const badge = document.createElement('span');
  badge.className = 'bruma-article-hero-category';
  badge.textContent = categoryText;
  content.appendChild(badge);

  const title = document.createElement('h1');
  title.className = 'bruma-article-hero-title';
  title.textContent = titleText;
  content.appendChild(title);

  contentWrapper.appendChild(content);
  coverSection.appendChild(contentWrapper);
  container.appendChild(coverSection);

  const bodyIntro = document.createElement('article');
  bodyIntro.className = 'bruma-article-hero-body-intro';

  const metaBar = document.createElement('div');
  metaBar.className = 'bruma-article-hero-meta-bar';

  if (dateText) {
    const dateSpan = document.createElement('span');
    dateSpan.className = 'bruma-article-hero-date';
    dateSpan.textContent = dateText;
    metaBar.appendChild(dateSpan);
  }

  if (dateText && readTimeText) {
    const separator = document.createElement('span');
    separator.className = 'separator';
    separator.textContent = '·';
    metaBar.appendChild(separator);
  }

  if (readTimeText) {
    const readTimeSpan = document.createElement('span');
    readTimeSpan.className = 'bruma-article-hero-read-time';
    readTimeSpan.textContent = readTimeText;
    metaBar.appendChild(readTimeSpan);
  }

  const backLink = document.createElement('a');
  backLink.className = 'bruma-article-hero-back-link';
  backLink.href = backLinkHref;
  backLink.textContent = backLinkLabel;
  metaBar.appendChild(backLink);

  bodyIntro.appendChild(metaBar);

  if (excerptText) {
    const excerpt = document.createElement('p');
    excerpt.className = 'bruma-article-hero-excerpt';
    excerpt.textContent = excerptText;
    bodyIntro.appendChild(excerpt);
  }

  container.appendChild(bodyIntro);

  block.textContent = '';
  block.appendChild(container);
}