const GALERIAS = {
  orion: {
    titulo: "Tênis Orion",
    imagens: [
      {src:"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1600&auto=format&fit=crop", alt:"Tênis Orion – frente"},
      {src:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop", alt:"Tênis Orion – lado direito"},
      {src:"https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1600&auto=format&fit=crop", alt:"Tênis Orion – lado esquerdo"},
      {src:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1600&auto=format&fit=crop", alt:"Tênis Orion – traseira"}
    ]
  },
  luma: {
    titulo: "Câmera Luma",
    imagens: [
      {src:"https://images.unsplash.com/photo-1511385348-a52b4a160dc2?q=80&w=1600&auto=format&fit=crop", alt:"Câmera Luma – frente"},
      {src:"https://images.unsplash.com/photo-1502920917128-1aa500764b8a?q=80&w=1600&auto=format&fit=crop", alt:"Câmera Luma – 3/4 direita"},
      {src:"https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1600&auto=format&fit=crop", alt:"Câmera Luma – topo"},
      {src:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1600&auto=format&fit=crop", alt:"Câmera Luma – traseira"}
    ]
  },
  axis: {
    titulo: "Relógio Axis",
    imagens: [
      {src:"relogiocouro.png", alt:"Relógio Axis – frente"},
      {src:"relogiofrente.png", alt:"Relógio Axis – lateral"},
      {src:"relogioshow.png", alt:"Relógio Axis – pulseira"},
      {src:"relogiotop.png", alt:"Relógio Axis – traseira"}
    ]
  }
};

const detalhes = document.getElementById('detalhes');
const heroImg  = document.getElementById('hero-img');
const thumbsEl = document.getElementById('thumbs');
const tituloEl = document.querySelector('.detalhes__title');

// Abre a galeria de um item
function abrirGaleria(id){
  const gal = GALERIAS[id];
  if(!gal) return;

  // Preenche título e imagem principal (sempre a primeira = “frente”)
  tituloEl.textContent = `${gal.titulo} — Galeria`;
  heroImg.src = gal.imagens[0].src;
  heroImg.alt = gal.imagens[0].alt;

  // Monta as thumbs
  thumbsEl.innerHTML = '';
  gal.imagens.forEach((img, idx) => {
    const btn = document.createElement('button');
    btn.className = 'thumb';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Mostrar ' + img.alt);
    btn.innerHTML = `<img src="${img.src}" alt="${img.alt}" loading="lazy">`;
    btn.addEventListener('click', () => {
      heroImg.src = img.src;
      heroImg.alt = img.alt;
    });
    // Enter/Space acessível
    btn.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault(); btn.click();
      }
    });
    thumbsEl.appendChild(btn);
  });

  detalhes.classList.add('is-visible');
  // Atualiza aria-expanded do botão que abriu
  document.querySelectorAll('.saber-mais[aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded','false'));
  const trigger = document.querySelector(`.saber-mais[data-id="${id}"]`);
  if (trigger) trigger.setAttribute('aria-expanded','true');

  // Rola suave até a galeria
  detalhes.scrollIntoView({behavior:'smooth', block:'start'});
}

// Listeners dos cards
document.querySelectorAll('.saber-mais').forEach(btn => {
  btn.addEventListener('click', () => abrirGaleria(btn.dataset.id));
});

// Fechar galeria
document.querySelector('.detalhes__close').addEventListener('click', () => {
  detalhes.classList.remove('is-visible');
  document.querySelectorAll('.saber-mais').forEach(b => b.setAttribute('aria-expanded','false'));
  document.getElementById('catalogo').scrollIntoView({behavior:'smooth', block:'start'});
});

// Suporte a deep-link: ?item=orion
const params = new URLSearchParams(location.search);
const item = params.get('item');
if(item && GALERIAS[item]) abrirGaleria(item);