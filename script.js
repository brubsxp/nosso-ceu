{

const INICIO_NAMORO = new Date(2026, 8, 4, 0, 0, 0);

const RECADOS = [
  "Eu amo o jeito que você ri das minhas bobeiras.",
  "Você é a parte mais bonita do meu dia.",
  "Com você eu posso ser exatamente quem eu sou.",
  "Nem a distância consegue diminuir o que eu sinto por você.",
  "Você deixa tudo mais leve, até os dias difíceis.",
  "Eu escolheria você em todos os céus possíveis.",
  "Três meses e eu ainda fico boba quando sua mensagem chega.",
  "Obrigada por cuidar de mim do seu jeitinho.",
  "Esse é só o começo da nossa história."
];

const FRASE_NOITE = 'é noite… e a lua que eu vejo daqui é a mesma que você vê daí ★';
const FRASE_DIA = 'é dia… e o mesmo sol aquece nós duas ☀';

const NOMES_ABAS = ['início', 'nós duas', 'sol & lua', 'pedido', 'estrela', 'constelação', 'surpresa'];

const MENOS_ANIMACAO = matchMedia('(prefers-reduced-motion: reduce)').matches;

const pegar = (id) => document.getElementById(id);

function soltarCoracoes(x, y, quantidade = 7) {
  for (let i = 0; i < quantidade; i++) {
    const coracao = document.createElement('span');
    coracao.className = 'heart';
    coracao.textContent = '♥';
    coracao.style.left = x + (Math.random() * 70 - 35) + 'px';
    coracao.style.top = y + 'px';
    coracao.style.fontSize = 12 + Math.random() * 14 + 'px';
    coracao.style.animationDelay = i * 0.07 + 's';
    document.body.appendChild(coracao);
    setTimeout(() => coracao.remove(), 2900);
  }
}

function atualizarFrase(ehDia) {
  pegar('phrase').textContent = ehDia ? FRASE_DIA : FRASE_NOITE;
}

const canvas = pegar('stars');
const pincel = canvas.getContext('2d');
let largura, altura;
let estrelas = [];
let cadentes = [];
let tempo = 0;

function ajustarCeu() {
  const nitidez = devicePixelRatio || 1;
  largura = innerWidth;
  altura = innerHeight;
  canvas.width = largura * nitidez;
  canvas.height = altura * nitidez;
  pincel.setTransform(nitidez, 0, 0, nitidez, 0, 0);

  const quantidade = Math.round((largura * altura) / 2400);
  estrelas = Array.from({ length: quantidade }, () => ({
    x: Math.random() * largura,
    y: Math.random() * altura,
    raio: Math.random() * 1.3 + 0.3,
    fase: Math.random() * 6
  }));
}

function lancarCadentes(quantidade = 1) {
  for (let i = 0; i < quantidade; i++) {
    setTimeout(() => {
      cadentes.push({
        x: Math.random() * largura * 0.6,
        y: Math.random() * altura * 0.35,
        vx: 7, vy: 3,
        vida: 60
      });
    }, i * 170);
  }
}

function desenharCeu() {
  tempo += 0.016;
  pincel.clearRect(0, 0, largura, altura);
  const ehDia = document.body.classList.contains('day');

  for (const e of estrelas) {
    pincel.globalAlpha = ehDia ? 0.15 : 0.45 + 0.5 * Math.sin(tempo * 1.5 + e.fase);
    pincel.fillStyle = '#fff';
    pincel.beginPath();
    pincel.arc(e.x, e.y, e.raio, 0, Math.PI * 2);
    pincel.fill();
  }
  pincel.globalAlpha = 1;

  cadentes = cadentes.filter((c) => c.vida-- > 0);
  for (const c of cadentes) {
    c.x += c.vx;
    c.y += c.vy;
    const rastroX = c.x - c.vx * 14;
    const rastroY = c.y - c.vy * 14;
    const brilho = pincel.createLinearGradient(c.x, c.y, rastroX, rastroY);
    brilho.addColorStop(0, 'rgba(255,240,200,1)');
    brilho.addColorStop(1, 'rgba(255,240,200,0)');
    pincel.strokeStyle = brilho;
    pincel.lineWidth = 2.4;
    pincel.beginPath();
    pincel.moveTo(c.x, c.y);
    pincel.lineTo(rastroX, rastroY);
    pincel.stroke();
  }

  if (!MENOS_ANIMACAO && Math.random() < 0.004) lancarCadentes();

  requestAnimationFrame(desenharCeu);
}

ajustarCeu();
addEventListener('resize', ajustarCeu);
desenharCeu();

pegar('astro').onclick = (evento) => {
  const ehDia = document.body.classList.toggle('day');
  atualizarFrase(ehDia);
  soltarCoracoes(evento.clientX, evento.clientY);
};

function atualizarContador() {
  let segundos = Math.max(0, Math.floor((Date.now() - INICIO_NAMORO) / 1000));
  const doisDigitos = (n) => String(n).padStart(2, '0');

  pegar('td').textContent = Math.floor(segundos / 86400);
  segundos %= 86400;
  pegar('th').textContent = doisDigitos(Math.floor(segundos / 3600));
  segundos %= 3600;
  pegar('tm').textContent = doisDigitos(Math.floor(segundos / 60));
  pegar('ts').textContent = doisDigitos(segundos % 60);
}

function atualizarCuriosidades() {
  const agora = new Date();
  const ms = agora - INICIO_NAMORO;
  const dias = Math.floor(ms / 864e5);

  const curiosidades = [
    [dias, 'manhãs pra te dar bom dia'],
    [Math.floor(dias / 29.53), 'luas cheias no nosso céu'],
    [Math.floor((ms / 1000) * 1.25).toLocaleString('pt-BR'), 'batidas do meu coração por você'],
    [dias, 'boas noites, mesmo de longe'],
    [dias, 'pôres do sol pensando em você'],
    ['∞', 'vezes que eu sorri por sua causa']
  ];

  const caixa = pegar('facts');
  caixa.innerHTML = '';
  for (const [numero, texto] of curiosidades) {
    const cartao = document.createElement('div');
    const destaque = document.createElement('b');
    destaque.textContent = numero;
    cartao.append(destaque, texto);
    caixa.appendChild(cartao);
  }

  const mesDoProximo = agora.getMonth() + (agora.getDate() >= 4 ? 1 : 0);
  const proximo = new Date(agora.getFullYear(), mesDoProximo, 4);
  const anterior = new Date(agora.getFullYear(), mesDoProximo - 1, 4);

  const progresso = Math.min(100, ((agora - anterior) / (proximo - anterior)) * 100);
  const diasFaltando = Math.ceil((proximo - agora) / 864e5);
  const meses = (proximo.getFullYear() - 2026) * 12 + proximo.getMonth() - 8;

  pegar('nd').textContent = meses + ' meses • ' + proximo.toLocaleDateString('pt-BR');
  pegar('nb').style.width = progresso + '%';
  pegar('nh').style.left = progresso + '%';
  pegar('nt').textContent = diasFaltando <= 1
    ? 'é amanhã! ♥'
    : 'faltam ' + diasFaltando + ' dias pro nosso próximo mês ♥';
}

atualizarContador();
atualizarCuriosidades();
setInterval(atualizarContador, 1000);
setInterval(atualizarCuriosidades, 1000);

const TEXTOS_SOL_LUA = {
  sun: [
    'É o que você faz com os meus dias: aquece, ilumina e deixa tudo mais leve.',
    'Mesmo de longe, é você que ilumina os meus dias. ☀'
  ],
  moon: [
    'É o que você é nas minhas noites: calma, abrigo e a minha luz favorita.',
    'Em todas as fases, inteira ou pela metade, eu continuo escolhendo você. ☾'
  ]
};

function soltarRaios(cartao) {
  for (let i = 0; i < 12; i++) {
    const raio = document.createElement('i');
    raio.className = 'ray';
    raio.style.rotate = i * 30 + 'deg';
    cartao.appendChild(raio);
    setTimeout(() => raio.remove(), 1000);
  }
}

function soltarEstrelinhas(cartao) {
  for (let i = 0; i < 14; i++) {
    const ponto = document.createElement('i');
    ponto.className = 'dot';
    ponto.textContent = '★';
    ponto.style.left = Math.random() * 90 + 5 + '%';
    ponto.style.top = Math.random() * 80 + 5 + '%';
    ponto.style.animationDelay = i * 0.07 + 's';
    cartao.appendChild(ponto);
    setTimeout(() => ponto.remove(), 2600);
  }
}

document.querySelectorAll('.sl').forEach((cartao) => {
  cartao.onclick = (evento) => {
    const astro = cartao.dataset.k;
    const acendendo = !cartao.classList.contains('lit');
    const paragrafo = cartao.querySelector('p');

    cartao.classList.toggle('lit', acendendo);
    paragrafo.style.opacity = 0;
    setTimeout(() => {
      paragrafo.textContent = TEXTOS_SOL_LUA[astro][acendendo ? 1 : 0];
      paragrafo.style.opacity = 1;
    }, 350);

    if (!acendendo) return;

    const ehSol = astro === 'sun';
    document.body.classList.toggle('day', ehSol);
    atualizarFrase(ehSol);
    pegar(ehSol ? 'slM' : 'slS').classList.remove('lit');

    if (ehSol) {
      soltarRaios(cartao);
    } else {
      soltarEstrelinhas(cartao);
      lancarCadentes(3);
    }
    soltarCoracoes(evento.clientX, evento.clientY, 6);
  };
});

pegar('wf').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const campo = pegar('wi');
  const pedido = campo.value.trim();
  if (!pedido) return;

  const posicao = campo.getBoundingClientRect();
  const voando = document.createElement('div');
  voando.className = 'fly';
  voando.textContent = '★ ' + pedido;
  voando.style.left = posicao.left + 10 + 'px';
  voando.style.top = posicao.top + 8 + 'px';
  document.body.appendChild(voando);
  campo.value = '';
  pegar('wmsg').textContent = '';

  requestAnimationFrame(() => requestAnimationFrame(() => {
    voando.style.left = largura * 0.4 + 'px';
    voando.style.top = '-40px';
    voando.style.opacity = '0';
    voando.style.transform = 'scale(.4)';
  }));

  setTimeout(() => {
    voando.remove();
    lancarCadentes(6);
    estrelas.push({ x: largura * 0.5, y: 40, raio: 2.6, fase: 0 });
    pegar('wmsg').textContent = 'Seu pedido virou estrela. Que ele se realize, comigo do seu lado ★';
  }, 2400);
});

