const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const imageModal = document.querySelector('.image-modal');
const modalImage = document.querySelector('.modal-image');
const modalDetails = document.querySelector('.modal-details');
const modalTitle = document.querySelector('#lightbox-title');
const modalDescription = document.querySelector('#lightbox-description');
const modalClose = document.querySelector('.modal-close');
const catalogGroups = document.querySelector('#catalog-groups');
const modelCount = document.querySelector('.count-value');
const countLabel = document.querySelector('.count-label');
let lastImageTrigger = null;
let isClosingPreview = false;
let currentLanguage = 'en';
let currentCatalog = {};
let siteLinksData = {};

try {
  currentLanguage = localStorage.getItem('fabbery-language') === 'ru' ? 'ru' : 'en';
} catch {
  currentLanguage = 'en';
}

const translations = {
  en: {
    brandName: 'FABBERY',
    pageTitle: 'FABBERY — 3D models for printing',
    pageDescription: 'FABBERY — original 3D models designed to take shape.',
    countLabel: 'models released', heroTitle: 'Welcome to fabbery', heroSubtitle: 'Explore the catalogue of models that take shape',
    joinPlatform: 'Join Patreon',
    heroNote1Title: 'Small worlds', heroNote1Text: 'Tiny characters, collectibles and playful objects.',
    heroNote2Title: 'Built to scale', heroNote2Text: 'From architectural miniatures to display models.',
    heroNote3Title: 'Design with purpose', heroNote3Text: 'Form, function and printability considered together.',
    heroNote4Title: 'Room to explore', heroNote4Text: 'New ideas can move from one category to another.',
    platformsTitle: 'More from the studio', platformsIntro: 'Browse open designs, visual work, short videos and expanded catalog access.',
    makerworldText: 'Open designs and printable models.', makerworldCta: 'Browse MakerWorld',
    pinterestText: 'A gallery of models, renders and photos.', pinterestCta: 'View the gallery',
    tiktokText: 'Short videos, process clips and studio moments.', tiktokCta: 'Watch on TikTok',
    membershipCardTitle: 'Patreon', membershipCardText: 'Extended catalog access and commercial-use options.', membershipCardCta: 'Open Patreon',
    otherMembershipNote: 'For the Russian-language version, membership is available on Boosty.', otherMembershipCta: 'Visit Boosty',
    collabTitle: 'Commissions & collaborations', collabText: "Have an idea for a custom 3D model, architectural miniature or product design? Let's discuss how to bring it to life together.",
    writeEmail: 'Write an email', copySuccess: 'Email copied', copyFailure: 'Could not copy email',
    benefitsTitle: 'What you get with Patreon',
    benefitsIntro: 'All models featured here are included in my paid Patreon membership - join the community and discover access to the full collection',
    benefit1Title: 'Full collection access', benefit1Text: 'Access to the complete collection of fabbery designs',
    benefit2Title: 'Vote on upcoming designs', benefit2Text: 'Help shape future releases by voting on new designs',
    benefit3Title: 'Commercial use and sales', benefit3Text: 'Permission to use the models commercially and sell your printed creations',
    membershipDetails: 'Besides the models themselves, the paid Patreon membership also includes my personal 3MF file, with settings adapted and tested by me on a Bambu Lab A1 mini, as well as high-quality photos and renders you can use for personal and commercial purposes.',
    catalogTitle: 'A complete gallery of 3D-printable designs', aboutTitle: 'About fabbery',
    aboutText: 'FABBERY is the name behind each original design. I create 3D models across many directions — from playful toys to architectural miniatures, display pieces and practical objects. Every design is developed with its form, structure and printing process in mind, so an idea can move from the screen into the real world.',
    copyright: '2026 FABBERY · All photos and models are original works',
    languageLabel: 'Language selection', closePreview: 'Close image preview', previewLabel: 'Image preview', homeLabel: 'Fabbery home', linksLabel: 'Fabbery links',
    noImage: 'No image', emptyName: 'Model title', emptyDescription: 'Model description',
  },
  ru: {
    brandName: 'ФАБРИКА',
    pageTitle: 'ФАБРИКА — 3D-модели для печати',
    pageDescription: 'ФАБРИКА — авторские 3D-модели, созданные для воплощения в реальности.',
    countLabel: 'моделей в каталоге', heroTitle: 'Добро пожаловать в фабрику', heroSubtitle: 'Откройте каталог моделей, которые обретают форму',
    joinPlatform: 'Подписаться на Boosty',
    heroNote1Title: 'Игрушки и персонажи', heroNote1Text: 'Небольшие фигурки, коллекционные серии и вещи с характером.',
    heroNote2Title: 'Макеты и миниатюры', heroNote2Text: 'Архитектура, предметы интерьера и модели для витрины.',
    heroNote3Title: 'Продумано для печати', heroNote3Text: 'Форма, конструкция и технология печати связаны в одном дизайне.',
    heroNote4Title: 'Без границ жанра', heroNote4Text: 'Каталог объединяет разные идеи и направления.',
    platformsTitle: 'Проекты на разных площадках', platformsIntro: 'Открытые модели, визуальные материалы, видео и расширенный доступ к каталогу.',
    makerworldText: 'Каталог открытых разработок и моделей для печати.', makerworldCta: 'Открыть MakerWorld',
    pinterestText: 'Галерея моделей, рендеров и фотографий.', pinterestCta: 'Открыть Pinterest',
    tiktokText: 'Видео, нарезки процесса и короткие ролики.', tiktokCta: 'Смотреть TikTok',
    membershipCardTitle: 'Boosty', membershipCardText: 'Расширенный доступ к каталогу и условия коммерческого использования моделей.', membershipCardCta: 'Открыть Boosty',
    otherMembershipNote: 'Для англоязычной версии сайта подписка также доступна на Patreon.', otherMembershipCta: 'Открыть Patreon',
    collabTitle: 'Сотрудничество и заказы', collabText: 'Есть идея для собственной 3D-модели, архитектурного макета или предметного дизайна? Давайте обсудим, как воплотить её в жизнь.',
    writeEmail: 'Написать письмо', copySuccess: 'Почта скопирована', copyFailure: 'Не удалось скопировать почту',
    benefitsTitle: 'Что даёт подписка на Boosty',
    benefitsIntro: 'В подписке Boosty доступны модели из каталога, материалы к ним и участие в выборе будущих релизов.',
    benefit1Title: 'Доступ ко всей коллекции', benefit1Text: 'Полная коллекция 3D-моделей доступна по подписке.',
    benefit2Title: 'Выбор новых идей', benefit2Text: 'Голосуйте за направления и модели для будущих релизов.',
    benefit3Title: 'Коммерческое использование', benefit3Text: 'Условия для коммерческого использования моделей и продажи напечатанных изделий указаны в лицензии.',
    membershipDetails: 'В подписку входят 3MF-файлы с настройками, проверенными на Bambu Lab A1 mini, а также фотографии и рендеры для личного и коммерческого использования.',
    catalogTitle: 'Галерея разработок и моделей', aboutTitle: 'О ФАБРИКЕ',
    aboutText: 'ФАБРИКА — название, под которым создаются авторские 3D-модели для печати. Каталог объединяет игрушки, архитектурные макеты, предметы интерьера и практичные вещи. В каждом дизайне продуманы форма, конструкция и технология печати — от идеи на экране до готового предмета.',
    copyright: '2026 ФАБРИКА · Все фотографии и модели — оригинальные работы',
    languageLabel: 'Выбор языка', closePreview: 'Закрыть просмотр изображения', previewLabel: 'Просмотр изображения', homeLabel: 'На главную FABBERY', linksLabel: 'Ссылки FABBERY',
    noImage: 'Нет изображения', emptyName: 'Название модели', emptyDescription: 'Описание модели',
  },
};

