const icons = {
  soundcloud: '<rect width="32" height="32" rx="7" fill="#ff5500"/><path d="M5 19v3m3-6v7m3-10v11m3-12v12" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><path d="M16 24V12a7 7 0 0 1 11 5 3.5 3.5 0 1 1 0 7Z" fill="#fff"/>',
  tiktok: '<rect width="32" height="32" rx="7" fill="#111"/><path d="M18 7v14a5 5 0 1 1-5-5m5-9c0 4 3 6 7 6" fill="none" stroke="#25f4ee" stroke-width="3.5" transform="translate(-1 1)"/><path d="M18 7v14a5 5 0 1 1-5-5m5-9c0 4 3 6 7 6" fill="none" stroke="#fe2c55" stroke-width="3.5" transform="translate(1)"/><path d="M18 7v14a5 5 0 1 1-5-5m5-9c0 4 3 6 7 6" fill="none" stroke="#fff" stroke-width="2.5"/>',
  amazon: '<rect width="32" height="32" rx="7" fill="#25c8d6"/><path d="M8 20c5 4 11 4 17 0m-4-1 4 1-1 4" fill="none" stroke="#123943" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 10v8m0-6c0-3 4-3 4 0v6m0-6c0-3 4-3 4 0v6" fill="none" stroke="#123943" stroke-width="2" stroke-linecap="round"/>',
  deezer: '<image href="assets/deezer.png" width="32" height="32"/>',
  tidal: '<rect width="32" height="32" rx="7" fill="#111"/><path d="m4 12 4-4 4 4-4 4Zm8 0 4-4 4 4-4 4Zm8 0 4-4 4 4-4 4Zm-8 8 4-4 4 4-4 4Z" fill="#fff"/>',
  spotify: '<circle cx="16" cy="16" r="16" fill="#1ed760"/><g fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round"><path d="M7 12c6-3 13-2 18 1M8 17c5-2 11-1 15 1M10 22c4-1 8-1 11 1"/></g>',
  apple: '<rect width="32" height="32" rx="7" fill="#fa3857"/><path d="M13 10v13c0 4-7 4-7 0 0-2 3-3 5-2V9l14-3v14c0 4-7 4-7 0 0-2 3-3 5-2V10Z" fill="#fff"/>',
  youtube: '<rect y="5" width="32" height="22" rx="7" fill="#ff0033"/><path d="m13 10 10 6-10 6Z" fill="#fff"/>',
  instagram: '<defs><linearGradient id="ig" x2="1" y2="1"><stop stop-color="#ffb347"/><stop offset=".5" stop-color="#ed337c"/><stop offset="1" stop-color="#7945d5"/></linearGradient></defs><rect width="32" height="32" rx="8" fill="url(#ig)"/><g fill="none" stroke="#fff" stroke-width="2.2"><rect x="6" y="6" width="20" height="20" rx="6"/><circle cx="16" cy="16" r="5"/></g><circle cx="22.5" cy="9.5" r="1.5" fill="#fff"/>',
  youtubeMusic: '<circle cx="16" cy="16" r="16" fill="#ff0033"/><circle cx="16" cy="16" r="11" fill="none" stroke="#fff" stroke-width="1.4"/><path d="m13 10 9 6-9 6Z" fill="#fff"/>'
};
const services = [
  {key:'spotify',name:'Spotify',action:'Escuchar'},
  {key:'apple',name:'Apple Music',action:'Escuchar'},
  {key:'amazon',name:'Amazon Music',action:'Escuchar'},
  {key:'deezer',name:'Deezer',action:'Escuchar'},
  {key:'tidal',name:'TIDAL',action:'Escuchar'},
  {key:'youtube',name:'YouTube',action:'Ver video'},
  {key:'instagram',name:'Instagram',subtitle:'Reels · Usa este audio',action:'Usar audio'},
  {key:'tiktok',name:'TikTok',subtitle:'Usa este audio',action:'Usar audio'},
  {key:'soundcloud',name:'SoundCloud',action:'Escuchar'},
  {key:'youtubeMusic',name:'YouTube Music',action:'Escuchar'}
];
const platforms = document.querySelector('.platforms');
for (const [key, link] of Object.entries(window.RELEASE_LINKS ?? {})) {
  const service = services.find(service => service.key === key);
  if (!service) continue;
  const url = link?.trim();
  const enabled = Boolean(url && /^https:\/\//i.test(url));
  const row = document.createElement(enabled ? 'a' : 'div');
  row.className = 'platform';
  row.style.setProperty('--entry-index', platforms.children.length);
  if (enabled) {
    row.href = url;
    row.target = '_blank';
    row.rel = 'noopener noreferrer';
    row.setAttribute('aria-label', `${service.action} Te alejas en ${service.name} (nueva pestaña)`);
  } else {
    row.setAttribute('aria-disabled', 'true');
    row.setAttribute('aria-label', `${service.name}: enlace pendiente`);
  }
  row.innerHTML = `<span class="service-icon" aria-hidden="true"><svg viewBox="0 0 32 32">${icons[service.key]}</svg></span><span class="name">${service.name}${service.subtitle ? `<small>${service.subtitle}</small>` : ''}</span><span class="action">${enabled ? service.action : 'Próximamente'}</span>`;
  platforms.append(row);
}
document.querySelector('#year').textContent = new Date().getFullYear();
