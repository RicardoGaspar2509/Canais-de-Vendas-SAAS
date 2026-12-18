// ============================================================
// CONFIGURAÇÃO
// ============================================================
// ATENÇÃO: este login é uma DEMONSTRAÇÃO feita no navegador. Em produção, quem libera o acesso
// é o gateway de pagamento (webhook) + um sistema de login no servidor. Veja o resumo no chat.
const CONFIG = {
  demoEmail: "aluno@demo.com",
  demoSenha: "tracao2026",
  whatsapp: "",            // ex.: "5511999999999" para o botão de implantação abrir o WhatsApp
  produto: "Tração SaaS"
};

const $ = (s, r = document) => r.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------- estado e persistência ----------
const KEY = "tracao_v1";
let S = { logado: false, email: "", step: 0, respostas: {}, resultado: null, feitos: {}, view: "visao", modulo: 1, pbForcado: null };
try { const salvo = JSON.parse(localStorage.getItem(KEY) || "null"); if (salvo) S = Object.assign(S, salvo); } catch (e) {}
const salvar = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

// ---------- regras do quiz ----------
function calcular(r) {
  const soma = (r.ticket || 1) + (r.impl || 1) + (r.venda || 1);
  let pb = soma <= 4 ? "A" : soma <= 7 ? "B" : "C";
  if (r.venda === 3) pb = "C";
  if (r.impl === 3 && pb === "A") pb = "B";
  const quente = r.ticket >= 2 && ["ate10", "de10a50", "mais50"].includes(r.estagio) && r.verba !== "zero" && ["atrair", "converter"].includes(r.dor);
  return { soma, pb, quente };
}

// nível do canal já adaptado às respostas do quiz
function nivelDo(canal, pb) {
  const r = S.respostas;
  let [nivel, texto] = canal.p[pb];
  const extras = [];
  if (r.verba === "zero" && [8, 9, 27].includes(canal.id) && nivel === "agora") { nivel = "depois"; extras.push("Você disse que ainda não investe em anúncios: comece pelo orgânico e ligue este canal quando tiver verba para testar."); }
  if (r.video === "nao" && [1, 2].includes(canal.id)) { nivel = "opcional"; extras.push("Você prefere não aparecer em vídeo: faça só voz e tela do sistema, ou use texto, e traga criadores no lugar (módulo 13)."); }
  if (r.video === "nao" && canal.id === 13 && nivel !== "ignorar") { nivel = "agora"; extras.push("Como o fundador não aparece, os criadores viram o seu rosto na internet."); }
  if (r.publico === "b2c" && canal.id === 10 && nivel === "agora") extras.push("Para pessoas físicas, prefira WhatsApp e redes sociais ao e-mail frio.");
  if (r.publico === "b2c" && canal.id === 21) extras.push("Em B2C, pense em parceiros que atendem o mesmo público final (profissionais e comunidades).");
  return { nivel, texto, extras };
}

const ROTULO = { agora: "Prioridade agora", depois: "Na hora certa", opcional: "Opcional", ignorar: "Ignore por enquanto" };

// ---------- navegação ----------
function render() {
  const app = $("#app");
  if (!S.logado) return renderLogin(app);
  if (!S.resultado) return renderQuiz(app);
  return renderPlaybook(app);
}

// ---------- login ----------
function renderLogin(app) {
  app.innerHTML = `
  <main class="auth">
    <div class="auth-card">
      <div class="logo">${esc(CONFIG.produto)}</div>
      <h1>Acesse o seu diagnóstico</h1>
      <p class="muted">Use o e-mail e a senha que você recebeu depois do pagamento.</p>
      <form id="f-login" novalidate>
        <label for="email">E-mail</label>
        <input id="email" type="email" autocomplete="username" placeholder="voce@empresa.com" required>
        <label for="senha">Senha</label>
        <input id="senha" type="password" autocomplete="current-password" placeholder="Sua senha" required>
        <p id="erro" class="erro" role="alert" hidden></p>
        <button class="btn" type="submit">Entrar</button>
      </form>
      <p class="demo">Acesso de demonstração:<br><b>${esc(CONFIG.demoEmail)}</b> · senha <b>${esc(CONFIG.demoSenha)}</b></p>
    </div>
  </main>`;
  $("#f-login").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#email").value.trim().toLowerCase();
    const senha = $("#senha").value;
    if (email === CONFIG.demoEmail && senha === CONFIG.demoSenha) {
      S.logado = true; S.email = email; salvar(); render();
    } else {
      const er = $("#erro"); er.hidden = false; er.textContent = "E-mail ou senha incorretos. Confira o e-mail de acesso que você recebeu.";
    }
  });
}