function applyLanguage(language, persist = true) {
  currentLanguage = language === 'ru' ? 'ru' : 'en';
  const copy = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.title = copy.pageTitle;
  document.querySelector('meta[name="description"]')?.setAttribute('content', copy.pageDescription);
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const translated = copy[element.dataset.i18n];
    if (translated) element.textContent = translated;
  });
  document.querySelectorAll('[data-language]').forEach((button) => {
    const active = button.dataset.language === currentLanguage;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  const languageSwitch = document.querySelector('.language-switch');
  languageSwitch?.setAttribute('aria-label', copy.languageLabel);
  languageSwitch?.classList.toggle('is-ru', currentLanguage === 'ru');
  languageSwitch?.classList.toggle('is-en', currentLanguage === 'en');
  updateMembershipLinks();
  document.querySelector('.brand')?.setAttribute('aria-label', copy.homeLabel);
  document.querySelector('.home-actions')?.setAttribute('aria-label', copy.linksLabel);
  document.querySelector('.modal-close')?.setAttribute('aria-label', copy.closePreview);
  document.querySelector('.modal-image')?.setAttribute('aria-label', copy.previewLabel);
  if (persist) {
    try { localStorage.setItem('fabbery-language', currentLanguage); } catch {}
  }
  renderCatalog(currentCatalog);
}

async function loadTranslations() {
  try {
    const response = await fetch('./content/translations.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Translations request failed: ${response.status}`);
    const data = await response.json();
    ['en', 'ru'].forEach((language) => {
      if (!data?.[language] || typeof data[language] !== 'object') return;
      Object.entries(data[language]).forEach(([key, value]) => {
        if (typeof value === 'string' && value.trim()) translations[language][key] = value;
      });
    });
    applyLanguage(currentLanguage, false);
  } catch (error) {
    console.warn('Could not load site translations from content/translations.json.', error);
  }
}

const fallbackModels = Array.from({ length: 12 }, () => ({
  name: 'Model title',
  name_ru: 'Название модели',
  text: 'Model description',
  text_ru: 'Описание модели',
  photo: '',
}));

function resolvePhoto(photo) {
  if (!photo || typeof photo !== 'string') return '';
  if (/^(?:https?:|data:|\/)/i.test(photo)) return photo;
  return `/${photo.replace(/^\.?\//, '')}`;
}

function appendModelVisual(container, model) {
  const photo = resolvePhoto(model.photo);
  container.dataset.title = model.name;
  container.dataset.description = model.text;
  container.setAttribute('aria-label', `Open ${model.name} preview`);

  if (photo) {
    const image = document.createElement('img');
    image.src = photo;
    image.alt = model.name;
    image.loading = 'lazy';
    container.classList.add('has-photo');
    container.append(image);
    return;
  }

  const icon = document.createElement('span');
  icon.className = 'showcase-icon';
  icon.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  label.textContent = translations[currentLanguage].noImage;
  container.append(icon, label);
}

function createGallerySlot(model) {
  const slot = document.createElement('div');
  slot.className = 'model-slot';
  appendModelVisual(slot, model);
  return slot;
}

function normalizeModels(models) {
  return (Array.isArray(models) ? models : []).map((model) => ({
    name: String(model?.name || 'Model title'),
    name_ru: String(model?.name_ru || ''),
    text: String(model?.text || 'Model description'),
    text_ru: String(model?.text_ru || ''),
    photo: typeof model?.photo === 'string' ? model.photo : '',
    released: String(model?.released || ''),
  }));
}

function normalizeCollections(data) {
  if (Array.isArray(data?.collections) && data.collections.length) {
    return data.collections.map((collection, index) => ({
      name: String(collection?.name || `Collection ${index + 1}`),
      name_ru: String(collection?.name_ru || ''),
      models: normalizeModels(collection?.models),
    }));
  }

  if (Array.isArray(data?.models)) {
    return [{ name: 'Featured models', models: normalizeModels(data.models) }];
  }

  return [];
}

function createFallbackCollections(collections) {
  const names = collections.length
    ? collections.map((collection) => collection.name)
    : ['Featured models', 'More models'];
  const fallbackCollections = names.map((name) => ({ name, name_ru: name === 'Featured models' ? 'Избранные модели' : name === 'More models' ? 'Другие модели' : name, models: [] }));
  const targetCollections = fallbackCollections.length
    ? fallbackCollections
    : [{ name: 'Featured models', models: [] }];
  const splitSize = Math.ceil(fallbackModels.length / targetCollections.length);

  targetCollections.forEach((collection, index) => {
    collection.models = fallbackModels.slice(index * splitSize, (index + 1) * splitSize);
  });
  return targetCollections;
}

function createCollectionGroup(collection, index) {
  const group = document.createElement('section');
  group.className = 'model-group';

  const heading = document.createElement('h3');
  const headingId = `gallery-group-title-${index + 1}`;
  heading.id = headingId;
  heading.textContent = collection.name;

  const grid = document.createElement('div');
  grid.className = 'model-grid';
  grid.setAttribute('aria-label', collection.name);
  grid.append(...collection.models.map(createGallerySlot));

  group.setAttribute('aria-labelledby', headingId);
  group.append(heading, grid);
  return group;
}

function renderCatalog(data) {
  const catalogCollections = normalizeCollections(data);
  const catalogModels = catalogCollections.flatMap((collection) => collection.models);
  const displayCollections = catalogModels.length
    ? catalogCollections
    : createFallbackCollections(catalogCollections);
  const localizedCollections = displayCollections.map((collection) => ({
    ...collection,
    name: currentLanguage === 'ru' ? (collection.name_ru || collection.name) : collection.name,
    models: collection.models.map((model) => currentLanguage === 'ru'
      ? { ...model, name: model.name_ru || model.name, text: model.text_ru || model.text }
      : model),
  }));
  if (modelCount) modelCount.textContent = String(catalogModels.length);
  if (countLabel) countLabel.textContent = translations[currentLanguage].countLabel;

  catalogGroups.replaceChildren(...localizedCollections.map(createCollectionGroup));
  prepareImageTriggers();
  updateModelGridColumns();
}

async function loadCatalog() {
  try {
    const response = await fetch('./content/catalog.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
    const data = await response.json();
    currentCatalog = data;
    renderCatalog(data);
  } catch {
    currentCatalog = {};
    renderCatalog({});
  }
}

function setSiteLink(name, value) {
  if (typeof value !== 'string') return;
  const trimmedValue = value.trim();
  if (!trimmedValue) return;
  const normalizedValue = /^https?:\/\//i.test(trimmedValue)
    ? trimmedValue
    : `https://${trimmedValue.replace(/^\/+/, '')}`;

  let destination;
  try {
    destination = new URL(normalizedValue);
  } catch {
    return;
  }
  if (!['http:', 'https:'].includes(destination.protocol)) return;

  document.querySelectorAll(`[data-site-link="${name}"]`).forEach((link) => {
    link.href = destination.href;
  });
}

function updateMembershipLinks() {
  const provider = currentLanguage === 'ru' ? 'boosty' : 'patreon';
  const otherProvider = currentLanguage === 'ru' ? 'patreon' : 'boosty';
  setSiteLink('membership', siteLinksData[provider]);
  setSiteLink('otherMembership', siteLinksData[otherProvider]);
}

function setContactEmail(value) {
  if (typeof value !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return;
  const email = value.trim();
  const copyText = document.querySelector('[data-contact-copy] [data-i18n="contactEmail"]');
  const mailLink = document.querySelector('[data-contact-email]');
  if (copyText) copyText.textContent = email;
  if (mailLink) mailLink.href = `mailto:${email}`;
}

async function loadSiteLinks() {
  try {
    const response = await fetch(`./content/site.json?updated=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Site links request failed: ${response.status}`);
    const data = await response.json();
    siteLinksData = data;
    setSiteLink('makerworld', data.makerworld);
    setSiteLink('boosty', data.boosty);
    setSiteLink('patreon', data.patreon);
    setSiteLink('pinterest', data.pinterest);
    setSiteLink('tiktok', data.tiktok);
    setContactEmail(data.contactEmail);
    updateMembershipLinks();
  } catch (error) {
    console.warn('Could not load site links from content/site.json.', error);
  }
}

let copyFeedbackTimer;
document.querySelector('[data-contact-copy]')?.addEventListener('click', async () => {
  const email = document.querySelector('[data-contact-copy] [data-i18n="contactEmail"]')?.textContent?.trim();
  const feedback = document.querySelector('.copy-feedback');
  if (!email || !feedback) return;
  let copySucceeded = true;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email);
    } else {
      const field = document.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      if (!copied) throw new Error('Clipboard copy was rejected');
    }
    feedback.textContent = translations[currentLanguage].copySuccess;
  } catch {
    copySucceeded = false;
    feedback.textContent = translations[currentLanguage].copyFailure;
  }
  feedback.classList.toggle('is-error', !copySucceeded);
  feedback.classList.remove('is-visible');
  void feedback.offsetWidth;
  feedback.classList.add('is-visible');
  clearTimeout(copyFeedbackTimer);
  copyFeedbackTimer = setTimeout(() => {
    feedback.classList.remove('is-visible', 'is-error');
    feedback.textContent = '';
  }, 1800);
});

function restoreImageSource() {
  lastImageTrigger?.classList.remove('is-lightbox-source');
}

function openImagePreview(source) {
  if (!imageModal.hidden || isClosingPreview) return;
  lastImageTrigger = source;
  const sourceRect = source.getBoundingClientRect();
  const title = source.dataset.title || translations[currentLanguage].emptyName;
  const description = source.dataset.description || translations[currentLanguage].emptyDescription;
  const sourceImage = source.querySelector('img');

  source.classList.add('is-lightbox-source');

  modalTitle.textContent = title;
  modalDescription.textContent = description;
  modalImage.replaceChildren();
  modalImage.classList.remove('is-opening');
  modalDetails.classList.remove('is-opening', 'is-closing');
  modalImage.style.visibility = 'hidden';
  modalDetails.style.visibility = 'hidden';

  if (sourceImage) {
    const image = sourceImage.cloneNode(true);
    image.removeAttribute('loading');
    modalImage.append(image);
  } else {
    const placeholder = document.createElement('div');
    placeholder.className = 'modal-placeholder';
    const icon = document.createElement('span');
    icon.className = 'showcase-icon';
    icon.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = translations[currentLanguage].noImage;
    placeholder.append(icon, label);
    modalImage.append(placeholder);
  }

  imageModal.hidden = false;
  document.body.classList.add('modal-open');
  const targetRect = modalImage.getBoundingClientRect();
  const targetTextRect = modalDetails.getBoundingClientRect();
  const sourceCenterX = sourceRect.left + sourceRect.width / 2;
  const sourceCenterY = sourceRect.top + sourceRect.height / 2;
  const targetCenterX = targetRect.left + targetRect.width / 2;
  const targetCenterY = targetRect.top + targetRect.height / 2;
  const startScale = Math.max(.08, Math.min(1, sourceRect.width / targetRect.width));
  const textFromX = sourceRect.left + sourceRect.width / 2 - (targetTextRect.left + targetTextRect.width / 2);
  const textFromY = sourceRect.top + sourceRect.height / 2 - (targetTextRect.top + targetTextRect.height / 2);
  const textStartScale = Math.max(.16, Math.min(1, sourceRect.width / targetTextRect.width));
  modalImage.style.setProperty('--from-x', `${sourceCenterX - targetCenterX}px`);
  modalImage.style.setProperty('--from-y', `${sourceCenterY - targetCenterY}px`);
  modalImage.style.setProperty('--from-scale', startScale);
  modalDetails.style.setProperty('--text-from-x', `${textFromX}px`);
  modalDetails.style.setProperty('--text-from-y', `${textFromY}px`);
  modalDetails.style.setProperty('--text-from-scale', textStartScale);
  modalImage.classList.add('is-opening');
  modalDetails.classList.add('is-opening');
  requestAnimationFrame(() => {
    modalImage.style.visibility = '';
    modalDetails.style.visibility = '';
  });
  modalClose.focus();
}

function closeImagePreview() {
  if (imageModal.hidden || isClosingPreview) return;

  if (reduceMotion.matches || !lastImageTrigger) {
    restoreImageSource();
    imageModal.hidden = true;
    document.body.classList.remove('modal-open');
    modalImage.classList.remove('is-opening', 'is-closing');
    modalDetails.classList.remove('is-opening', 'is-closing');
    modalImage.style.visibility = '';
    modalDetails.style.visibility = '';
    lastImageTrigger?.focus();
    return;
  }

  const sourceRect = lastImageTrigger.getBoundingClientRect();
  const targetRect = modalImage.getBoundingClientRect();
  const sourceCenterX = sourceRect.left + sourceRect.width / 2;
  const sourceCenterY = sourceRect.top + sourceRect.height / 2;
  const targetCenterX = targetRect.left + targetRect.width / 2;
  const targetCenterY = targetRect.top + targetRect.height / 2;
  const endScale = Math.max(.08, Math.min(1, sourceRect.width / targetRect.width));
  const detailRect = modalDetails.getBoundingClientRect();
  const textToX = sourceRect.left + sourceRect.width / 2 - (detailRect.left + detailRect.width / 2);
  const textToY = sourceRect.top + sourceRect.height / 2 - (detailRect.top + detailRect.height / 2);
  const textEndScale = Math.max(.16, Math.min(1, sourceRect.width / detailRect.width));

  modalImage.style.setProperty('--to-x', `${sourceCenterX - targetCenterX}px`);
  modalImage.style.setProperty('--to-y', `${sourceCenterY - targetCenterY}px`);
  modalImage.style.setProperty('--to-scale', endScale);
  modalDetails.style.setProperty('--text-to-x', `${textToX}px`);
  modalDetails.style.setProperty('--text-to-y', `${textToY}px`);
  modalDetails.style.setProperty('--text-to-scale', textEndScale);
  modalImage.classList.remove('is-opening');
  modalDetails.classList.remove('is-opening');
  void modalImage.offsetWidth;
  void modalDetails.offsetWidth;
  modalImage.classList.add('is-closing');
  modalDetails.classList.add('is-closing');
  imageModal.classList.add('is-closing');
  isClosingPreview = true;

  window.setTimeout(restoreImageSource, 320);

  window.setTimeout(() => {
    restoreImageSource();
    imageModal.hidden = true;
    imageModal.classList.remove('is-closing');
    document.body.classList.remove('modal-open');
    modalImage.classList.remove('is-closing');
    modalDetails.classList.remove('is-closing');
    modalImage.style.visibility = '';
    modalDetails.style.visibility = '';
    lastImageTrigger?.focus();
    isClosingPreview = false;
  }, 460);
}

function prepareImageTrigger(source) {
  if (source.dataset.lightboxReady) return;
  source.dataset.lightboxReady = 'true';
  source.tabIndex = 0;
  source.setAttribute('role', 'button');
  source.setAttribute('aria-haspopup', 'dialog');
  if (!source.getAttribute('aria-label')) source.setAttribute('aria-label', 'Open model preview');
}

function prepareImageTriggers(root = document) {
  if (root instanceof Element && root.matches('.model-slot')) prepareImageTrigger(root);
  root.querySelectorAll?.('.model-slot').forEach(prepareImageTrigger);
}

prepareImageTriggers();
document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const source = event.target.closest('.model-slot');
  if (source) openImagePreview(source);
});
document.addEventListener('keydown', (event) => {
  if (!(event.target instanceof Element)) return;
  const source = event.target.closest('.model-slot');
  if (!source || (event.key !== 'Enter' && event.key !== ' ')) return;
  event.preventDefault();
  openImagePreview(source);
});

