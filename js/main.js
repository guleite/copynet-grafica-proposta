/* Copynet — interações da proposta */
(() => {
  'use strict';

  const ZAP = '5561999123375';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const foto = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
  const reduzMov = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------
     Dados: linhas de produção (detectadas no Instagram)
  ------------------------------------------------------------ */
  const LINHAS = [
    { id: 'papelaria', nome: 'Cartões e papelaria', cor: '#142A5C', codigo: 'Azul Copynet 207 C',
      img: '1718670013921-2f144aba173a', alt: 'Cartões de visita pretos sobre mármore',
      desc: 'Cartão de visita, papel timbrado e tudo o que leva o nome da sua marca para a mão do cliente.',
      itens: ['Cartões de visita', 'Papel timbrado e envelopes', 'Blocos e receituários', 'Tags e cartelas para joias', 'Adesivos e rótulos', 'Pastas e crachás'] },
    { id: 'impressos', nome: 'Folders e impressos', cor: '#00A3E0', codigo: 'Ciano de processo',
      img: '1769893715447-8f12c382e49c', alt: 'Folders e panfletos dobrados',
      desc: 'Panfletos, folders e cardápios para distribuir, deixar no balcão ou entregar no evento.',
      itens: ['Panfletos e flyers', 'Folders com dobra', 'Cardápios', 'Convites', 'Cartazes', 'Cópias e impressões do dia a dia'] },
    { id: 'banners', nome: 'Banners e lonas', cor: '#E6007E', codigo: 'Magenta de processo',
      img: '1693031630146-568e2f72db0e', alt: 'Impressora de grande formato com lona impressa',
      desc: 'Impressão digital em grande formato para fachada, evento, feira e ponto de venda.',
      itens: ['Banners com bastão', 'Lonas para fachada', 'Faixas', 'Roll-up', 'Pôsteres', 'Adesivo em vinil'] },
    { id: 'placas', nome: 'Placas e sinalização', cor: '#FFD100', codigo: 'Amarelo de processo',
      img: '1614469723922-c043ad9fd036', alt: 'Placa amarela de sinalização ao ar livre',
      desc: 'Placas que se leem de longe: identificação de bombas de combustível, segurança, portas e fachadas.',
      itens: ['Placas de identificação', 'Sinalização de segurança', 'Placas em PS e ACM', 'Acrílico recortado', 'Adesivos de parede', 'Placas de porta'] },
    { id: 'festas', nome: 'Festas e lembrancinhas', cor: '#F2A7C3', codigo: 'Rosa confete',
      img: '1531956531700-dc0ee0f1f9a5', alt: 'Mesa de festa com chapéus, pratos e confetes coloridos',
      desc: 'Papelaria de festa com o tema, o nome e a data de quem está celebrando.',
      itens: ['Topos de bolo', 'Caixinhas e embalagens', 'Tags e rótulos', 'Convites', 'Painéis e displays', 'Lembrancinhas'] },
    { id: 'copos', nome: 'Taças, copos e canecas', cor: '#7FD1C7', codigo: 'Verde água',
      img: '1498429152472-9a433d9ddf3b', alt: 'Três pessoas brindando com taças',
      desc: 'Taças de acrílico para casamentos e 15 anos, copos com glitter e canecas com o seu nome ou a sua marca.',
      itens: ['Taças de acrílico', 'Copos com glitter', 'Canecas acrílicas com gel', 'Canecas de porcelana', 'Copos long drink', 'Kits para padrinhos'] },
    { id: 'livros', nome: 'Livros e encadernação', cor: '#8C5A3C', codigo: 'Couro',
      img: '1573848855919-9abecc93e456', alt: 'Livro aberto com páginas em branco',
      desc: 'Do livro de idiomas à apostila do curso: impressão, capa e encadernação feitas aqui.',
      itens: ['Livros sob demanda', 'Apostilas', 'Espiral e wire-o', 'Capa dura', 'Cadernos personalizados', 'Agendas e planners'] },
    { id: 'brindes', nome: 'Impressão 3D e brindes', cor: '#C8A04A', codigo: 'Ouro folha',
      img: '1758387836566-6a342434f5b4', alt: 'Impressora 3D criando uma peça',
      desc: 'Peças em impressão 3D, mousepads e brindes com a marca da empresa para datas comemorativas.',
      itens: ['Peças em impressão 3D', 'Chaveiros', 'Mousepads', 'Kits corporativos', 'Presentes para datas especiais', 'Peças decorativas'] }
  ];
  const linhaPorNome = (nome) => LINHAS.find(l => l.nome === nome);

  /* ------------------------------------------------------------
     Menu mobile
  ------------------------------------------------------------ */
  const btnMenu = $('.menu__abrir');
  const listaMenu = $('#menu-lista');
  btnMenu.addEventListener('click', () => {
    const aberto = btnMenu.getAttribute('aria-expanded') === 'true';
    btnMenu.setAttribute('aria-expanded', String(!aberto));
    listaMenu.classList.toggle('aberto', !aberto);
  });
  $$('#menu-lista a').forEach(a => a.addEventListener('click', () => {
    btnMenu.setAttribute('aria-expanded', 'false');
    listaMenu.classList.remove('aberto');
  }));

  /* ------------------------------------------------------------
     Leque de cores (catálogo)
  ------------------------------------------------------------ */
  const leque = $('#leque');
  const vitrine = $('#vitrine');
  let linhaAtiva = LINHAS[0];

  LINHAS.forEach((l, i) => {
    const b = document.createElement('button');
    b.className = 'lamina';
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.id = 'lamina-' + l.id;
    b.setAttribute('aria-controls', 'vitrine');
    const angulo = -52 + i * (104 / (LINHAS.length - 1));
    b.style.setProperty('--r', angulo.toFixed(1) + 'deg');
    b.style.setProperty('--cor', l.cor);
    b.style.zIndex = String(i + 1);
    b.innerHTML = `<span class="lamina__chip"></span><span class="lamina__nome">${l.nome}</span><span class="lamina__furo"></span>`;
    b.addEventListener('click', () => mostrarLinha(l));
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prox = LINHAS[(i + (e.key === 'ArrowRight' ? 1 : -1) + LINHAS.length) % LINHAS.length];
        mostrarLinha(prox);
        $('#lamina-' + prox.id).focus();
      }
    });
    leque.appendChild(b);
  });
  const rebite = document.createElement('span');
  rebite.className = 'leque__rebite';
  leque.appendChild(rebite);

  function mostrarLinha(l, inicial = false) {
    linhaAtiva = l;
    $$('.lamina', leque).forEach(b => {
      const ativa = b.id === 'lamina-' + l.id;
      b.classList.toggle('ativa', ativa);
      b.setAttribute('aria-selected', String(ativa));
      b.tabIndex = ativa ? 0 : -1;
    });
    vitrine.setAttribute('aria-labelledby', 'lamina-' + l.id);
    const aplicar = () => {
      const img = $('#vitrine-img');
      img.src = foto(l.img, 1100);
      img.alt = l.alt;
      $('#vitrine-amostra').style.background = l.cor;
      $('#vitrine-codigo').textContent = l.codigo;
      $('#vitrine-titulo').textContent = l.nome;
      $('#vitrine-desc').textContent = l.desc;
      $('#vitrine-itens').innerHTML = l.itens.map(t => `<li>${t}</li>`).join('');
      vitrine.style.setProperty('--cor-ativa', l.cor);
      vitrine.classList.remove('trocando');
    };
    if (inicial || reduzMov) { aplicar(); return; }
    vitrine.classList.add('trocando');
    setTimeout(aplicar, 220);
  }
  mostrarLinha(LINHAS[0], true);
  $('#vitrine-cta').addEventListener('click', () => abrirOS({ produto: linhaAtiva.nome }));

  // o leque abre quando entra na tela
  if ('IntersectionObserver' in window && !reduzMov) {
    new IntersectionObserver((ents, obs) => {
      ents.forEach(e => { if (e.isIntersecting) { leque.classList.add('aberto'); obs.disconnect(); } });
    }, { threshold: 0.35 }).observe(leque);
  } else {
    leque.classList.add('aberto');
  }

  /* ------------------------------------------------------------
     Artes de exemplo (desenhadas em canvas com as fontes do site)
  ------------------------------------------------------------ */
  function desenharArte(tipo) {
    const c = document.createElement('canvas');
    c.width = 1400; c.height = 800;
    const x = c.getContext('2d');
    const serif = '"Libre Caslon Text", Georgia, serif';
    const sans = '"Schibsted Grotesk", Arial, sans-serif';
    x.textAlign = 'center';

    if (tipo === 'ipe') {
      x.fillStyle = '#1D4A39'; x.fillRect(0, 0, 1400, 800);
      const flores = [[120, 140, 150], [260, 60, 90], [70, 340, 110], [1280, 660, 170], [1140, 760, 100], [1330, 430, 90], [210, 720, 70], [1200, 120, 60]];
      flores.forEach(([cx, cy, r]) => {
        for (let p = 0; p < 5; p++) {
          const a = p * Math.PI * 2 / 5;
          x.fillStyle = p % 2 ? '#F6C21C' : '#FFD84D';
          x.beginPath(); x.ellipse(cx + Math.cos(a) * r * .45, cy + Math.sin(a) * r * .45, r * .5, r * .34, a, 0, Math.PI * 2); x.fill();
        }
        x.fillStyle = '#B5781A'; x.beginPath(); x.arc(cx, cy, r * .14, 0, Math.PI * 2); x.fill();
      });
      x.fillStyle = '#F5EBD0';
      x.font = `italic 400 140px ${serif}`; x.fillText('Studio Ipê', 700, 400);
      x.font = `500 44px ${sans}`; x.fillStyle = '#FFD84D'; x.fillText('Arquitetura e interiores', 700, 480);
      x.font = `400 34px ${sans}`; x.fillStyle = 'rgba(245,235,208,.8)'; x.fillText('Asa Sul, Brasília', 700, 540);
    }

    if (tipo === 'quinze') {
      const g = x.createLinearGradient(0, 0, 1400, 800);
      g.addColorStop(0, '#FBE3EC'); g.addColorStop(1, '#F2A7C3');
      x.fillStyle = g; x.fillRect(0, 0, 1400, 800);
      for (let i = 0; i < 160; i++) {
        const px = Math.random() * 1400, py = Math.random() * 800;
        if (Math.abs(px - 700) < 330 && Math.abs(py - 400) < 230) continue;
        x.fillStyle = ['#C8A04A', '#E9D08A', '#E6007E', '#ffffff'][i % 4];
        x.save(); x.translate(px, py); x.rotate(Math.random() * 3);
        x.fillRect(-9, -4, 18, 8); x.restore();
      }
      x.strokeStyle = '#C8A04A'; x.lineWidth = 4; x.strokeRect(390, 150, 620, 500);
      x.lineWidth = 1.5; x.strokeRect(404, 164, 592, 472);
      x.fillStyle = '#142A5C';
      x.font = `italic 400 118px ${serif}`; x.fillText('Valentina', 700, 380);
      x.font = `700 60px ${sans}`; x.fillStyle = '#B07D1E'; x.fillText('15 anos', 700, 470);
      x.font = `400 36px ${sans}`; x.fillStyle = '#142A5C'; x.fillText('12 de abril, 20h', 700, 550);
    }

    if (tipo === 'sabor') {
      x.fillStyle = '#FFD100'; x.fillRect(0, 0, 1400, 800);
      x.fillStyle = '#141414';
      for (let i = -800; i < 1400; i += 70) {
        x.save(); x.beginPath(); x.rect(0, 0, 1400, 90); x.rect(0, 710, 1400, 90); x.clip();
        x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 35, 0); x.lineTo(i + 835, 800); x.lineTo(i + 800, 800); x.fill(); x.restore();
      }
      x.font = `800 170px ${sans}`; x.fillText('SABOR', 700, 370);
      x.font = `italic 400 112px ${serif}`; x.fillStyle = '#E6007E'; x.fillText('da 207', 700, 500);
      x.font = `600 42px ${sans}`; x.fillStyle = '#141414'; x.fillText('Marmitas e lanches', 700, 600);
    }
    return c.toDataURL('image/jpeg', 0.9);
  }

  /* ------------------------------------------------------------
     Simulador (prova digital)
  ------------------------------------------------------------ */
  const palco = $('#palco');
  const SUPORTES = [
    { id: 'cartao', nome: 'Cartão', legenda: 'Cartão de visita 9 × 5 cm, couchê 300 g', linha: 'Cartões e papelaria',
      ico: '<rect x="3" y="6" width="18" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 10h7M6 13h4" stroke="currentColor" stroke-width="1.6"/>' },
    { id: 'folder', nome: 'Folder', legenda: 'Folder A4 com duas dobras, couchê 150 g', linha: 'Folders e impressos',
      ico: '<path d="M3 6l6 2v11l-6-2zM9 8l6-2v11l-6 2zM15 6l6 2v11l-6-2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>' },
    { id: 'banner', nome: 'Banner', legenda: 'Banner roll-up 80 × 200 cm, lona fosca', linha: 'Banners e lonas',
      ico: '<path d="M7 3h10M8 3v15h8V3M5 21h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' },
    { id: 'caneca', nome: 'Caneca', legenda: 'Caneca de porcelana 325 ml, impressão sublimática', linha: 'Taças, copos e canecas',
      ico: '<path d="M5 6h11v11a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM16 9h2a2.5 2.5 0 0 1 0 5h-2" fill="none" stroke="currentColor" stroke-width="1.6"/>' },
    { id: 'placa', nome: 'Placa', legenda: 'Placa em PS 40 × 30 cm com fixação por parafusos', linha: 'Placas e sinalização',
      ico: '<rect x="3" y="5" width="18" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="6" cy="8" r=".9" fill="currentColor"/><circle cx="18" cy="8" r=".9" fill="currentColor"/><circle cx="6" cy="16" r=".9" fill="currentColor"/><circle cx="18" cy="16" r=".9" fill="currentColor"/>' }
  ];
  let suporteAtivo = SUPORTES[0];
  let arteImg = null;
  let arteNome = 'arte de exemplo';

  const listaSup = $('#suportes');
  SUPORTES.forEach(s => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'suporte';
    b.setAttribute('aria-pressed', String(s === suporteAtivo));
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${s.ico}</svg>${s.nome}`;
    b.addEventListener('click', () => {
      suporteAtivo = s;
      $$('.suporte', listaSup).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      palco.dataset.suporte = s.id;
      $('#palco-legenda').textContent = s.legenda;
      if (s.id === 'caneca') desenharCaneca();
      reiniciarBrilho();
    });
    listaSup.appendChild(b);
  });

  function definirArte(src, nome) {
    const img = new Image();
    img.onload = () => {
      arteImg = img;
      arteNome = nome;
      palco.style.setProperty('--arte', `url("${src}")`);
      desenharCaneca();
      reiniciarBrilho();
    };
    img.src = src;
  }

  function reiniciarBrilho() {
    if (palco.dataset.acab !== 'brilho') return;
    $$('.brilho', palco).forEach(b => { b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; });
    desenharCaneca();
  }

  $$('input[name="acab"]').forEach(r => r.addEventListener('change', () => {
    palco.dataset.acab = r.value;
    reiniciarBrilho();
    desenharCaneca();
  }));

  // amostras
  const AMOSTRAS = [
    { id: 'ipe', nome: 'Studio Ipê' },
    { id: 'quinze', nome: 'Convite de 15 anos' },
    { id: 'sabor', nome: 'Sabor da 207' }
  ];
  const listaAmo = $('#amostras');
  const prepararAmostras = () => {
    AMOSTRAS.forEach((a, i) => {
      a.src = desenharArte(a.id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'amostra';
      b.setAttribute('aria-pressed', String(i === 0));
      b.setAttribute('aria-label', 'Usar a arte de exemplo ' + a.nome);
      b.innerHTML = `<img src="${a.src}" alt="">`;
      b.addEventListener('click', () => {
        $$('.amostra', listaAmo).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        definirArte(a.src, 'arte de exemplo ' + a.nome);
      });
      listaAmo.appendChild(b);
    });
    definirArte(AMOSTRAS[0].src, 'arte de exemplo ' + AMOSTRAS[0].nome);
  };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => {
    // garante que as fontes usadas no canvas estão carregadas
    return Promise.all([
      document.fonts ? document.fonts.load('italic 400 40px "Libre Caslon Text"') : null,
      document.fonts ? document.fonts.load('700 40px "Schibsted Grotesk"') : null
    ]).catch(() => {});
  }).then(prepararAmostras);

  // envio da imagem do usuário
  const inpProva = $('#prova-arquivo');
  const zonaProva = $('#prova-soltar');
  function lerImagem(file, cb) {
    if (!file || !file.type.startsWith('image/')) return;
    const r = new FileReader();
    r.onload = () => cb(r.result);
    r.readAsDataURL(file);
  }
  inpProva.addEventListener('change', () => {
    const f = inpProva.files[0];
    lerImagem(f, src => {
      $$('.amostra', listaAmo).forEach(x => x.setAttribute('aria-pressed', 'false'));
      definirArte(src, f.name);
    });
  });
  ['dragenter', 'dragover'].forEach(ev => zonaProva.addEventListener(ev, e => { e.preventDefault(); zonaProva.classList.add('sobre'); }));
  ['dragleave', 'drop'].forEach(ev => zonaProva.addEventListener(ev, () => zonaProva.classList.remove('sobre')));
  zonaProva.addEventListener('drop', e => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    lerImagem(f, src => definirArte(src, f.name));
  });

  // caneca: arte "enrolada" num cilindro, coluna por coluna
  const canvasCaneca = $('#caneca');
  function desenharCaneca() {
    if (!arteImg || palco.dataset.suporte !== 'caneca') return;
    const x = canvasCaneca.getContext('2d');
    const W = canvasCaneca.width, H = canvasCaneca.height;
    x.clearRect(0, 0, W, H);
    const L = 120, R = 400, T = 70, B = 400, cx = (L + R) / 2, r = (R - L) / 2, ry = 20;

    // sombra
    x.fillStyle = 'rgba(0,0,0,.35)';
    x.beginPath(); x.ellipse(cx + 30, B + 18, r + 60, 22, 0, 0, Math.PI * 2); x.fill();

    // alça
    x.lineCap = 'round';
    x.strokeStyle = '#cfd4dc'; x.lineWidth = 34;
    x.beginPath(); x.moveTo(R - 6, 140); x.bezierCurveTo(R + 120, 130, R + 120, 330, R - 6, 320); x.stroke();
    x.strokeStyle = '#ffffff'; x.lineWidth = 22;
    x.beginPath(); x.moveTo(R - 6, 146); x.bezierCurveTo(R + 104, 138, R + 104, 322, R - 6, 314); x.stroke();

    // corpo
    x.fillStyle = '#ffffff';
    x.beginPath(); x.moveTo(L, T); x.lineTo(L, B); x.ellipse(cx, B, r, ry, 0, Math.PI, 0, true); x.lineTo(R, T); x.closePath(); x.fill();

    // arte: recorte com a proporção da faixa de impressão (20 × 9 cm)
    const faixaT = 115, faixaH = 235;
    const prop = 20 / 9;
    let sw = arteImg.naturalWidth, sh = arteImg.naturalHeight, sx = 0, sy = 0;
    if (sw / sh > prop) { sx = (sw - sh * prop) / 2; sw = sh * prop; } else { sy = (sh - sw / prop) / 2; sh = sw / prop; }
    // a frente da caneca mostra cerca de 60% da faixa
    const visivel = 0.6;
    for (let px = L; px < R; px++) {
      const u = (px + 0.5 - cx) / r;
      const th = Math.asin(Math.max(-1, Math.min(1, u)));
      const fx = 0.5 + (th / Math.PI) * visivel;
      const curva = Math.sqrt(1 - u * u) * 10;
      x.drawImage(arteImg, sx + fx * sw, sy, Math.max(1, sw / (R - L) * visivel), sh, px, faixaT + curva, 1.4, faixaH);
    }

    // volume
    const g = x.createLinearGradient(L, 0, R, 0);
    g.addColorStop(0, 'rgba(20,30,60,.38)');
    g.addColorStop(.18, 'rgba(20,30,60,.08)');
    g.addColorStop(.34, 'rgba(255,255,255,.0)');
    g.addColorStop(.7, 'rgba(20,30,60,.06)');
    g.addColorStop(1, 'rgba(20,30,60,.42)');
    x.fillStyle = g;
    x.beginPath(); x.moveTo(L, T); x.lineTo(L, B); x.ellipse(cx, B, r, ry, 0, Math.PI, 0, true); x.lineTo(R, T); x.closePath(); x.fill();

    // brilho de verniz
    if (palco.dataset.acab === 'brilho') {
      const gb = x.createLinearGradient(L, 0, R, 0);
      gb.addColorStop(.2, 'rgba(255,255,255,0)');
      gb.addColorStop(.3, 'rgba(255,255,255,.75)');
      gb.addColorStop(.36, 'rgba(255,255,255,0)');
      x.fillStyle = gb; x.fillRect(L, T + 10, R - L, B - T);
    }

    // borda superior
    x.fillStyle = '#eef0f4';
    x.beginPath(); x.ellipse(cx, T, r, ry, 0, 0, Math.PI * 2); x.fill();
    const gi = x.createLinearGradient(0, T - ry, 0, T + ry);
    gi.addColorStop(0, '#8b93a5'); gi.addColorStop(1, '#d9dde5');
    x.fillStyle = gi;
    x.beginPath(); x.ellipse(cx, T + 2, r - 9, ry - 5, 0, 0, Math.PI * 2); x.fill();
  }

  $('#palco-cta').addEventListener('click', () => {
    abrirOS({ produto: suporteAtivo.linha, obs: `Testei no simulador: ${suporteAtivo.legenda} (${arteNome}).` });
  });

  /* ------------------------------------------------------------
     Mesa de luz: checagem de arquivo para impressão
  ------------------------------------------------------------ */
  const FORMATOS = {
    cartao: { nome: 'Cartão de visita 9 × 5 cm', w: 9, h: 5, ideal: 300, min: 200, linha: 'Cartões e papelaria' },
    a5: { nome: 'Panfleto A5', w: 14.8, h: 21, ideal: 300, min: 200, linha: 'Folders e impressos' },
    a4: { nome: 'Folder A4', w: 21, h: 29.7, ideal: 300, min: 200, linha: 'Folders e impressos' },
    a3: { nome: 'Pôster A3', w: 29.7, h: 42, ideal: 250, min: 150, linha: 'Banners e lonas' },
    caneca: { nome: 'Caneca, faixa 20 × 9 cm', w: 20, h: 9, ideal: 250, min: 150, linha: 'Taças, copos e canecas' },
    placa: { nome: 'Placa 40 × 30 cm', w: 40, h: 30, ideal: 150, min: 100, linha: 'Placas e sinalização' },
    banner: { nome: 'Banner 80 × 120 cm', w: 80, h: 120, ideal: 100, min: 72, linha: 'Banners e lonas' }
  };
  const inpArq = $('#arq-arquivo');
  const luz = $('#luz');
  const selFormato = $('#arq-formato');
  let arquivoAtual = null;
  let infoArquivo = null;

  const fmtMB = (b) => (b / 1048576).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' MB';

  function analisar() {
    if (!arquivoAtual) return;
    const f = FORMATOS[selFormato.value];
    const laudo = $('#laudo');
    const lista = $('#laudo-lista');
    const nota = $('#laudo-nota');
    const medidor = $('#medidor');
    const itens = [];
    const ext = (arquivoAtual.name.split('.').pop() || '').toLowerCase();
    laudo.hidden = false;

    if (infoArquivo && infoArquivo.vetor) {
      medidor.style.display = 'none';
      nota.textContent = 'Vetor: fica nítido em qualquer tamanho';
      itens.push(['ok', `Arquivo ${ext.toUpperCase()} vetorial, ideal para ${f.nome.toLowerCase()}.`]);
      itens.push(['alerta', 'Converta os textos em curvas ou mande as fontes junto.']);
    } else if (infoArquivo && infoArquivo.w) {
      medidor.style.display = '';
      // casa a orientação da arte com a do formato
      const paisagemArte = infoArquivo.w >= infoArquivo.h;
      const paisagemFmt = f.w >= f.h;
      const fw = paisagemArte === paisagemFmt ? f.w : f.h;
      const fh = paisagemArte === paisagemFmt ? f.h : f.w;
      const dpi = Math.round(Math.min(infoArquivo.w / (fw / 2.54), infoArquivo.h / (fh / 2.54)));
      const pos = Math.max(2, Math.min(98, (dpi / f.ideal) / 1.6 * 100));
      $('#medidor-ponteiro').style.left = pos + '%';
      let veredito;
      if (dpi >= f.ideal) { veredito = 'ok'; nota.textContent = `${dpi} dpi: imprime com nitidez`; }
      else if (dpi >= f.min) { veredito = 'alerta'; nota.textContent = `${dpi} dpi: imprime bem, sem sobra`; }
      else { veredito = 'ruim'; nota.textContent = `${dpi} dpi: pode sair serrilhado`; }
      itens.push([veredito, `${infoArquivo.w} × ${infoArquivo.h} px no formato ${f.nome.toLowerCase()}. O recomendado é ${f.ideal} dpi; o mínimo, ${f.min} dpi.`]);
      if (veredito === 'ruim') itens.push(['ruim', 'Procure uma versão maior da imagem ou deixe a equipe redesenhar o logo em vetor.']);
      const propArte = infoArquivo.w / infoArquivo.h, propFmt = fw / fh;
      const dif = Math.abs(propArte - propFmt) / propFmt;
      if (dif < 0.06) itens.push(['ok', 'A proporção da arte bate com o formato.']);
      else itens.push(['alerta', `A arte é ${propArte > propFmt ? 'mais larga' : 'mais alta'} que o formato: uma parte será cortada ou precisará de ajuste.`]);
      itens.push(['ok', 'Imagens de tela vêm em RGB. Convertemos para CMYK e avisamos se alguma cor mudar.']);
    } else {
      medidor.style.display = 'none';
      nota.textContent = `Arquivo ${ext.toUpperCase()} recebido`;
      itens.push(['ok', 'Formato aceito. A equipe confere resolução, fontes e cores na pré-impressão.']);
      itens.push(['alerta', 'Converta os textos em curvas ou mande as fontes junto.']);
    }
    itens.push(['alerta', 'Deixe 3 mm de sangria e mantenha textos a pelo menos 5 mm da borda de corte.']);
    itens.push(['ok', `${fmtMB(arquivoAtual.size)}: dá para mandar direto pelo WhatsApp.`]);
    lista.innerHTML = itens.map(([c, t]) => `<li class="${c}">${t}</li>`).join('');
  }

  function receberArquivo(file) {
    if (!file) return;
    arquivoAtual = file;
    infoArquivo = null;
    const vazio = $('.luz__vazio', luz), cheio = $('.luz__cheio', luz), previa = $('#luz-previa');
    const ehImg = file.type.startsWith('image/');
    const ehSvg = file.type === 'image/svg+xml' || /\.svg$/i.test(file.name);
    const ehVetor = ehSvg || /\.(ai|eps|cdr|pdf)$/i.test(file.name);
    if (ehImg) {
      const url = URL.createObjectURL(file);
      previa.onload = () => {
        infoArquivo = ehSvg ? { vetor: true } : { w: previa.naturalWidth, h: previa.naturalHeight };
        $('.lupa', luz).style.backgroundImage = `url("${url}")`;
        analisar();
      };
      previa.src = url;
      vazio.hidden = true; cheio.hidden = false;
    } else {
      infoArquivo = ehVetor && !/\.pdf$/i.test(file.name) ? { vetor: true } : null;
      vazio.hidden = false; cheio.hidden = true;
      $('strong', vazio).textContent = file.name;
      $('span', vazio).textContent = 'Toque para trocar o arquivo';
      analisar();
    }
  }
  inpArq.addEventListener('change', () => receberArquivo(inpArq.files[0]));
  selFormato.addEventListener('change', analisar);
  ['dragenter', 'dragover'].forEach(ev => luz.addEventListener(ev, e => { e.preventDefault(); luz.classList.add('sobre'); }));
  ['dragleave', 'drop'].forEach(ev => luz.addEventListener(ev, () => luz.classList.remove('sobre')));
  luz.addEventListener('drop', e => { e.preventDefault(); receberArquivo(e.dataTransfer.files[0]); });

  // conta-fios: aumenta 3× a região sob o cursor
  const lupa = $('.lupa', luz);
  luz.addEventListener('mousemove', e => {
    const img = $('#luz-previa');
    if (!infoArquivo || !infoArquivo.w || $('.luz__cheio', luz).hidden) return;
    const r = img.getBoundingClientRect(), lr = luz.getBoundingClientRect();
    const px = e.clientX - r.left, py = e.clientY - r.top;
    if (px < 0 || py < 0 || px > r.width || py > r.height) { luz.classList.remove('lupa-on'); return; }
    luz.classList.add('lupa-on');
    const z = 3;
    lupa.style.left = (e.clientX - lr.left - 19) + 'px';
    lupa.style.top = (e.clientY - lr.top - 19) + 'px';
    lupa.style.backgroundSize = `${r.width * z}px ${r.height * z}px`;
    lupa.style.backgroundPosition = `${-(px * z - 75)}px ${-(py * z - 75)}px`;
  });
  luz.addEventListener('mouseleave', () => luz.classList.remove('lupa-on'));

  $('#laudo-enviar').addEventListener('click', () => {
    const f = FORMATOS[selFormato.value];
    const nota = $('#laudo-nota').textContent;
    abrirOS({
      produto: f.linha,
      arte: 'Já tenho a arte pronta',
      obs: `Arquivo: ${arquivoAtual ? arquivoAtual.name : ''} para ${f.nome} (${nota}). Vou anexar na conversa.`
    });
  });

  /* ------------------------------------------------------------
     Varal de trabalhos
  ------------------------------------------------------------ */
  const TRABALHOS = [
    { t: 'Placas de combustível', d: 'Gasolina e Diesel S-10 com cores marcantes e leitura de longe.', img: '1764351661278-bddc78a02b42', alt: 'Placas de sinalização' },
    { t: 'Livro de japonês', d: 'Impressão e encadernação de um livro de idiomas, página por página.', img: '1595123336219-5eedd543bc4a', alt: 'Pilha de livros encadernados' },
    { t: 'Taças de acrílico', d: 'Personalizadas para casamentos, 15 anos e formaturas.', img: '1510812431401-41d2bd2722f3', alt: 'Pessoas brindando com taças' },
    { t: 'Caneca com gel', d: 'Caneca acrílica com gel congelante que mantém a bebida gelada.', img: '1516390118834-21602d501886', alt: 'Caneca branca sobre a mesa' },
    { t: 'Tags para joias', d: 'Cartelas e tags para pratas, semijoias e bijuterias.', img: '1786052337373-c4723790f67e', alt: 'Anel dourado com etiqueta' },
    { t: 'Peças em 3D', d: 'Produzidas na impressora 3D da loja, do protótipo ao chaveiro.', img: '1642969164999-979483e21601', alt: 'Impressora 3D em funcionamento' },
    { t: 'Presentes de Dia dos Pais', d: 'Brindes personalizados para datas que pedem um detalhe a mais.', img: '1608755727748-dfa2e44f255b', alt: 'Caixa de presente com laço' },
    { t: 'Impressora nova', d: 'Chegou equipamento novo para imprimir com mais qualidade e rapidez.', img: '1706895040634-62055892cbbb', alt: 'Detalhe de uma impressora profissional' },
    { t: 'Papelaria de festa', d: 'Papel personalizado com o tema de cada comemoração.', img: '1530103862676-de8c9debad1d', alt: 'Balões coloridos de festa' }
  ];
  const rot = [-2.4, 1.8, -1.1, 2.6, -2, 1.2, -2.8, 1.6, -1.4];
  const folhas = $('#varal-folhas');
  folhas.innerHTML = TRABALHOS.map((w, i) => `
    <li class="folha" style="--rot:${rot[i % rot.length]}deg">
      <span class="prendedor" aria-hidden="true"></span>
      <div class="folha__papel">
        <img src="${foto(w.img, 640)}" alt="${w.alt}" loading="lazy" width="640" height="800">
        <h3>${w.t}</h3>
        <p>${w.d}</p>
      </div>
    </li>`).join('');
  const trilho = $('#varal-trilho');
  $$('.varal__seta').forEach(b => b.addEventListener('click', () => {
    const passo = ($('.folha', folhas).offsetWidth + 40) * (window.innerWidth < 680 ? 1 : 2);
    trilho.scrollBy({ left: passo * Number(b.dataset.dir), behavior: reduzMov ? 'auto' : 'smooth' });
  }));

  /* ------------------------------------------------------------
     Caminho: a linha dourada acompanha a rolagem
  ------------------------------------------------------------ */
  const trilha = $('#trilha');
  const nos = $$('li', trilha);
  let pedindo = false;
  function atualizarTrilha() {
    pedindo = false;
    const r = trilha.getBoundingClientRect();
    const vh = window.innerHeight;
    const linhaVista = vh * 0.72;
    const mobile = window.innerWidth <= 900;
    let prog;
    if (mobile) prog = (linhaVista - r.top) / r.height;
    else prog = (vh * 0.9 - r.top) / (vh * 0.55);
    prog = Math.max(0, Math.min(1, prog));
    trilha.style.setProperty('--prog', prog.toFixed(3));
    nos.forEach((li, i) => {
      const lim = mobile ? (li.getBoundingClientRect().top < linhaVista) : (prog >= i / (nos.length - 1) - 0.001);
      li.classList.toggle('passou', lim);
    });
  }
  window.addEventListener('scroll', () => { if (!pedindo) { pedindo = true; requestAnimationFrame(atualizarTrilha); } }, { passive: true });
  window.addEventListener('resize', atualizarTrilha);
  atualizarTrilha();

  /* ------------------------------------------------------------
     Ordem de serviço (formulário de qualificação → WhatsApp)
  ------------------------------------------------------------ */
  const os = $('#os');
  const form = $('#os-form');
  const ticket = $('#ticket');
  const ETAPAS = ['produto', 'perfil', 'quantidade', 'arte', 'prazo', 'contato'];
  const QTD = ['De 1 a 10', 'De 11 a 50', 'De 51 a 200', 'De 201 a 1.000', 'Mais de 1.000'];
  const FOLHAS_PILHA = [3, 7, 12, 18, 26];
  let estado = {};
  let etapa = 0;
  let ultimoFoco = null;
  let urlZap = '';

  // opções de produto (mesmas cores do leque)
  $('.opcoes--produto').innerHTML = LINHAS.map(l =>
    `<button type="button" data-valor="${l.nome}" style="--cor:${l.cor}"><i aria-hidden="true"></i><b>${l.nome}</b></button>`).join('') +
    `<button type="button" data-valor="Outro material" style="--cor:#D5D9E2"><i aria-hidden="true"></i><b>Outra coisa</b></button>`;

  // pilha de papel
  const pilha = $('#pilha');
  pilha.innerHTML = '<span></span>'.repeat(26);
  const qtd = $('#os-qtd');
  function atualizarPilha() {
    const n = FOLHAS_PILHA[qtd.value];
    $$('span', pilha).forEach((s, i) => {
      s.style.bottom = (i < n ? i * 5 : n * 5 + 60) + 'px';
      s.style.opacity = i < n ? 1 : 0;
      s.style.transform = `translateX(${(i % 3 - 1) * 3}px)`;
    });
    $('#os-qtd-rotulo').textContent = QTD[qtd.value];
  }
  qtd.addEventListener('input', atualizarPilha);
  $('#os-qtd-ok').addEventListener('click', () => { escolher('quantidade', QTD[qtd.value]); });

  function novoNumero() { $('#ticket-num').textContent = String(Math.floor(1000 + Math.random() * 9000)); }

  function marcarTicket(campo, valor) {
    const linha = $(`[data-t="${campo}"]`, ticket);
    if (!linha) return;
    $('dd', linha).textContent = valor || '…';
    linha.classList.toggle('ok', Boolean(valor));
  }

  function mostrarEtapa(i) {
    etapa = i;
    $$('.etapa', form).forEach(el => { el.hidden = el.dataset.etapa !== ETAPAS[i]; });
    $('#os-passo').textContent = `Passo ${i + 1} de ${ETAPAS.length}`;
    $('#os-barra').style.width = ((i + 1) / ETAPAS.length * 100) + '%';
    $('#os-voltar').hidden = i === 0;
    const atual = $(`.etapa[data-etapa="${ETAPAS[i]}"]`, form);
    // marca a opção já escolhida
    $$('.opcoes button', atual).forEach(b => b.classList.toggle('sel', b.dataset.valor === estado[ETAPAS[i]]));
    if (ETAPAS[i] === 'quantidade') atualizarPilha();
    const foco = $('.opcoes button.sel', atual) || $('button, input', atual);
    if (foco) setTimeout(() => foco.focus({ preventScroll: true }), 60);
    $('.os__perguntas').scrollTop = 0;
  }

  function proximaPendente(desde = 0) {
    for (let i = desde; i < ETAPAS.length; i++) if (!estado[ETAPAS[i]]) return i;
    return ETAPAS.length - 1;
  }

  function escolher(campo, valor) {
    estado[campo] = valor;
    marcarTicket(campo, valor);
    setTimeout(() => mostrarEtapa(proximaPendente(ETAPAS.indexOf(campo) + 1)), reduzMov ? 0 : 260);
  }

  $$('.opcoes', form).forEach(grupo => grupo.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    $$('button', grupo).forEach(x => x.classList.toggle('sel', x === b));
    escolher(grupo.dataset.campo, b.dataset.valor);
  }));

  $('#os-voltar').addEventListener('click', () => { if (etapa > 0) mostrarEtapa(etapa - 1); });

  // máscara simples de telefone
  const tel = $('#os-tel');
  tel.addEventListener('input', () => {
    let d = tel.value.replace(/\D/g, '').slice(0, 11);
    if (d.length > 6) tel.value = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    else if (d.length > 2) tel.value = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    else tel.value = d;
  });
  $('#os-nome').addEventListener('input', e => marcarTicket('contato', e.target.value.trim()));

  function resetar() {
    estado = {};
    form.reset();
    qtd.value = 1;
    $$('.opcoes button', form).forEach(b => b.classList.remove('sel'));
    ETAPAS.forEach(c => marcarTicket(c, ''));
    $$('.campo').forEach(c => c.classList.remove('erro'));
    $('#os-erro').textContent = '';
    ticket.classList.remove('imprimindo', 'aprovado');
    os.classList.remove('fim');
    form.hidden = false;
    $('#os-fim').hidden = true;
    $('#os-passo').hidden = false;
    $('.os__progresso').hidden = false;
    novoNumero();
  }

  function abrirOS(pre = {}) {
    ultimoFoco = document.activeElement;
    resetar();
    if (pre.produto) { estado.produto = pre.produto; marcarTicket('produto', pre.produto); }
    if (pre.arte) { estado.arte = pre.arte; marcarTicket('arte', pre.arte); }
    if (pre.obs) $('#os-obs').value = pre.obs;
    os.hidden = false;
    document.body.style.overflow = 'hidden';
    mostrarEtapa(proximaPendente(0));
  }
  function fecharOS() {
    os.hidden = true;
    document.body.style.overflow = '';
    if (ultimoFoco) ultimoFoco.focus({ preventScroll: true });
  }
  $$('[data-abrir-os]').forEach(b => b.addEventListener('click', () => abrirOS()));
  $$('[data-fechar-os]').forEach(b => b.addEventListener('click', fecharOS));
  document.addEventListener('keydown', e => {
    if (os.hidden) return;
    if (e.key === 'Escape') fecharOS();
    if (e.key === 'Tab') {
      const foc = $$('button:not([hidden]), a[href], input, textarea, select', os).filter(el => el.offsetParent !== null);
      if (!foc.length) return;
      const pri = foc[0], ult = foc[foc.length - 1];
      if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
      else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
    }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const nome = $('#os-nome').value.trim();
    const fone = tel.value.replace(/\D/g, '');
    const erros = [];
    $('#os-nome').closest('.campo').classList.toggle('erro', nome.length < 2);
    $('#os-tel').closest('.campo').classList.toggle('erro', fone.length < 10);
    if (nome.length < 2) erros.push('seu nome');
    if (fone.length < 10) erros.push('um WhatsApp com DDD');
    if (erros.length) {
      $('#os-erro').textContent = 'Preencha ' + erros.join(' e ') + ' para a gente responder.';
      (nome.length < 2 ? $('#os-nome') : tel).focus();
      return;
    }
    $('#os-erro').textContent = '';
    estado.contato = nome;
    marcarTicket('contato', nome);

    const retirada = $('input[name="retirada"]:checked').value;
    const obs = $('#os-obs').value.trim();
    const num = $('#ticket-num').textContent;
    const linhas = [
      'Olá, Copynet! Montei meu pedido pelo site.',
      '',
      `*Ordem nº ${num}*`,
      `• Produto: ${estado.produto || '-'}`,
      `• Para: ${estado.perfil || '-'}`,
      `• Quantidade: ${estado.quantidade || '-'}`,
      `• Arte: ${estado.arte || '-'}`,
      `• Prazo: ${estado.prazo || '-'}`,
      `• Entrega: ${retirada}`,
      `• Nome: ${nome}`,
      `• WhatsApp: ${tel.value}`
    ];
    if (obs) linhas.push(`• Detalhes: ${obs}`);
    urlZap = `https://wa.me/${ZAP}?text=${encodeURIComponent(linhas.join('\n'))}`;
    window.open(urlZap, '_blank', 'noopener');

    // final: ticket "imprime" e recebe o carimbo
    form.hidden = true;
    $('#os-passo').hidden = true;
    $('.os__progresso').hidden = true;
    $('#os-fim').hidden = false;
    $('#os-zap-again').href = urlZap;
    os.classList.add('fim');
    ticket.classList.remove('imprimindo', 'aprovado');
    void ticket.offsetWidth;
    ticket.classList.add('imprimindo', 'aprovado');
    setTimeout(() => $('#os-zap-again').focus({ preventScroll: true }), 100);
  });

  $('#os-refazer').addEventListener('click', () => {
    resetar();
    mostrarEtapa(0);
  });
})();
