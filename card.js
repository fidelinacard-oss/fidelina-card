/* Fidelina — carte de visite : partage de la carte et affichage du QR code. */
document.addEventListener('DOMContentLoaded', () => {
  const URL_CARD = 'https://card.fidelina.ma/';
  const toast = document.querySelector('.toast');
  let t;
  const say = (msg) => { toast.textContent = msg; toast.hidden = false; clearTimeout(t); t = setTimeout(() => (toast.hidden = true), 2500); };

  // Partager : feuille de partage du téléphone, sinon copie du lien
  document.querySelector('.js-share').addEventListener('click', async () => {
    const data = { title: 'Fidelina', text: 'Fidelina — كارطة الوفاء فالتيليفون، بلا أبليكاسيون', url: URL_CARD };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(URL_CARD);
      say('✓ تنسخ اللينك');
    } catch (e) {
      if (e && e.name === 'AbortError') return; // partage annulé par l'utilisateur
      say(URL_CARD);
    }
  });

  // Afficher / masquer le QR code de la carte
  const qrBtn = document.querySelector('.js-qr');
  const qr = document.getElementById('qr');
  qrBtn.addEventListener('click', () => {
    const open = qr.hidden;
    qr.hidden = !open;
    qrBtn.setAttribute('aria-expanded', String(open));
    if (open) qr.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});