modalClose.addEventListener('click', closeImagePreview);
imageModal.addEventListener('click', (event) => {
  if (event.target === imageModal || event.target.matches('[data-lightbox-close]')) closeImagePreview();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !imageModal.hidden) closeImagePreview();
});
window.addEventListener('resize', () => {
  updateModelGridColumns();
});

function updateModelGridColumns() {
  document.querySelectorAll('.model-grid').forEach((grid) => {
    const availableWidth = grid.parentElement.clientWidth;
    const itemCount = grid.children.length;
    const columns = Math.max(1, Math.min(itemCount, Math.floor(availableWidth / 120)));
    grid.style.setProperty('--grid-columns', columns);
  });
}

updateModelGridColumns();

const homePage = document.querySelector('.home-page');
if (homePage && 'MutationObserver' in window) {
  const contentObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) prepareImageTriggers(node);
      });
    });
    updateModelGridColumns();
  });
  contentObserver.observe(homePage, { childList: true, subtree: true });
}

document.querySelectorAll('[data-language]').forEach((button) => {
  button.addEventListener('click', () => applyLanguage(button.dataset.language));
});
applyLanguage(currentLanguage, false);
loadTranslations();
loadCatalog();
loadSiteLinks();

let scrollTarget = window.scrollY;
let scrollFrame = null;

function animateScroll() {
  const currentScroll = window.scrollY;
  const distance = scrollTarget - currentScroll;

  if (Math.abs(distance) < 0.5) {
    window.scrollTo({ top: scrollTarget, left: 0, behavior: 'auto' });
    scrollFrame = null;
    return;
  }

  window.scrollTo({ top: currentScroll + distance * 0.1, left: 0, behavior: 'auto' });
  scrollFrame = requestAnimationFrame(animateScroll);
}

function smoothWheelScroll(event) {
  if (document.body.classList.contains('modal-open') || reduceMotion.matches || event.ctrlKey || event.metaKey) return;

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll <= 0) return;

  event.preventDefault();
  scrollTarget = Math.max(0, Math.min(maxScroll, scrollTarget + event.deltaY * 0.85));

  if (!scrollFrame) scrollFrame = requestAnimationFrame(animateScroll);
}

window.addEventListener('scroll', () => {
  if (!scrollFrame) scrollTarget = window.scrollY;
});
window.addEventListener('wheel', smoothWheelScroll, { passive: false });
