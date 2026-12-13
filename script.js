/*
  CONFIG UNDANGAN — ubah bagian ini sesuai data pernikahan.
  Foto menggunakan URL Unsplash sebagai gambar demo. Ganti dengan foto pasangan/prewed milik sendiri.
*/
const WEDDING = {
  bride: 'Alya',
  groom: 'Raka',
  date: '12 Desember 2026',
  dateShort: '12.12.2026',
  dateClosing: '12 · 12 · 2026',
  akadTime: '09.00 WIB',
  receptionTime: '11.00–13.00 WIB',
  venue: 'The Grand Ballroom',
  address: 'Jl. Contoh No. 123, Jakarta, Indonesia',
  city: 'Jakarta, Indonesia',
  mapsUrl: 'https://maps.google.com/?q=Jakarta',
  // Isi nomor WhatsApp admin dengan format internasional tanpa +, contoh 6281234567890.
  whatsapp: '',
  // Isi URL file audio milik sendiri untuk mengaktifkan musik latar.
  musicUrl: ''
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function applyWeddingData() {
  $('#heroBride').textContent = WEDDING.bride;
  $('#heroGroom').textContent = WEDDING.groom;
  $('#signatureNames').textContent = `${WEDDING.bride} & ${WEDDING.groom}`.toUpperCase();
  $('#closingNames').innerHTML = `${WEDDING.bride} <i>&</i> ${WEDDING.groom}`;
  $('#eventDate').textContent = WEDDING.dateShort;
  $('#eventLocation').textContent = WEDDING.city;
  $('#closingDate').textContent = WEDDING.dateClosing;
  document.title = `${WEDDING.bride} & ${WEDDING.groom} — Wedding Invitation`;
  $('#backgroundAudio').src = WEDDING.musicUrl || '';
}
applyWeddingData();

const profileScreen = $('#profileScreen');
const app = $('#app');
function enterInvitation(profile = 'guest') {
  profileScreen.classList.add('leaving');
  profileScreen.style.transition = 'opacity .45s ease';
  profileScreen.style.opacity = '0';
  window.setTimeout(() => {
    profileScreen.classList.add('hidden');
    app.classList.remove('hidden');
    document.body.classList.remove('locked');
    $('#profileMini span').textContent = profile === 'couple' ? '♥' : 'G';
    window.scrollTo({top: 0, behavior: 'instant'});
  }, 450);
}
$$('[data-enter]').forEach(button => button.addEventListener('click', () => enterInvitation(button.dataset.enter)));
document.body.classList.add('locked');
$('#profileMini').addEventListener('click', () => {
  app.classList.add('hidden');
  profileScreen.classList.remove('hidden');
  profileScreen.style.opacity = '1';
  document.body.classList.add('locked');
});

// Header berubah solid ketika halaman digulir.
const topbar = $('#topbar');
window.addEventListener('scroll', () => topbar.classList.toggle('scrolled', window.scrollY > 40), {passive:true});

// Detail konten seperti panel detail sebuah judul streaming.
const modalData = {
  story: {eyebrow:'EPISODE 01 · THE BEGINNING',title:'Awal Sebuah Cerita',text:'Semua bermula dari pertemuan sederhana yang tidak pernah kami sangka akan menjadi awal dari perjalanan sepanjang ini. Dari percakapan kecil, tumbuh rasa nyaman. Dari rasa nyaman, kami belajar saling mengenal dan menjaga.',image:'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=85',extra:[['CHAPTER','The first hello'],['GENRE','Romance']]},
  journey: {eyebrow:'EPISODE 02 · THE JOURNEY',title:'Berjalan Bersama',text:'Kami percaya bahwa cinta bukan hanya tentang menemukan seseorang yang tepat, tetapi juga tentang terus memilih satu sama lain. Dalam setiap tawa, jarak, cerita, dan doa, kami belajar arti berjalan beriringan.',image:'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1200&q=85',extra:[['CHAPTER','Growing together'],['GENRE','Love & Life']]},
  promise: {eyebrow:'EPISODE 03 · THE PROMISE',title:'Satu Janji, Selamanya',text:'Hari ini, dengan penuh rasa syukur, kami memutuskan untuk melangkah ke babak baru. Bukan akhir dari kisah, melainkan awal dari janji untuk saling mencintai, menghargai, dan menemani seumur hidup.',image:'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',extra:[['CHAPTER','A lifetime promise'],['GENRE','Forever']]},
  wedding: {eyebrow:'NOW SHOWING · THE WEDDING',title:'Hari Yang Dinanti',text:'Dengan memohon rahmat dan ridho Tuhan, kami bermaksud menyelenggarakan pernikahan kami. Merupakan kebahagiaan bagi kami apabila kamu berkenan hadir dan memberikan doa restu.',image:'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1200&q=85',extra:[['DATE',WEDDING.date],['VENUE',WEDDING.venue]]},
  thanks: {eyebrow:'SPECIAL APPEARANCE · YOU',title:'Orang-Orang Terkasih',text:'Cerita ini tidak akan terasa lengkap tanpa keluarga, sahabat, dan orang-orang baik yang hadir dalam perjalanan kami. Terima kasih telah menjadi bagian dari cerita ini.',image:'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=85',extra:[['DEDICATED TO','Our favorite people'],['WITH LOVE','Alya & Raka']]},
  event: {eyebrow:'EVENT DETAILS · SAVE THE DATE',title:'The Wedding Premiere',text:'Kami mengundang kamu untuk hadir dan merayakan hari bahagia kami. Catat tanggalnya dan sampai bertemu di hari istimewa!',image:'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1200&q=85',extra:[['AKAD',WEDDING.akadTime],['RESEPSI',WEDDING.receptionTime],['TEMPAT',WEDDING.venue],['ALAMAT',WEDDING.address]]}
};
const modal = $('#detailModal');
function openModal(key) {
  const data = modalData[key];
  if (!data) return;
  $('#modalEyebrow').textContent = data.eyebrow;
  $('#modalTitle').textContent = data.title;
  $('#modalText').textContent = data.text;
  $('#modalCover').style.backgroundImage = `url("${data.image}")`;
  $('#modalExtra').innerHTML = data.extra.map(([label,value]) => `<div><small>${escapeHTML(label)}</small><strong>${escapeHTML(value)}</strong></div>`).join('');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.classList.add('locked');
  $('.modal-close').focus();
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.classList.remove('locked');
}
$$('[data-modal]').forEach(button => button.addEventListener('click', () => openModal(button.dataset.modal)));
$$('[data-close="true"]').forEach(button => button.addEventListener('click', closeModal));
$('#moreInfo').addEventListener('click', () => openModal('story'));
document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeModal(); closeLightbox(); } });

