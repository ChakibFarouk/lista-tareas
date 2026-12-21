// Google Analytics 4 con aviso de cookies (RGPD).
const GA_ID = 'G-1QGEPCBTGP';
const POLITICA = 'https://chakibfarouk.github.io/privacidad.html';
(function(){
  const K='consentimiento-analytics';
  // Permite retirar el consentimiento en cualquier momento (enlace "Configurar cookies").
  window.configurarCookies=function(){localStorage.removeItem(K);
    document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>/^_ga/.test(n)).forEach(n=>{
      ['',location.hostname,'.'+location.hostname].forEach(d=>document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+(d?'; domain='+d:''))});
    location.reload()};
  if(!/^G-[A-Z0-9]+$/.test(GA_ID)||GA_ID==='G-XXXXXXXXXX')return;
  function cargar(){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.append(s);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID)}
  const v=localStorage.getItem(K);if(v==='si')return cargar();if(v==='no')return;
  document.addEventListener('DOMContentLoaded',()=>{const b=document.createElement('div');b.setAttribute('role','dialog');b.setAttribute('aria-label','Aviso de cookies');
    b.style.cssText='position:fixed;left:1rem;right:1rem;bottom:1rem;max-width:560px;margin:auto;z-index:99;background:var(--sf);color:var(--tx);border:1px solid var(--bd);border-radius:12px;padding:1rem 1.2rem;box-shadow:0 8px 30px rgba(0,0,0,.15);display:flex;flex-wrap:wrap;gap:.8rem;align-items:center;font-size:.92rem';
    b.innerHTML='<p style="flex:1;min-width:220px">Uso cookies de Google Analytics para saber cuántas personas visitan la web. Solo se activan si aceptas. Más información en la <a href="'+POLITICA+'">política de privacidad</a>.</p><div style="display:flex;gap:.5rem"><button class="btn sec" data-r="no">Rechazar</button><button class="btn" data-r="si">Aceptar</button></div>';
    b.onclick=e=>{const r=e.target.dataset.r;if(!r)return;localStorage.setItem(K,r);b.remove();if(r==='si')cargar()};document.body.append(b)})
})();
