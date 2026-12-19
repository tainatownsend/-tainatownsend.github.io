function node(tag, text, className) {
  const item = document.createElement(tag);
  if (text) item.textContent = text;
  if (className) item.className = className;
  return item;
}
async function read(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error('File unavailable');
  return response.text();
}
function fields(text) {
  const data = {};
  for (const line of text.split(/\r?\n/)) {
    const colon = line.indexOf(':');
    if (colon > 0) data[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return data;
}
function entries(text) {
  return text.split(/^## +/m).slice(1).map(block => {
    const [title, ...lines] = block.trim().split(/\r?\n/);
    return {title, ...fields(lines.join('\n'))};
  });
}
function link(label, href, className) {
  const a = node('a', label, className);
  a.href = href;
  return a;
}
function list(text) {
  return (text || '').split('|').map(word => word.trim()).filter(Boolean);
}
function expertisePanel(title, artwork, className = '') {
  const panel = node('article','','expertise-panel ' + className);
  const heading = node('div','','expertise-heading');
  const icon = node('span','','expertise-icon');
  icon.setAttribute('aria-hidden','true');
  icon.innerHTML = artwork;
  heading.append(icon,node('h3',title));
  panel.append(heading);
  return panel;
}
function educationList(entries) {
  const items = node('ul','','education-list');
  const ordered = [...entries].sort((a,b) => Number(b.status === 'in progress') - Number(a.status === 'in progress') || (b.year || b.expectedCompletion || 0) - (a.year || a.expectedCompletion || 0));
  for (const entry of ordered) {
    const item = node('li','',entry.status === 'in progress' ? 'education-current' : '');
    item.append(node('span',entry.title,'education-degree'),node('span',entry.institution,'education-institution'));
    if (entry.location) item.append(node('span',entry.location,'education-location'));
    if (entry.status === 'in progress') {
      item.append(node('span','In progress','education-status'),node('span','Expected completion ' + entry.expectedCompletion,'education-expected'));
    } else {
      item.append(node('span',[entry.year,entry.duration].filter(Boolean).join(' · '),'education-meta'));
    }
    items.append(item);
  }
  return items;
}
async function profile() {
  const [profileText, qualificationsText] = await Promise.all([read('profile.txt'),read('qualifications.json')]);
  const data = fields(profileText);
  const qualifications = JSON.parse(qualificationsText);
  document.querySelector('#bio').textContent = data.Bio;
  const artwork = {
    practice: '<svg viewBox="0 0 24 24"><path d="M4 19V5m0 14h16M8 15v-4m5 4V7m5 8V4"/></svg>',
    tools: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="m8 10 3 2-3 2m6 1h3"/></svg>',
    education: '<svg viewBox="0 0 24 24"><path d="m3 9 9-5 9 5-9 5-9-5Zm4 3v5c3 2 7 2 10 0v-5m4-3v7"/></svg>',
    international: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6.5h14M5 17.5h14"/></svg>',
    certifications: '<svg viewBox="0 0 24 24"><path d="m12 3 3 2 3.5.5.5 3.5 2 3-2 3-.5 3.5-3.5.5-3 2-3-2-3.5-.5-.5-3.5-2-3 2-3L5.5 5.5 9 5l3-2Z"/><path d="m8.5 12 2.3 2.3 4.7-4.7"/></svg>',
    languages: '<svg viewBox="0 0 24 24"><path d="M4 4h16v12H9l-5 4V4Zm3 4h10M7 12h7"/></svg>'
  };
  const expertise = document.querySelector('#expertise');
  const qualificationsPanel = document.querySelector('#qualifications');
  for (const [name,key] of [['Areas of practice','practice'],['Tools','tools']]) {
    const panel = expertisePanel(name,artwork[key]);
    const items = node('ul','',name === 'Tools' ? 'tools-list' : 'practice-list');
    list(data[name]).forEach(value => items.append(node('li',value)));
    panel.append(items);
    expertise.append(panel);
  }
  for (const [title,key,icon] of [['Education','education','education'],['International education','internationalEducation','international']]) {
    const panel = expertisePanel(title,artwork[icon],'expertise-wide');
    panel.append(educationList(qualifications[key]));
    qualificationsPanel.append(panel);
  }
  const certifications = expertisePanel('Scrum certifications',artwork.certifications,'expertise-wide expertise-compact');
  const certificationList = node('ul','','certification-list');
  for (const certificate of qualifications.certifications) {
    const item = node('li');
    const credential = link('',certificate.link,'certification-row');
    credential.setAttribute('aria-label','View credential: ' + certificate.title);
    const badge = node('span',certificate.shortName,'certification-badge');
    badge.setAttribute('aria-hidden','true');
    const content = node('span','','certification-content');
    content.append(node('span',certificate.title,'certification-title'),node('span',certificate.issuer + ' · ' + certificate.issued,'qualification-caption'));
    credential.append(badge,content);
    item.append(credential);
    certificationList.append(item);
  }
  certifications.append(certificationList);
  qualificationsPanel.append(certifications);
  const languages = expertisePanel('Languages',artwork.languages,'expertise-wide expertise-compact');
  const languageList = node('ul','','language-list');
  const languageCodes = {Portuguese:'PT',English:'EN',Spanish:'ES'};
  const proficiencyLabels = {'Native or bilingual proficiency':'Native / bilingual','Full professional proficiency':'Full professional'};
  for (const language of qualifications.languages) {
    const item = node('li');
    const badge = node('span',languageCodes[language.name] || language.name.slice(0,2).toUpperCase(),'language-badge');
    badge.setAttribute('aria-hidden','true');
    const content = node('span','','language-content');
    const level = node('span',proficiencyLabels[language.proficiency] || language.proficiency,'language-proficiency');
    level.title = language.proficiency;
    level.setAttribute('aria-label',language.proficiency);
    content.append(node('span',language.name,'language-name'),level);
    item.append(badge,content);
    languageList.append(item);
  }
  languages.append(languageList);
  qualificationsPanel.append(languages);
  for (const name of ['GitHub', 'LinkedIn', 'Medium', 'Email']) {
    if (!data[name]) continue;
    const href = name === 'Email' ? 'mailto:' + data.Email : data[name];
    const icon = link('', href, 'social-icon');
    const image = node('img');
    image.src = 'assets/' + name.toLowerCase() + '.svg';
    image.width = 22;
    image.height = 22;
    image.alt = '';
    icon.append(image);
    const label = name === 'Medium' && data.Medium === 'https://medium.com/' ? 'Medium homepage' : name;
    icon.setAttribute('aria-label', label);
    icon.title = label;
    document.querySelector('#portrait-links').append(icon);
    const contact = link(name === 'Email' ? data.Email : name, href);
    document.querySelector(name === 'Email' ? '#contact-email' : '#socials').append(contact);
  }
  document.querySelector('#socials').append(link('Resume', 'resume.pdf', 'contact-resume'));
}
async function projects() {
  const cards = document.querySelector('#cards');
  const items = entries(await read('projects.md'));
  const technicalCards = document.querySelector('#technical-cards');
  cards.replaceChildren();
  if (technicalCards) technicalCards.replaceChildren();
  let dataCount = 0;
  let technicalCount = 0;
  for (const project of items) {
    const card = node('article','','card');
    const img = node('img');
    img.src = project.Image;
    img.alt = project.Alt || project.title;
    img.width = 680;
    img.height = 400;
    img.loading = 'lazy';
    const cover = project.Output ? link('', project.Output, 'project-cover') : node('div', '', 'project-cover');
    if (project.Output) cover.setAttribute('aria-label', 'Explore ' + project.title);
    cover.append(img);
    const body = node('div','','body');
    const heading = node('h3');
    heading.append(project.Output ? link(project.title, project.Output, 'project-title') : document.createTextNode(project.title));
    body.append(node('p',project.Status,'project-status'),heading,node('p',project.Overview,'copy'));
    const tags = node('ul','','tags');
    list(project.Tags).forEach(tag => tags.append(node('li',tag)));
    const actions = node('div','','actions');
    if (project.Output) {
      const output = link('View project',project.Output,'button primary');
      output.setAttribute('aria-label', 'View project: ' + project.title);
      actions.append(output);
    }
    if (project.Details) {
      const destination = /^cases\/[a-z\d_-]+\.md$/i.test(project.Details)
        ? 'details.html?file=' + encodeURIComponent(project.Details) : project.Details;
      const notes = link('Case notes',destination,'text-link');
      notes.setAttribute('aria-label', 'Case notes: ' + project.title);
      actions.append(notes);
    }
    body.append(tags,actions);
    card.append(cover,body);
    const technical = (project.Category || '').toLowerCase() === 'technical products';
    (technical && technicalCards ? technicalCards : cards).append(card);
    if (technical) technicalCount++; else dataCount++;
  }
  if (!dataCount) cards.textContent = 'Selected case studies coming soon.';
  if (technicalCards && !technicalCount) technicalCards.textContent = 'Technical products will appear here.';
}
async function publications() {
  const items = entries(await read('publications.md'));
  const target = document.querySelector('#papers');
  const categories = [...new Set(items.map(paper => paper.Category || 'Medium'))];
  for (const category of categories) {
    const group = node('div','',category === 'Medium' ? 'publication-group medium-group' : 'publication-group');
    const categoryHeading = node('h3', category === 'Medium' ? 'On Medium' : category, 'publication-category');
    const grid = node('div','','publication-grid');
    for (const paper of items.filter(item => (item.Category || 'Medium') === category)) {
      const row = node('article','','publication-card');
      const heading = node('h4');
      heading.append(paper.Link ? link(paper.title,paper.Link) : document.createTextNode(paper.title));
      const meta = node('div','','paper-meta');
      if (paper.Year) meta.append(node('span',paper.Year,'paper-year'));
      if (paper.Venue) meta.append(node('span',paper.Venue));
      if (meta.childElementCount) row.append(meta);
      row.append(heading,node('p',paper.Summary,'paper-summary'));
      if (paper.Method) row.append(node('p',paper.Method,'paper-method'));
      if (paper.Link) {
        const articleLink = link(paper.Action || (category === 'Medium' ? 'Read on Medium' : 'Read publication'),paper.Link,'paper-link');
        articleLink.setAttribute('aria-label', paper.Link === 'https://medium.com/' ? 'Visit Medium homepage' : 'Read: ' + paper.title);
        row.append(articleLink);
      }
      grid.append(row);
    }
    group.append(categoryHeading,grid);
    target.append(group);
  }
  if (!items.length) target.textContent = 'No publications listed yet.';
}
for (const [load,id] of [[profile,'bio'],[projects,'cards'],[publications,'papers']]) {
  load().catch(() => { document.getElementById(id).textContent = 'Unable to load this section. Please refresh the page.'; if (id === 'cards') document.getElementById('technical-cards').textContent = 'Unable to load technical products. Please refresh the page.'; });
}

document.querySelector('#copyright-year').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu(restoreFocus = false) {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
  if (restoreFocus) menuToggle.focus();
}
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', event => {
  const anchor = event.target.closest('a');
  if (!anchor) return;
  if (menuToggle.getAttribute('aria-expanded') === 'true' && anchor.hash) {
    const target = document.getElementById(anchor.hash.slice(1));
    if (target) {
      target.tabIndex = -1;
      target.focus({preventScroll: true});
    }
  }
  closeMenu();
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
const desktop = matchMedia('(min-width: 851px)');
desktop.addEventListener('change', () => closeMenu());
if ('IntersectionObserver' in window) {
  const sections = [...document.querySelectorAll('main > section[id], .footer-contact[id]')];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      navigation.querySelectorAll('a[href^="#"]').forEach(a => {
        if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
  }, {rootMargin: '-10% 0px -65% 0px', threshold: 0});
  sections.forEach(section => observer.observe(section));
}