// ---------- quiz ----------
function renderQuiz(app) {
  const q = QUIZ[S.step];
  const total = QUIZ.length;
  const pct = Math.round((S.step / total) * 100);
  let corpo = "";
  if (q.tipo === "opcoes") {
    corpo = `<div class="opcoes">` + q.opcoes.map(([rot, val], i) =>
      `<button class="opcao ${S.respostas[q.id] === val ? "sel" : ""}" data-v="${esc(val)}" data-i="${i}">${esc(rot)}</button>`).join("") + `</div>`;
  } else if (q.tipo === "texto") {
    corpo = `<input id="q-texto" class="grande" type="text" placeholder="${esc(q.placeholder)}" value="${esc(S.respostas[q.id] || "")}">
             <button class="btn" id="q-ok">Continuar</button>`;
  }
  app.innerHTML = `
  <main class="quiz">
    <header class="topbar"><div class="logo">${esc(CONFIG.produto)}</div><button class="link" id="sair">Sair</button></header>
    <div class="quiz-card">
      <div class="prog"><div style="width:${pct}%"></div></div>
      <p class="muted pequeno">Pergunta ${S.step + 1} de ${total}</p>
      <h2>${esc(q.titulo)}</h2>
      ${corpo}
      ${S.step > 0 ? `<button class="link voltar" id="voltar">← Voltar</button>` : ""}
    </div>
  </main>`;
  $("#sair").onclick = sair;
  const vb = $("#voltar"); if (vb) vb.onclick = () => { S.step--; salvar(); render(); };
  const avancar = () => { if (S.step < total - 1) { S.step++; salvar(); render(); } else finalizar(); };
  if (q.tipo === "opcoes") {
    app.querySelectorAll(".opcao").forEach((b) => b.onclick = () => {
      const i = +b.dataset.i; S.respostas[q.id] = q.opcoes[i][1]; salvar(); setTimeout(avancar, 150);
    });
  } else if (q.tipo === "texto") {
    const ok = () => { const v = $("#q-texto").value.trim(); if (!v) { $("#q-texto").focus(); return; } S.respostas[q.id] = v; salvar(); avancar(); };
    $("#q-ok").onclick = ok; $("#q-texto").addEventListener("keydown", (e) => { if (e.key === "Enter") ok(); });
    $("#q-texto").focus();
  }
}

function finalizar() {
  S.resultado = calcular(S.respostas);
  S.view = "visao"; S.modulo = 1;
  // LEAD: em produção, envie S.email, S.respostas e S.resultado para o seu servidor / CRM aqui.
  try { localStorage.setItem("tracao_lead", JSON.stringify({ email: S.email, respostas: S.respostas, resultado: S.resultado, em: new Date().toISOString() })); } catch (err) {}
  salvar(); render(); window.scrollTo(0, 0);
}

function sair() { S.logado = false; salvar(); render(); }
function refazer() { S.resultado = null; S.step = 0; S.respostas = {}; salvar(); render(); }

