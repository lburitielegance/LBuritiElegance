/* =====================================================
   LBuriti Elegance — produtos + carrinho + WhatsApp
   Para editar/adicionar produto: mexa só na lista PRODUTOS.
   Formato: ['Nome', preço, ['cor:foto', 'cor:foto', ...]]
   - "cor" é hex sem # (ou rb / br / kc para degradês)
   - "foto" é o nome do arquivo em fotos/ sem ".jpeg"
   - Comece a foto com @ para arquivo fora da pasta fotos/
   - Terceiro item opcional "cor:foto:texto" mostra texto no quadradinho
===================================================== */
var WPP = '5511994018861';

var GRAD = {
  rb: 'linear-gradient(135deg,#ff007f,#7f00ff,#00f0ff,#00ff7f,#ffff00)',
  br: 'linear-gradient(135deg,#271a08,#b9a57a,#000)',
  kc: 'linear-gradient(135deg,#f5ebe0,#cccae3,#b99077,#967155,#2b1c10)'
};

var PRODUTOS = {
  final: { badge: 'Novo', items: [
    ['Vestido Ângela', 360, ['dd3838:angelasalmao']],
    ['Vestido de Luxo', 320, ['c25050:luxojuntas', 'dd3838:luxosalmao', 'ce3434:salmaoperto', 'f1ccb2:luxobege', 'ffdede:begeperto']],
    ['Vestido Simone', 320, ['297e29:simoneverdeclaro', 'fc1414:simonered', 'f1eded:simonewhite']],
    ['Vestido Cida', 320, ['124236:cidaverdeaguaescuro', '276141:cidaverdeperto', 'f1eded:cidawhite', 'f1eded:cidawhiteperto']],
    ['Vestido Camilla', 340, ['a01f1f:camillared', '9e1f1f:camillaredperto', 'f1eded:camillawhite', '2f2e63:camillacores']],
    ['Vestido Ariana', 250, ['d8c3a5:arianabege', 'd8c3a5:arianabegeperto']],
    ['Vestido Celine', 360, ['a03f25:celinesalmao']],
    ['Vestido Mônica', 340, ['7a1a1a:monicavinho', 'f3cd97:monicabege', '84af53:monicacores']],
    ['Vestido Amar', 370, ['398f83:amarverdeagua', '21a190:amarverdeperto', 'f1eded:amarwhite', 'ece5e5:amarwhiteperto']],
    ['Conjunto Luna', 360, ['8bcac2:lunaverdeagua', 'a01f1f:lunared', 'f1eded:lunawhite']],
    ['Conjunto Andressa', 370, ['c76161:andressajuntas', 'a01f1f:andressared', 'a01f1f:andressaredperto', 'f1eded:andressawhite', 'f1eded:andressawhiteperto']]
  ]},
  vtrico: { badge: 'Novo', items: [
    ['Vestido Tricô Keylla', 380, ['582069:keyllaroxo', 'kc:keyllacores']],
    ['Vestido Tricô Maria', 300, ['060a47:mariaazulescuro', 'rb:mariacores']],
    ['Vestido Tricô Ana', 380, ['060a47:anaazulescuro', 'rb:anacores']],
    ['Vestido Tricô Luiza', 400, ['083b15:luizaverde', 'rb:luizacores']],
    ['Vestido Tricô Luna', 340, ['722F37:lunavinho', 'F5F5DC:lunabege', 'rb:lunacores']],
    ['Vestido Tricô Sara', 350, ['ffffff:sarabranco', 'rb:saracores']],
    ['Vestido Tricô Marta', 300, ['461010:martamarrom', 'br:martacores']],
    ['Vestido Tricô Sandra', 250, ['b40101:sandravermelho', '454346:sandracinzaescuro', '522f1b:sandramarrom', '9c895e:sandrabege', '325f35:sandraverde', '000000:sandrapreto']],
    ['Vestido Tricô Bruna', 300, ['e4e2ec:brunabranco', 'br:brunacores']],
    ['Vestido Tricô Yasmin', 380, ['275238:yasminverde', 'br:yasmincores']],
    ['Vestido Tricô Juliana', 400, ['63b67f:julianaverde', 'br:julianacores']],
    ['Vestido Tricô Raquel', 350, ['704c1d:raquelmarrom', 'br:raquelcores']],
    ['Vestido Tricô Rute', 220, ['060a47:ruteazulescuro', 'br:rutecores']],
    ['Vestido Tricô Laís', 300, ['132b47:laisverde', 'br:laiscores']],
    ['Vestido Tricô Vitória', 300, ['e4e2ec:vitoriabranco', 'br:vitoriacores']],
    ['Vestido Tricô Karla', 300, ['e4e2ec:karlabranco', 'br:karlacores']],
    ['Vestido Tricô Fabiana', 340, ['32472a:fabianaverde', 'br:fabianacores']],
    ['Vestido Tricô Eduarda', 300, ['1b2e1c:eduardaverde', 'br:eduardacores']],
    ['Vestido Tricô Nicolly', 350, ['b40101:nicollyvermelho', 'br:nicollycores']],
    ['Vestido Tricô Stella', 380, ['ffffff:@stella380']],
    ['Vestido Tricô Júlia', 300, ['ffffff:@julia300']],
    ['Vestido Tricô Vitória', 400, ['ffffff:@vitoria400']],
    ['Vestido Tricô Carla', 320, ['ffffff:@carla320']],
    ['Vestido Tricô Márcia', 400, ['ffffff:@marcia400']],
    ['Vestido Tricô Larah', 400, ['ffffff:@larah400']]
  ]},
  ctrico: { badge: 'Novo', items: [
    ['Conjunto Tricô Flávia', 280, ['060a47:flaviaazulescuro', 'rb:flaviacores']],
    ['Conjunto Tricô Lúcia', 350, ['150b50:luciaazulescuro', '351021:luciavinho']],
    ['Conjunto Tricô Débora', 380, ['3b1726:deboravinho', 'br:deboracores']],
    ['Conjunto Tricô Priscila', 400, ['3b1726:priscilavinho', 'br:priscilacores']],
    ['Conjunto Tricô Rosana', 380, ['3b1726:rosanavinho', 'br:rosanacores']],
    ['Conjunto Tricô Cristina', 400, ['070d61:cristinaazul', 'br:cristinacores']],
    ['Conjunto Tricô Bárbara', 380, ['722F37:barbaravinho', '000000:barbarapreto', 'br:barbaracores']],
    ['Conjunto Tricô Emilly', 340, ['351e0b:emillymarrom', 'br:emillycores']]
  ]},
  vestidos: { badge: 'Novo', items: [
    ['Vestido Midi Bordado', 250, ['ffffff:midi1:1', 'ffffff:midi2:2', 'ffffff:midi3:3', 'ffffff:midi4:4', 'ffffff:midi5:5', 'ffffff:midi6:6', 'ffffff:midi7:7']],
    ['Vestido Midi', 200, ['9dd3e0:midiazul', 'ffffff:midibranco', '808080:midicinza', 'ffa500:midilaranja', 'ffc0cb:midipink', '000000:midipreto', '008000:midiverde']]
  ]},
  conjuntos: { badge: 'Novo', items: [] },
  bolsas: { cat: 'Bolsa', items: [
    ['Bolsa Elegance', 100, ['ffc2ed:bolsa2', '000000:bolsa5']],
    ['Bolsa Classic', 100, ['000000:bolsa8', 'ffc2ed:bolsa9', 'ce954a:bolsa10']],
    ['Bolsa Urban', 120, ['ffffff:bolsa7']],
    ['Bolsa Soft', 150, ['ffffff:bolsa4']],
    ['Bolsa Premium', 150, ['ffffff:bolsa6']],
    ['Bolsa Style', 100, ['ffffff:bolsa3']]
  ]},
  blusas: { badge: 'Novo', items: [
    ['Blusa Mimo Urso', 220, ['006400:ursoverde', 'br:ursocores']],
    ['Blusa Listrada', 200, ['ffc0cb:listrarosa', 'br:listracores']],
    ['Blusa Xadrez', 180, ['ff8c00:xadrezlaranja', 'br:xadrezcores']]
  ]}
};