const recadosEmbaralhados = [...RECADOS].sort(() => Math.random() - 0.5);
let proximoRecado = 0;

pegar('catch').onclick = (evento) => {
  const botao = evento.currentTarget.getBoundingClientRect();

  const estrela = document.createElement('div');
  estrela.className = 'fall';
  estrela.textContent = '★';
  estrela.style.left = Math.random() * (largura - 60) + 20 + 'px';
  estrela.style.top = '-50px';
  document.body.appendChild(estrela);

  requestAnimationFrame(() => requestAnimationFrame(() => {
    estrela.style.left = botao.left + botao.width / 2 - 14 + 'px';
    estrela.style.top = botao.top - 20 + 'px';
    estrela.style.transform = 'rotate(360deg)';
  }));

  const texto = pegar('caught');
  texto.style.opacity = 0;

  setTimeout(() => {
    estrela.remove();
    soltarCoracoes(botao.left + botao.width / 2, botao.top);
    texto.textContent = recadosEmbaralhados[proximoRecado++ % recadosEmbaralhados.length];
    texto.style.opacity = 1;
  }, 1100);
};

{
  const caixa = pegar('cg');
  const linhas = pegar('cl');
  const mensagem = pegar('cmsg');
  const formNome = pegar('nf');
  const botaoDeNovo = pegar('creset');
  const TOTAL = 10;
  let proxima = 0;
  let pontos = [];

  function desenharLinhas() {
    const ligadas = pontos.slice(0, proxima);
    if (proxima === TOTAL) ligadas.push(pontos[0]);
    linhas.innerHTML =
      '<polyline points="' + ligadas.map((p) => p.join(',')).join(' ') +
      '" fill="none" stroke="#ffd98a" stroke-opacity=".75" stroke-width="1.6" vector-effect="non-scaling-stroke"/>';
  }

  function posicaoNoCoracao(i) {
    const angulo = (i / TOTAL) * Math.PI * 2;
    const hx = 16 * Math.sin(angulo) ** 3;
    const hy = -(13 * Math.cos(angulo) - 5 * Math.cos(2 * angulo) - 2 * Math.cos(3 * angulo) - Math.cos(4 * angulo));
    return [50 + hx * 2.6, 46 + hy * 2.6];
  }

  function tocarEstrela(botao, i) {
    if (botao.classList.contains('ok')) return;

    if (i !== proxima) {
      botao.classList.remove('nope');
      void botao.offsetWidth;
      botao.classList.add('nope');
      mensagem.textContent = 'Ops, essa não! Procura a estrela ' + (proxima + 1) + ' ★';
      return;
    }

    botao.classList.add('ok');
    proxima++;
    mensagem.textContent = '';
    desenharLinhas();

    if (proxima === TOTAL) {
      caixa.classList.add('done');
      const r = caixa.getBoundingClientRect();
      soltarCoracoes(r.left + r.width / 2, r.top + r.height / 2, 12);
      lancarCadentes(4);
      mensagem.textContent = 'É um coração! Agora dê o nosso nome para essa constelação ★';
      formNome.hidden = false;
    }
  }

  function montarJogo() {
    caixa.querySelectorAll('.cs, #gal').forEach((el) => el.remove());
    linhas.innerHTML = '';
    linhas.style.opacity = '';
    caixa.classList.remove('done', 'named');
    proxima = 0;
    pontos = [];
    mensagem.textContent = '';
    formNome.hidden = true;
    botaoDeNovo.hidden = true;

    for (let i = 0; i < TOTAL; i++) {
      const [x, y] = posicaoNoCoracao(i);
      pontos.push([x, y]);

      const botao = document.createElement('button');
      botao.className = 'cs';
      botao.style.left = x + '%';
      botao.style.top = y + '%';
      botao.setAttribute('aria-label', 'estrela ' + (i + 1));

      const numero = document.createElement('span');
      numero.textContent = i + 1;
      botao.append(numero);

      botao.onclick = () => tocarEstrela(botao, i);
      caixa.appendChild(botao);
    }
  }

  function criarGalaxia() {
    const galaxia = document.createElement('div');
    galaxia.id = 'gal';
    for (let k = 0; k < 320; k++) {
      const braco = k % 3;
      const distancia = (k / 320) ** 0.8;
      const angulo = distancia * Math.PI * 4.5 + (braco * Math.PI * 2) / 3;
      const raio = 3 + distancia * 46;

      const ponto = document.createElement('i');
      ponto.style.left = 50 + Math.cos(angulo) * raio + (Math.random() - 0.5) * 6 + '%';
      ponto.style.top = 50 + Math.sin(angulo) * raio + (Math.random() - 0.5) * 6 + '%';
      ponto.style.opacity = 0.4 + Math.random() * 0.6;
      ponto.style.animationDelay = Math.random() * 2 + 's';
      galaxia.appendChild(ponto);
    }
    return galaxia;
  }

  formNome.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const nome = pegar('ni').value.trim();
    if (!nome) return;

    formNome.hidden = true;
    pegar('ni').value = '';
    mensagem.textContent = '';
    caixa.classList.add('named');

    const galaxia = criarGalaxia();
    caixa.appendChild(galaxia);

    setTimeout(() => {
      linhas.style.opacity = 0;
      caixa.querySelectorAll('.cs').forEach((estrela, k) => {
        estrela.style.transitionDelay = k * 0.09 + 's';
        estrela.classList.add('merge');
      });
      galaxia.classList.add('on');
    }, 1300);

    const r = caixa.getBoundingClientRect();
    setTimeout(() => {
      soltarCoracoes(r.left + r.width / 2, r.top + r.height * 0.45, 14);
      lancarCadentes(8);
    }, 2600);

    setTimeout(() => {
      mensagem.textContent = 'Agora a nossa constelação brilha no céu, pra sempre ★';
      botaoDeNovo.hidden = false;
    }, 4200);

    estrelas.push({ x: largura * 0.5, y: 50, raio: 2.8, fase: 0 });
  });

  botaoDeNovo.onclick = montarJogo;
  montarJogo();
}