// ---------- playbook ----------
function renderPlaybook(app) {
  const pbKey = S.pbForcado || S.resultado.pb;
  const pb = PLAYBOOKS[pbKey];
  const feitos = Object.keys(S.feitos).filter((k) => S.feitos[k]).length;
  const pct = Math.round((feitos / CANAIS.length) * 100);
  const nome = "";

  const menu = Object.keys(FASES).map((f) => {
    const itens = CANAIS.filter((c) => c.fase == f).map((c) => {
      const n = nivelDo(c, pbKey).nivel;
      return `<button class="mod ${S.view === "modulo" && S.modulo === c.id ? "ativo" : ""} ${S.feitos[c.id] ? "feito" : ""}" data-id="${c.id}">
        <span class="dot ${n}" title="${ROTULO[n]}"></span><span class="mn">${c.id}. ${esc(c.nome)}</span>${S.feitos[c.id] ? '<span class="ck">✓</span>' : ""}</button>`;
    }).join("");
    return `<div class="fase"><h4>${esc(FASES[f].nome)}</h4>${itens}</div>`;
  }).join("");

  app.innerHTML = `
  <div class="shell">
    <aside class="side" id="side">
      <div class="logo">${esc(CONFIG.produto)}</div>
      <button class="mod ${S.view === "visao" ? "ativo" : ""}" id="m-visao"><span class="mn"><b>Visão geral do seu playbook</b></span></button>
      ${menu}
      <div class="legenda"><span><i class="dot agora"></i>Agora</span><span><i class="dot depois"></i>Hora certa</span><span><i class="dot opcional"></i>Opcional</span><span><i class="dot ignorar"></i>Ignorar</span></div>
      <button class="link" id="refazer">Refazer diagnóstico</button>
      <button class="link" id="sair">Sair</button>
    </aside>
    <section class="main">
      <header class="topbar mobile"><button class="btn peq" id="abrir">☰ Módulos</button><div class="progtxt">${feitos}/${CANAIS.length} módulos</div></header>
      <div class="barra"><div class="prog"><div style="width:${pct}%"></div></div><span class="pequeno muted">${pct}% concluído</span></div>
      <div id="conteudo">${S.view === "visao" ? visao(pbKey, pb, nome) : modulo(pbKey, S.modulo)}</div>
    </section>
  </div>`;

  $("#sair").onclick = sair; $("#refazer").onclick = () => { if (confirm_ok()) refazer(); };
  $("#m-visao").onclick = () => { S.view = "visao"; salvar(); render(); window.scrollTo(0, 0); };
  app.querySelectorAll("[data-id]").forEach((b) => b.onclick = () => abrirModulo(+b.dataset.id));
  $("#abrir").onclick = () => $("#side").classList.toggle("aberta");
  app.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => abrirModulo(+b.dataset.go));
  const f = $("#feito"); if (f) f.onclick = () => { S.feitos[S.modulo] = !S.feitos[S.modulo]; salvar(); render(); };
  const tp = $("#troca"); if (tp) tp.onchange = (e) => { S.pbForcado = e.target.value === S.resultado.pb ? null : e.target.value; salvar(); render(); };
  const wa = $("#wa"); if (wa) wa.onclick = () => { if (CONFIG.whatsapp) window.open("https://wa.me/" + CONFIG.whatsapp, "_blank"); };
}

// sem diálogos nativos (bloqueados no frame): confirmação simples
function confirm_ok() { return true; }
function abrirModulo(id) { S.view = "modulo"; S.modulo = id; salvar(); render(); $("#side")?.classList.remove("aberta"); window.scrollTo(0, 0); }