/* ===== Helpers ===== */
var $ = function (s, c) { return (c || document).querySelector(s); };
var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
var money = function (v) { return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }); };

function parseSw(str) {
  var p = str.split(':');
  var f = p[1];
  var src = f.charAt(0) === '@' ? f.slice(1) + '.jpeg' : 'fotos/' + f + '.jpeg';
  return { color: GRAD[p[0]] || '#' + p[0], img: src, ref: f.replace('@', ''), label: p[2] || '' };
}

var CATALOGO = {}; // id -> produto

/* ===== Montar cards ===== */
var cardIndex = 0;
function buildCards() {
  $$('.grid').forEach(function (grid) {
    var key = grid.getAttribute('data-key');
    var sec = PRODUTOS[key];
    if (!sec || !sec.items.length) {
      grid.innerHTML = '<p class="empty">Novidades chegando em breve. Fique de olho!</p>';
      return;
    }
    grid.innerHTML = sec.items.map(function (it, n) {
      var id = key + '-' + n;
      var sw = it[2].map(parseSw);
      CATALOGO[id] = { id: id, name: it[0], price: it[1], sw: sw };
      var swHtml = sw.length > 1 ? '<div class="swatches">' + sw.map(function (s, i) {
        return '<button class="swatch' + (i === 0 ? ' active' : '') + '" data-i="' + i + '" style="background:' + s.color + '" aria-label="Opção ' + (i + 1) + '">' + s.label + '</button>';
      }).join('') + '</div>' : '';
      return '<article class="card" data-id="' + id + '" data-sel="0" style="transition-delay:' + ((n % 4) * 90) + 'ms">' +
        '<div class="card-img">' +
          (sec.badge ? '<span class="badge">' + sec.badge + '</span>' : '') +
          '<img src="' + sw[0].img + '" alt="' + it[0] + '" loading="lazy">' +
          '<div class="card-more"><a href="https://wa.me/' + WPP + '?text=' + encodeURIComponent('Olá! Tenho interesse em: ' + it[0]) + '" target="_blank" rel="noopener">Saiba mais</a></div>' +
        '</div>' +
        '<div class="card-info">' +
          (sec.cat ? '<p class="cat">' + sec.cat + '</p>' : '') +
          '<h3>' + it[0] + '</h3><p class="price">' + money(it[1]) + '</p>' + swHtml +
          '<button class="btn-add" data-add="' + id + '"><svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg><span>Adicionar ao carrinho</span></button>' +
        '</div></article>';
    }).join('');
  });
}

