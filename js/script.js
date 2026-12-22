const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  navigation.classList.toggle('is-open', open);
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});
navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 801px)').addEventListener('change', () => setMenuOpen(false));

const latestNewsLink = document.querySelector('.latest-news');
const latestNewsItem = document.querySelector('#news-launch');
latestNewsLink.addEventListener('click', () => { latestNewsItem.open = true; });
if (window.location.hash === '#news-launch') latestNewsItem.open = true;

const contactDialog = document.querySelector('#contact-dialog');
const contactForm = document.querySelector('#contact-form');
const contactResult = document.querySelector('#contact-result');
const contactDraft = document.querySelector('#contact-draft');
const copyStatus = document.querySelector('#copy-status');

document.querySelector('#contact-open').addEventListener('click', () => {
  contactDialog.showModal();
});
document.querySelector('.dialog-close').addEventListener('click', () => {
  contactDialog.close();
});
contactDialog.addEventListener('click', (event) => {
  if (event.target === contactDialog) {
    const bounds = contactDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
      contactDialog.close();
    }
  }
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  contactDraft.value = `お名前：${data.get('name')}\nメールアドレス：${data.get('email')}\nお問い合わせ種別：${data.get('topic')}\n\nお問い合わせ内容：\n${data.get('message')}`;
  contactForm.hidden = true;
  contactResult.hidden = false;
  copyStatus.textContent = '';
  contactDraft.focus();
});

document.querySelector('#copy-draft').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(contactDraft.value);
    copyStatus.textContent = '文面をコピーしました。';
  } catch {
    contactDraft.focus();
    contactDraft.select();
    copyStatus.textContent = '文面を選択しました。コピーしてご利用ください。';
  }
});

document.querySelector('#edit-draft').addEventListener('click', () => {
  contactResult.hidden = true;
  contactForm.hidden = false;
  contactForm.elements.name.focus();
});
