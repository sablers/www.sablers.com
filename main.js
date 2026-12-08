const i18n = {
  en: {
    title: 'Sable Bandits',
    description: 'Sable Bandits — a team that does anything.',
    name: 'Sable Bandits',
    alternateName: '검은단비산적단',
    alternateLanguage: 'ko',
    tagline: 'a team that does anything',
    logoAlt: 'Woodcut marten with a vermilion headband inside an ink circle',
    languageLabel: 'Language',
  },
  ko: {
    title: '검은단비산적단',
    description: '검은단비산적단 — 뭐든 하는 팀.',
    name: '검은단비산적단',
    alternateName: 'Sable Bandits',
    alternateLanguage: 'en',
    tagline: '뭐든 하는 팀',
    logoAlt: '먹빛 원 안에 주홍색 머리띠를 두른 목판화 담비',
    languageLabel: '언어',
  },
};

const languages = document.querySelector('#languages');
const buttons = languages.querySelectorAll('button[data-language]');
const teamName = document.querySelector('#team-name');
const alternateName = document.querySelector('#alternate-name');
const tagline = document.querySelector('#tagline');
const logo = document.querySelector('.emblem img');
const description = document.querySelector('meta[name="description"]');
const storageKey = 'sablers-language';

function setLanguage(language) {
  const copy = i18n[language];
  document.documentElement.lang = language;
  document.title = copy.title;
  description.content = copy.description;
  teamName.textContent = copy.name;
  alternateName.textContent = copy.alternateName;
  alternateName.lang = copy.alternateLanguage;
  tagline.textContent = copy.tagline;
  logo.alt = copy.logoAlt;
  languages.setAttribute('aria-label', copy.languageLabel);

  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
}

let savedLanguage;
try {
  savedLanguage = localStorage.getItem(storageKey);
} catch {
  // Language selection still works if browser storage is unavailable.
}

setLanguage(Object.hasOwn(i18n, savedLanguage) ? savedLanguage : 'en');
for (const button of buttons) {
  button.addEventListener('click', () => {
    const language = button.dataset.language;
    setLanguage(language);
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // Keep the current page in the selected language.
    }
  });
}
languages.hidden = false;