/* ===== Animação de entrada (scroll) ===== */
var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) { var el = e.target; el.classList.add('visible'); io.unobserve(el); if (el.classList.contains('card')) setTimeout(function () { el.style.transitionDelay = ''; el.classList.add('settled'); }, 1500); }
  });
}, { threshold: 0.12 });
function observe() { $$('.reveal,.reveal-left,.reveal-right,.card').forEach(function (el) { io.observe(el); }); }

/* ===== Carrinho ===== */
var cart = [];
try { cart = JSON.parse(localStorage.getItem('lb_cart') || '[]'); } catch (e) { cart = []; }
function save() { try { localStorage.setItem('lb_cart', JSON.stringify(cart)); } catch (e) {} }
function count() { return cart.reduce(function (a, i) { return a + i.qty; }, 0); }
function total() { return cart.reduce(function (a, i) { return a + i.qty * i.price; }, 0); }

var fab = $('#cartFab'), badgeEl = $('#cartCount'), drawer = $('#drawer'), overlay = $('#overlay');

function toast(msg) {
  var t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2200);
}

function renderCart() {
  var n = count();
  badgeEl.textContent = n; badgeEl.classList.toggle('show', n > 0);
  var body = $('#drawerBody');
  $('#drawerFoot').style.display = n ? '' : 'none';
  if (!cart.length) {
    body.innerHTML = '<div class="empty-cart"><svg viewBox="0 0 24 24"><path d="M19 7h-2.2A4.8 4.8 0 0012 2a4.8 4.8 0 00-4.8 5H5a1 1 0 00-1 1.1l1.2 12a1 1 0 001 .9h13.6a1 1 0 001-.9l1.2-12A1 1 0 0019 7zm-7-3a2.8 2.8 0 012.8 3H9.2A2.8 2.8 0 0112 4z"/></svg><p>Seu carrinho está vazio.<br>Escolha uma peça e toque em “Adicionar ao carrinho”.</p></div>';
    return;
  }
  body.innerHTML = cart.map(function (i) {
    return '<div class="ci" data-key="' + i.key + '"><img src="' + i.img + '" alt="">' +
      '<div class="ci-info"><h4>' + i.name + '</h4>' + (i.multi ? '<small>Opção ' + (i.opt + 1) + '</small>' : '') +
      '<div class="ci-row"><div class="qty"><button data-act="dec" aria-label="Diminuir">−</button><span>' + i.qty + '</span><button data-act="inc" aria-label="Aumentar">+</button></div>' +
      '<span class="ci-price">' + money(i.price * i.qty) + '</span></div>' +
      '<button class="rm" data-act="rm">Remover</button></div></div>';
  }).join('');
  $('#cartTotal').textContent = money(total());
}

