const rooms = [
  { name: 'Xotiralar zali', note: 'Zalni tomosha qiling · asarlardan birini bosing', label: 'KO‘RGAZMA 01', palette: ['#454236', '#514b3c', '#403d33'] },
  { name: 'Orzular zali', note: 'Kelajakdagi sayohatingizni tasavvur qiling', label: 'KO‘RGAZMA 02', palette: ['#394442', '#45534b', '#303c38'] },
  { name: 'Yulduzlar zali', note: 'Sayohat yakunida bir-biringizga tilak qoldiring', label: 'KO‘RGAZMA 03', palette: ['#343746', '#444656', '#2d303d'] },
];

const roomName = document.querySelector('#room-name');
const roomDots = [...document.querySelectorAll('.room-dot')];
const museumWall = document.querySelector('.museum-wall');
const sceneNote = document.querySelector('#scene-note');
const toast = document.querySelector('#toast');
let currentRoom = 0;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
}

function setRoom(index) {
  currentRoom = (index + rooms.length) % rooms.length;
  const room = rooms[currentRoom];
  roomName.textContent = room.name;
  sceneNote.textContent = room.note;
  document.querySelector('.wall-label span').textContent = room.label;
  museumWall.style.background = `linear-gradient(90deg, ${room.palette[0]}, ${room.palette[1]} 47%, ${room.palette[2]})`;
  roomDots.forEach((dot, dotIndex) => {
    dot.classList.toggle('is-active', dotIndex === currentRoom);
    if (dotIndex === currentRoom) dot.setAttribute('aria-current', 'step');
    else dot.removeAttribute('aria-current');
  });
}

roomDots.forEach((dot) => dot.addEventListener('click', () => setRoom(Number(dot.dataset.room))));
document.querySelector('.next-room').addEventListener('click', () => setRoom(currentRoom + 1));

const artDialog = document.querySelector('#art-dialog');
document.querySelectorAll('.artwork').forEach((artwork) => {
  artwork.addEventListener('click', () => {
    document.querySelector('#art-title').textContent = artwork.dataset.art;
    artDialog.showModal();
  });
});
document.querySelector('.modal-action').addEventListener('click', () => {
  artDialog.close();
  document.querySelector('#answer-list').scrollIntoView({ behavior: 'smooth', block: 'center' });
  showToast('Birgalikdagi savolga javob bering.');
});

document.querySelectorAll('.answer-list button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.answer-list button').forEach((answer) => answer.classList.remove('is-selected'));
    button.classList.add('is-selected');
    document.querySelector('#answer-feedback').textContent = `Siz “${button.dataset.answer}”ni tanladingiz. Hamrohingizdan ham so‘rang!`;
  });
});

document.querySelector('#photo-input').addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast('Faqat rasm faylini tanlang.');
    event.target.value = '';
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    showToast('Rasm hajmi 8 MB dan kichik bo‘lishi kerak.');
    event.target.value = '';
    return;
  }

  const photoWall = document.querySelector('#photo-wall');
  const placeholder = photoWall.querySelector('.photo-placeholder');
  if (placeholder) placeholder.remove();
  const tile = document.createElement('div');
  tile.className = 'photo-placeholder';
  const image = document.createElement('img');
  image.src = URL.createObjectURL(file);
  image.alt = 'Siz qo‘shgan xotira surati';
  image.onload = () => URL.revokeObjectURL(image.src);
  tile.append(image);
  photoWall.prepend(tile);
  event.target.value = '';
  showToast('Surat foto-devorga qo‘shildi (faqat shu qurilmada).');
});

document.querySelector('.invite-button').addEventListener('click', async () => {
  const url = new URL(window.location.href);
  if (!url.searchParams.has('room')) {
    const roomId = globalThis.crypto?.randomUUID?.().slice(0, 8) ?? Math.random().toString(36).slice(2, 10);
    url.searchParams.set('room', roomId);
  }
  const shareUrl = url.toString();
  const shareText = 'Birga virtual muzey sayohatiga chiqamizmi?';

  if (window.Telegram?.WebApp?.initData) {
    window.Telegram.WebApp.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`);
    return;
  }
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Birga — virtual sayohat', text: shareText, url: shareUrl });
    } catch (error) {
      if (error.name !== 'AbortError') showToast('Taklif havolasini ulashib bo‘lmadi.');
    }
    return;
  }
  try {
    await navigator.clipboard.writeText(shareUrl);
    showToast('Taklif havolasi nusxalandi. Demo xonalar hozircha sinxron emas.');
  } catch {
    showToast('Ulashish uchun brauzeringiz menyusidan foydalaning.');
  }
});

document.querySelector('.sound-toggle').addEventListener('click', (event) => {
  const button = event.currentTarget;
  const enabled = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(enabled));
  showToast(enabled ? 'Musiqa sozlamasi yoqildi.' : 'Musiqa sozlamasi o‘chirildi.');
});

document.querySelector('.game-button').addEventListener('click', () => {
  const question = 'Hamrohingiz qaysi faslni yaxshi ko‘radi?';
  const answer = window.prompt(`${question}\n\nJavobni yozing:`);
  if (answer?.trim()) showToast(`Javobingiz saqlandi: ${answer.trim()}`);
});

if (window.Telegram?.WebApp) {
  window.Telegram.WebApp.ready();
  window.Telegram.WebApp.expand();
  window.Telegram.WebApp.setHeaderColor?.('#171915');
  window.Telegram.WebApp.setBackgroundColor?.('#171915');
}

const initialRoom = new URLSearchParams(window.location.search).get('room');
if (initialRoom) showToast('Taklif havolasi ochildi. Hamkorlik funksiyalari demo rejimida.');