const caixaEclipse = pegar('ecl');

for (let i = 0; i < 40; i++) {
  const ponto = document.createElement('i');
  ponto.className = 'estar';
  ponto.style.left = Math.random() * 100 + '%';
  ponto.style.top = Math.random() * 100 + '%';
  caixaEclipse.appendChild(ponto);
}

pegar('openenv').onclick = (evento) => {
  caixaEclipse.classList.add('on');

  let km = 400;
  const contagem = setInterval(() => {
    km = Math.max(0, km - 7);
    pegar('ekm').textContent = '≈ ' + km + ' km';
    if (km === 0) clearInterval(contagem);
  }, 40);

  pegar('openenv').style.display = 'none';

  setTimeout(() => {
    pegar('letter').classList.add('on');
    soltarCoracoes(evento.clientX, evento.clientY, 12);
    lancarCadentes(5);
  }, MENOS_ANIMACAO ? 0 : 3000);
};

const secoes = [...document.querySelectorAll('.panes > section')];
const menu = pegar('tabs');
const bolinhas = pegar('pg');
let abaAtual = 0;

function irPara(indice) {
  abaAtual = (indice + secoes.length) % secoes.length;

  secoes.forEach((secao, k) => secao.classList.toggle('cur', k === abaAtual));

  [...menu.children].forEach((botao, k) => {
    botao.classList.toggle('on', k === abaAtual);
    if (k === abaAtual) {
      menu.scrollTo({ left: botao.offsetLeft - menu.clientWidth / 2 + botao.offsetWidth / 2, behavior: 'smooth' });
    }
  });

  [...bolinhas.children].forEach((bolinha, k) => bolinha.classList.toggle('on', k === abaAtual));
}

NOMES_ABAS.forEach((nome, i) => {
  const botao = document.createElement('button');
  botao.textContent = nome;
  botao.onclick = () => irPara(i);
  menu.appendChild(botao);
  bolinhas.appendChild(document.createElement('i'));
});

pegar('hm').onclick = () => irPara(0);
pegar('pv').onclick = () => irPara(abaAtual - 1);
pegar('nx').onclick = () => irPara(abaAtual + 1);

addEventListener('keydown', (evento) => {
  if (evento.target.tagName === 'INPUT') return;
  if (evento.key === 'ArrowRight') irPara(abaAtual + 1);
  if (evento.key === 'ArrowLeft') irPara(abaAtual - 1);
});

irPara(0);

}