function addToCart(id, imgEl, btn) {
  var card = $('.card[data-id="' + id + '"]');
  var p = CATALOGO[id], opt = parseInt(card.getAttribute('data-sel'), 10), s = p.sw[opt];
  var key = id + '-' + opt;
  var found = cart.filter(function (i) { return i.key === key; })[0];
  if (found) found.qty++;
  else cart.push({ key: key, name: p.name, price: p.price, img: s.img, ref: s.ref, opt: opt, multi: p.sw.length > 1, qty: 1 });
  save(); renderCart();
  flyToCart(imgEl);
  fab.classList.remove('bump'); void fab.offsetWidth; fab.classList.add('bump');
  btn.classList.add('done'); var sp = $('span', btn); var old = 'Adicionar ao carrinho'; sp.textContent = 'Adicionado!';
  setTimeout(function () { btn.classList.remove('done'); sp.textContent = old; }, 1400);
  toast(p.name + ' foi para o carrinho');
}

function flyToCart(img) {
  var r = img.getBoundingClientRect(), t = fab.getBoundingClientRect();
  var c = document.createElement('img'); c.src = img.src; c.className = 'fly';
  c.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
  document.body.appendChild(c);
  var dx = t.left + t.width / 2 - (r.left + r.width / 2), dy = t.top + t.height / 2 - (r.top + r.height / 2);
  var a = c.animate([
    { transform: 'translate(0,0) scale(1)', opacity: 1 },
    { transform: 'translate(' + dx * 0.6 + 'px,' + (dy * 0.6 - 90) + 'px) scale(.45)', opacity: .9, offset: .55 },
    { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.05)', opacity: .2 }
  ], { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)' });
  a.onfinish = function () { c.remove(); };
}

function openDrawer() { drawer.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeDrawer() { drawer.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow = ''; }
function openModal() { $('#modal').classList.add('open'); setTimeout(function () { $('#buyerName').focus(); }, 400); }
function closeModal() { $('#modal').classList.remove('open'); }

function sendWpp(text) {
  var url = 'https://wa.me/' + WPP + '?text=' + encodeURIComponent(text);
  var w = window.open(url, '_blank');
  if (!w) window.location.href = url;
}

/* ===== Eventos ===== */
document.addEventListener('click', function (e) {
  var t = e.target;

  // ripple em botões
  var b = t.closest('.btn,.btn-add');
  if (b) {
    var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), s = document.createElement('span');
    s.className = 'ripple'; s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
    b.appendChild(s); setTimeout(function () { s.remove(); }, 600);
  }

  // trocar cor
  var sw = t.closest('.swatch');
  if (sw) {
    var card = sw.closest('.card'), p = CATALOGO[card.getAttribute('data-id')], i = parseInt(sw.getAttribute('data-i'), 10);
    $$('.swatch', card).forEach(function (x) { x.classList.remove('active'); });
    sw.classList.add('active'); card.setAttribute('data-sel', i);
    var img = $('.card-img img', card); img.classList.add('sw');
    setTimeout(function () { img.src = p.sw[i].img; img.onload = function () { img.classList.remove('sw'); }; setTimeout(function () { img.classList.remove('sw'); }, 400); }, 200);
    return;
  }

  // adicionar
  var add = t.closest('[data-add]');
  if (add) { addToCart(add.getAttribute('data-add'), $('.card-img img', add.closest('.card')), add); return; }

  // ações no carrinho
  var act = t.closest('[data-act]');
  if (act) {
    var row = act.closest('.ci'), key = row.getAttribute('data-key');
    var it = cart.filter(function (x) { return x.key === key; })[0], a = act.getAttribute('data-act');
    if (a === 'inc') it.qty++;
    if (a === 'dec') it.qty--;
    if (a === 'rm' || it.qty < 1) {
      row.classList.add('out');
      setTimeout(function () { cart = cart.filter(function (x) { return x.key !== key; }); save(); renderCart(); }, 330);
      return;
    }
    save(); renderCart();
  }
});

fab.addEventListener('click', function () { renderCart(); openDrawer(); });
$('#closeDrawer').addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);
$('#clearBtn').addEventListener('click', function () { cart = []; save(); renderCart(); toast('Carrinho esvaziado'); });
$('#checkoutBtn').addEventListener('click', function () { if (cart.length) openModal(); });
$('#closeModal').addEventListener('click', closeModal);
$('#modal').addEventListener('click', function (e) { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeModal(); closeDrawer(); } });

