const translations = {
  zh: {
    intro: 'Spectra 是一家聚焦科技、文化与新消费机会的联创工作室与品牌建设平台。',
    scope: 'Spectra 与创始人、运营者及战略合作伙伴共同工作，推动公司、产品与内容驱动型项目从早期概念走向市场。',
    notice: 'Spectra 不面向公众招揽或接受散户投资者。',
    contactLabel: '如需咨询，请联系：',
    office: 'Spectra 的注册办公地址位于香港特别行政区。'
  },
  en: {
    intro: 'Spectra is a venture studio and brand-building platform focused on technology, culture and new consumer opportunities.',
    scope: 'Spectra works with founders, operators and strategic partners to build, launch and grow companies, products and content-led ventures from early concept to market.',
    notice: 'Spectra does not publicly solicit or accept retail investors.',
    contactLabel: 'For inquiries please contact:',
    office: 'The registered office of Spectra is in HKSAR.'
  }
};
const nodes = document.querySelectorAll('[data-i18n]');
const toggle = document.querySelector('[data-lang-toggle]');
function setLang(lang){
  const dict = translations[lang] || translations.zh;
  nodes.forEach((node)=>{ const key = node.dataset.i18n; if(dict[key]) node.textContent = dict[key]; });
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  if(toggle) toggle.textContent = lang === 'en' ? '中文' : 'EN';
  localStorage.setItem('spectra-lang', lang);
}
const urlLang = new URLSearchParams(location.search).get('lang');
const initial = (urlLang === 'en' || urlLang === 'zh') ? urlLang : (localStorage.getItem('spectra-lang') || 'zh');
setLang(initial);
if(toggle){ toggle.addEventListener('click',()=>setLang((localStorage.getItem('spectra-lang') || 'zh') === 'zh' ? 'en' : 'zh')); }