// Galeri lightbox.
const lightbox = $('#lightbox');
function closeLightbox() { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); document.body.classList.remove('locked'); }
$$('[data-image]').forEach(button => button.addEventListener('click', () => {
  $('#lightboxImage').src = button.dataset.image;
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false'); document.body.classList.add('locked');
}));
$$('[data-lightbox-close="true"]').forEach(button => button.addEventListener('click', closeLightbox));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });

// Musik: browser memerlukan interaksi pengguna sebelum audio diputar.
const audio = $('#backgroundAudio');
const soundToggle = $('#soundToggle');
soundToggle.addEventListener('click', async () => {
  if (!WEDDING.musicUrl) { showToast('Tambahkan URL musik di WEDDING.musicUrl pada script.js.'); return; }
  try {
    if (audio.paused) { await audio.play(); soundToggle.classList.add('is-on'); soundToggle.setAttribute('aria-label','Matikan musik'); }
    else { audio.pause(); soundToggle.classList.remove('is-on'); soundToggle.setAttribute('aria-label','Aktifkan musik'); }
  } catch { showToast('Musik belum dapat diputar. Periksa file audio.'); }
});

// RSVP: kirim langsung ke WhatsApp jika nomor admin sudah diisi.
$('#rsvpForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim();
  const phone = String(form.get('phone') || '').trim();
  const attendance = String(form.get('attendance') || '');
  const guests = String(form.get('guests') || '1');
  const message = String(form.get('message') || '').trim();
  if (!name || !attendance) return;
  const payload = `RSVP Pernikahan ${WEDDING.bride} & ${WEDDING.groom}%0A%0ANama: ${encodeURIComponent(name)}%0ANo. WhatsApp: ${encodeURIComponent(phone || '-') }%0AKehadiran: ${encodeURIComponent(attendance)}%0AJumlah tamu: ${encodeURIComponent(guests)}%0APesan: ${encodeURIComponent(message || '-')}`;
  if (WEDDING.whatsapp) {
    window.open(`https://wa.me/${WEDDING.whatsapp}?text=${payload}`, '_blank', 'noopener,noreferrer');
    $('#formFeedback').textContent = 'WhatsApp terbuka untuk mengirim konfirmasi.';
  } else {
    $('#formFeedback').textContent = 'Terima kasih! Data RSVP sudah divalidasi. Isi WEDDING.whatsapp agar terkirim ke admin.';
    showToast('RSVP berhasil diisi. Hubungkan nomor WhatsApp admin di script.js.');
  }
});

let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3600);
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