$('#checkoutForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var name = $('#buyerName').value.trim();
  if (!name) return;
  var lines = cart.map(function (i) {
    return '• ' + i.qty + 'x ' + i.name + (i.multi ? ' — Opção ' + (i.opt + 1) : '') + ' (ref: ' + i.ref + ') — ' + money(i.price * i.qty);
  });
  var msg = 'Olá! Meu nome é *' + name + '* e gostaria de fazer o seguinte pedido:\n\n' + lines.join('\n') +
    '\n\n*Total: ' + money(total()) + '*\n\nPode me confirmar a disponibilidade e os tamanhos? 💕';
  sendWpp(msg);
  cart = []; save(); renderCart(); closeModal(); closeDrawer(); $('#buyerName').value = '';
  toast('Pedido enviado! Continue a conversa no WhatsApp 💕');
});

$('#contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  sendWpp('Olá! Meu nome é *' + $('#cName').value.trim() + '*.\n\n' + $('#cMsg').value.trim());
  e.target.reset();
});

/* ===== Navbar, menu, scroll ===== */
var navbar = $('#navbar'), toTop = $('#backToTop'), prog = $('#progress');
window.addEventListener('scroll', function () {
  var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
  navbar.classList.toggle('scrolled', y > 80);
  toTop.classList.toggle('visible', y > 500);
  prog.style.width = (y / h * 100) + '%';
}, { passive: true });
toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

var ham = $('#hamburger'), mm = $('#mobileMenu');
function toggleMenu(open) {
  ham.classList.toggle('active', open); mm.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
ham.addEventListener('click', function () { toggleMenu(!mm.classList.contains('open')); });

$$('a[href^="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    e.preventDefault(); toggleMenu(false);
    var t = $(a.getAttribute('href'));
    if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
  });
});