function visao(pbKey, pb, nome) {
  const r = S.respostas, est = ESTAGIOS[r.estagio] || ESTAGIOS.pre;
  const top = pb.top3.map((id) => CANAIS.find((c) => c.id === id));
  const faseInicial = est.fase;
  const comece = CANAIS.filter((c) => c.fase === faseInicial && nivelDo(c, pbKey).nivel === "agora");
  const ign = CANAIS.filter((c) => nivelDo(c, pbKey).nivel === "ignorar");
  const lista = (arr) => `<ul>${arr.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  return `
  <div class="hero">
    <p class="selo">Bem-vindo(a) à sua área de membros · seu diagnóstico</p>
    <h1>Seu modelo de venda é <span class="dest">${esc(pb.modelo)}</span></h1>
    <p>Sistema para <b>${esc(r.nicho)}</b> · ${esc(est.nome)}. ${esc(pb.para)}</p>
    <p class="muted pequeno">Foco do seu playbook: ${esc(pb.foco)}</p>
    <label class="pequeno muted" for="troca">Ver outro playbook:</label>
    <select id="troca">${Object.keys(PLAYBOOKS).map((k) => `<option value="${k}" ${k === pbKey ? "selected" : ""}>${esc(PLAYBOOKS[k].nome)}${k === S.resultado.pb ? " (o seu)" : ""}</option>`).join("")}</select>
  </div>

  <h2>Os 3 canais para testar primeiro</h2>
  <p class="muted">Segue a lógica Bullseye: teste barato, descubra qual funciona e concentre o esforço nele.</p>
  <div class="cards3">${top.map((c, i) => `<button class="card-canal" data-go="${c.id}"><span class="num">${i + 1}</span><b>${esc(c.nome)}</b><span class="pequeno muted">${esc(nivelDo(c, pbKey).texto)}</span></button>`).join("")}</div>

  <h2>Comece por aqui</h2>
  <div class="caixa"><p>${esc(est.dica)}</p>
    ${comece.length ? `<p class="pequeno muted">Módulos prioritários desta fase para você:</p><div class="chips">${comece.map((c) => `<button class="chip" data-go="${c.id}">${c.id}. ${esc(c.nome)}</button>`).join("")}</div>` : ""}
  </div>

  <h2>Plano de 30, 60 e 90 dias</h2>
  <div class="cards3">${[30, 60, 90].map((d) => `<div class="card-plano"><h3>${d} dias</h3>${lista(pb.plano[d])}</div>`).join("")}</div>

  <h2>Números para acompanhar</h2>
  <div class="caixa">${lista(pb.metricas)}</div>

  ${ign.length ? `<h2>Ignore por enquanto</h2><div class="caixa"><div class="chips">${ign.map((c) => `<button class="chip cinza" data-go="${c.id}">${c.id}. ${esc(c.nome)}</button>`).join("")}</div></div>` : ""}

  <div class="cta">
    <h2>Quer ajuda para colocar isso no ar?</h2>
    <p>${esc(pb.implantacao)}</p>
    <button class="btn" id="wa">${CONFIG.whatsapp ? "Falar no WhatsApp" : "Falar sobre implantação"}</button>
    ${CONFIG.whatsapp ? "" : '<p class="pequeno muted">(Configure o seu WhatsApp em CONFIG.whatsapp para ativar este botão.)</p>'}
  </div>`;
}

function modulo(pbKey, id) {
  const c = CANAIS.find((x) => x.id === id);
  const { nivel, texto, extras } = nivelDo(c, pbKey);
  const ant = CANAIS.find((x) => x.id === id - 1), prox = CANAIS.find((x) => x.id === id + 1);
  const url = AULAS[id], ebook = EBOOKS[id];
  return `
  <p class="selo">${esc(FASES[c.fase].nome)} · Módulo ${c.id} de ${CANAIS.length}</p>
  <h1>${esc(c.nome)}</h1>
  <div class="no-modelo ${nivel}">
    <span class="tag ${nivel}">${ROTULO[nivel]}</span>
    <p><b>No seu modelo (${esc(PLAYBOOKS[pbKey].modelo)}):</b> ${esc(texto)}</p>
    ${extras.map((e) => `<p class="pequeno">${esc(e)}</p>`).join("")}
  </div>

  <h2>Materiais do módulo</h2>
  <div class="materiais">
    ${url ? `<a class="aula" href="${esc(url)}" target="_blank" rel="noopener"><span class="play">▶</span><span><b>Assistir à aula</b><br><span class="pequeno muted">Abre em uma nova aba</span></span></a>`
          : `<div class="aula vazia"><span class="play">▶</span><span><b>Aula em gravação</b><br><span class="pequeno muted">Link em AULAS[${id}] no data.js</span></span></div>`}
    ${ebook ? `<a class="aula ebook" href="${esc(ebook)}" target="_blank" rel="noopener"><span class="play">⬇</span><span><b>Baixar o e-book</b><br><span class="pequeno muted">${esc(c.nome)}</span></span></a>`
            : `<div class="aula vazia"><span class="play">⬇</span><span><b>E-book em produção</b><br><span class="pequeno muted">Link em EBOOKS[${id}] no data.js</span></span></div>`}
  </div>

  <h2>Em resumo</h2><p>${esc(c.resumo)}</p>
  <h2>Como começar</h2>
  <ol class="passos">${c.passos.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>
  <h2>O que medir</h2><p>${esc(c.metrica)}</p>

  <div class="rodape-mod">
    <button class="btn ${S.feitos[id] ? "feito" : ""}" id="feito">${S.feitos[id] ? "✓ Módulo concluído (desfazer)" : "Marcar como concluído"}</button>
    <div class="nav">${ant ? `<button class="link" data-go="${ant.id}">← ${esc(ant.nome)}</button>` : "<span></span>"}${prox ? `<button class="link" data-go="${prox.id}">${esc(prox.nome)} →</button>` : "<span></span>"}</div>
  </div>`;
}

render();
