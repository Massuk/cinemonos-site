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
  row.innerHTML = `<span class="service-icon" aria-hidden="true"><img src="assets/platform-logos/${service.key}.png" alt="" decoding="async"></span><span class="action">${enabled ? service.action : 'Próximamente'}</span>`;
  platforms.append(row);
}
document.querySelector('#year').textContent = new Date().getFullYear();