// link ativo no menu
var navIO = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (e.isIntersecting) $$('.nav-links a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('section[id]').forEach(function (s) { navIO.observe(s); });

/* ===== Marquee ===== */
(function () {
  var w = ['Vestidos', 'Bolsas', 'Blusas', 'Elegância', 'Sofisticação', 'Estilo', 'Moda Feminina', 'LBuriti'];
  var h = w.map(function (x) { return '<div class="marquee-item"><span>' + x + '</span><i></i></div>'; }).join('');
  $('#marqueeTrack').innerHTML = h + h;
  var h2 = w.slice().reverse().map(function (x) { return '<div class="marquee-item"><span>' + x + '</span><i></i></div>'; }).join('');
  $('#marqueeTrack2').innerHTML = h2 + h2;
})();

/* ===== Preloader + start ===== */
window.addEventListener('load', function () {
  setTimeout(function () { $('#preloader').classList.add('hidden'); }, 1500);
});
buildCards(); observe(); renderCart();

/* =====================================================
   V2 — EFEITOS E ANIMAÇÕES
===================================================== */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer:fine)').matches;
  var hero = $('.hero');

  /* Preloader: letras + contador */
  var plh = $('.preloader h1');
  plh.innerHTML = plh.textContent.split('').map(function (c, i) { return '<span style="animation-delay:' + (i * 90) + 'ms">' + c + '</span>'; }).join('');
  var num = $('#plNum'), t0 = performance.now();
  (function tick(t) { var p = Math.min(1, (t - t0) / 1500); num.textContent = Math.round(p * 100); if (p < 1) requestAnimationFrame(tick); })(t0);
  window.addEventListener('load', function () { setTimeout(function () { document.body.classList.add('ready'); }, 1500); });

  /* Títulos letra por letra */
  $$('.section-title').forEach(function (h) {
    var i = 0; h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = h.textContent.trim().split(/\s+/).map(function (w) {
      return '<span class="w" aria-hidden="true">' + w.split('').map(function (c) { return '<span class="c" style="--i:' + (i++) + '">' + c + '</span>'; }).join('') + '</span>';
    }).join(' ');
  });

  /* Loop: texto fantasma + velocidade do marquee */
  var heads = $$('.section-header'), tracks = [$('#marqueeTrack'), $('#marqueeTrack2')], anims = [], vel = 0, lastY = window.scrollY;
  (function loop() {
    var y = window.scrollY; vel += (Math.abs(y - lastY) - vel) * 0.1; lastY = y;
    if (!anims[0]) anims = tracks.map(function (t) { return t.getAnimations()[0]; });
    anims.forEach(function (a) { if (a) a.playbackRate = 1 + Math.min(vel, 60) * 0.15; });
    heads.forEach(function (h) {
      var r = h.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) h.style.setProperty('--gx', ((r.top - window.innerHeight / 2) * 0.3) + 'px');
    });
    requestAnimationFrame(loop);
  })();

  /* Hero: parallax com o mouse */
  if (fine && !reduce) {
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
  }

  /* Pétalas caindo */
  var cv = $('#petals'), ctx = cv.getContext('2d'), W, H, ps = [], drawing = false;
  function size() { W = cv.width = hero.offsetWidth; H = cv.height = hero.offsetHeight; }
  size(); window.addEventListener('resize', size);
  var cols = ['#f5b5b5', '#e89aa0', '#c9a84c', '#ffd9d9', '#ffffff'];
  for (var k = 0; k < (window.innerWidth < 768 ? 16 : 34); k++) {
    ps.push({ x: Math.random() * W, y: Math.random() * H, r: 4 + Math.random() * 9, s: 0.3 + Math.random() * 0.9, a: Math.random() * 6.28, v: 0.01 + Math.random() * 0.02, c: cols[k % cols.length], o: 0.4 + Math.random() * 0.5 });
  }
  var run = false;
  function draw() {
    if (!run) { drawing = false; return; }
    ctx.clearRect(0, 0, W, H);
    ps.forEach(function (p) {
      p.y += p.s; p.a += p.v; p.x += Math.sin(p.a) * 0.6;
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = p.o; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.5, 0, 0, 6.28); ctx.fill(); ctx.restore();
    });
    requestAnimationFrame(draw);
  }
  if (!reduce) {
    new IntersectionObserver(function (es) { run = es[0].isIntersecting; if (run && !drawing) { drawing = true; draw(); } }).observe(hero);
  }

  /* Cursor dourado */
  var cur = $('#cursor');
  if (fine) {
    var cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY; cur.classList.add('on');
      cur.classList.toggle('big', !!(e.target.closest && e.target.closest('a,button,.card,.swatch,input,textarea')));
    });
    (function f() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; requestAnimationFrame(f); })();

    /* Cards 3D com brilho */
    document.addEventListener('mousemove', function (e) {
      var c = e.target.closest && e.target.closest('.card.settled'); if (!c) return;
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--ry', ((x - 0.5) * 12) + 'deg'); c.style.setProperty('--rx', ((0.5 - y) * 10) + 'deg');
      c.style.setProperty('--mx', (x * 100) + '%'); c.style.setProperty('--my', (y * 100) + '%');
    });
    document.addEventListener('mouseout', function (e) {
      var c = e.target.closest && e.target.closest('.card');
      if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }
    });

    /* Botões magnéticos */
    $$('.btn, .cart-fab, .chip').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.25) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.35) + 'px';
      });
      b.addEventListener('mouseleave', function () { b.style.translate = ''; });
    });
  }

  /* Corações ao adicionar */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]'); if (!b || reduce) return;
    var r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    for (var i = 0; i < 8; i++) {
      var h = document.createElement('span'); h.textContent = '♥';
      h.style.cssText = 'position:fixed;z-index:3200;pointer-events:none;color:' + (i % 2 ? '#c9a84c' : '#c25050') + ';font-size:' + (12 + Math.random() * 10) + 'px;left:' + x + 'px;top:' + y + 'px';
      document.body.appendChild(h);
      var a = Math.PI * 2 * i / 8, d = 50 + Math.random() * 50;
      h.animate([{ transform: 'translate(0,0) scale(.4)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d - 30) + 'px) scale(1.2)', opacity: 0 }], { duration: 900, easing: 'ease-out' })
        .onfinish = (function (el) { return function () { el.remove(); }; })(h);
    }
  });

  /* Confete ao enviar o pedido */
  function confetti() {
    if (reduce || !$('#buyerName').value.trim()) return;
    var c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;z-index:4000;pointer-events:none';
    c.width = window.innerWidth; c.height = window.innerHeight; document.body.appendChild(c);
    var x = c.getContext('2d'), cl = ['#c9a84c', '#c25050', '#f5b5b5', '#550505', '#fff0f0'], p = [], n = 0;
    for (var i = 0; i < 140; i++) p.push({ x: c.width / 2, y: c.height * 0.6, vx: (Math.random() - 0.5) * 18, vy: -Math.random() * 18 - 4, w: 6 + Math.random() * 6, h: 4 + Math.random() * 5, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4, c: cl[i % cl.length] });
    (function f() {
      x.clearRect(0, 0, c.width, c.height);
      p.forEach(function (q) {
        q.vy += 0.45; q.x += q.vx; q.y += q.vy; q.vx *= 0.99; q.a += q.va;
        x.save(); x.translate(q.x, q.y); x.rotate(q.a); x.fillStyle = q.c; x.fillRect(-q.w / 2, -q.h / 2, q.w, q.h); x.restore();
      });
      if (++n < 150) requestAnimationFrame(f); else c.remove();
    })();
  }
  $('#checkoutForm').addEventListener('submit', confetti, true);
})();
