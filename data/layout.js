// Layout Gadens (R43): moldura com a cor do perfil, cantos arredondados, menu lateral recolhível e subabas em orelha de pasta.
// Usado pelo dashboard (index.html) e pela TAP (tap.html). Não depende do React: atua na página já desenhada.
(function () {
  "use strict";
  var CORES = [["#4F7CF7", "Original"], ["#2FA37A", "Verde"], ["#E8833A", "Laranja"], ["#8B5CF6", "Roxo"], ["#E5484D", "Vermelho"]];
  var KREC = "gadens.menu.recolhido";

  // ── estilos ──
  var CSS = [
    ":root{--frame:#111214;--side-t:#8B8D93;--side-on:#FFFFFF;--side-hover:#D6D8DE;--side-card:#1C1E22;--side-seg:#111214;--side-seg-on:#2A2D33;--side-line:rgba(255,255,255,.06);--side-badge:rgba(255,255,255,.08);",
    "--ac:#4F7CF7;--ac-50:#E8EEFF;--ac-700:#2F56C9;--font-heading:'Poppins','Inter',system-ui,sans-serif;--font-body:'Poppins','Inter',system-ui,sans-serif;",
    "--k-azul:#EEF4FF;--k-roxo:#F4EFFF;--k-verm:#FFECEC;--k-verde:#E9F8EF;--k-lar:#FFF4E5;--kt-verm:#D92D20;--kt-lar:#B54708;--kt-verde:#067647;--kt-roxo:#6941C6}",
    ":root,:root[data-tema]{--blue-50:var(--ac-50);--blue-100:var(--ac-50);--blue-500:var(--ac);--blue-600:var(--ac);--blue-700:var(--ac-700);--color-accent:var(--ac)}",
    ":root:not([data-tema='escuro']){--color-bg:#FFFFFF;--card:#F6F7FB;--slate-50:#F4F5F9;--slate-100:#EEF0F5;--slate-200:#E3E6EE}",
    ":root[data-tema='escuro']{--color-bg:#17181B;--card:#202125;--slate-50:#25262B;--slate-100:#2A2B31;--slate-200:#35363D;--k-azul:#1E2638;--k-roxo:#272038;--k-verm:#3A1F22;--k-verde:#18301F;--k-lar:#3A2C17;--kt-verm:#FF8A8D;--kt-lar:#F5B76B;--kt-verde:#6FD39A;--kt-roxo:#B99BFF}",
    "html,body{background:var(--frame)!important;transition:background-color .3s}",
    ".r42-quadro{position:relative;background:var(--frame)!important;padding:16px 16px 16px 0;transition:background-color .3s,padding .25s}",
    ".r42-quadro>aside{width:268px!important;background:var(--frame)!important;border:0!important;color:var(--side-t);transition:width .25s cubic-bezier(.22,.8,.24,1),box-shadow .25s,background-color .3s;overflow:hidden;position:relative}",
    ".r42-quadro>aside *{border-color:var(--side-line)!important}",
    ".r42-quadro>main{background:var(--color-bg);border-radius:34px;box-shadow:0 10px 40px rgba(0,0,0,.18)}",
    // perfil (dashboard) e cabeçalho (TAP)
    ".r42-perfil{padding:30px 26px 8px;display:flex;flex-direction:column;gap:4px;min-width:268px}",
    ".r42-av{position:relative;width:64px;height:64px;border-radius:22px;background:linear-gradient(135deg,var(--ac),#9B6CE5);color:#fff;display:flex;align-items:center;justify-content:center;font-family:var(--font-heading);font-weight:700;font-size:22px;margin-bottom:12px;flex:none}",
    ".r42-av i{position:absolute;top:-7px;right:-7px;min-width:24px;height:24px;padding:0 6px;border-radius:99px;background:#E5484D;color:#fff;font-style:normal;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;border:3px solid var(--frame)}",
    ".r42-nome{color:var(--side-on);font-family:var(--font-heading);font-weight:700;font-size:21px;line-height:1.15;white-space:nowrap}",
    ".r42-sub{font-size:12px;color:var(--side-t);white-space:nowrap}",
    ".r42-tap>aside>div:first-child{padding:30px 26px 14px!important;border:0!important;min-width:268px}",
    ".r42-tap>aside>div:first-child img{width:52px!important;border-radius:16px;background:#fff;padding:6px}",
    ".r42-tap>aside>div:first-child div{color:var(--side-on)}.r42-tap>aside>div:first-child div div{color:var(--side-t)!important}",
    ".r42-tap>aside>div:first-child>div>div:first-child{font-family:var(--font-heading);font-size:17px!important;font-weight:700!important}",
    // menu
    ".r42-quadro nav{padding:22px 14px 10px 26px!important;gap:2px!important;min-width:268px}",
    ".r42-quadro nav button{position:relative;font-size:15px!important;font-weight:600!important;padding:9px 0!important;color:var(--side-t)!important;background:transparent!important;border-radius:0!important;box-shadow:none!important}",
    ".r42-quadro nav button[data-on='1'],.r42-tap nav button[style*='font-weight:800'],.r42-tap nav button[style*='font-weight: 800']{color:var(--side-on)!important}",
    ".r42-tap nav button[style*='font-weight:800']::after,.r42-tap nav button[style*='font-weight: 800']::after{content:'';position:absolute;left:-26px;top:22%;bottom:22%;width:5px;border-radius:0 6px 6px 0;background:var(--ac)}",
    ".r42-quadro nav button:hover{color:var(--side-hover)!important}",
    ".r42-quadro nav button>span:last-child:not(:first-child){background:var(--side-badge)!important;color:var(--side-t)!important}",
    ".r42-tap nav div[style*='text-transform']{color:var(--side-t)!important;opacity:.7;padding-left:0!important}",
    ".r42-quadro nav .pilula.v{background:transparent!important}",
    ".r42-quadro nav .pilula.v::before{left:-26px;top:22%;bottom:22%;width:5px;border-radius:0 6px 6px 0;background:var(--ac)}",
    // ícones (aparecem com o menu recolhido)
    ".r42-quadro nav button::before{content:attr(data-ini);display:none;flex:none;width:22px;height:22px;align-items:center;justify-content:center;font-size:12px;font-weight:700;background:currentColor;-webkit-mask:var(--ic) center/22px no-repeat;mask:var(--ic) center/22px no-repeat}",
    ".r42-quadro nav button[data-ini]::before{background:transparent;-webkit-mask:none;mask:none;border:2px solid currentColor;border-radius:8px;width:24px;height:24px}",
    // bloco de tema e cor
    ".r42-tema{margin:8px 16px 10px;background:var(--side-card);border-radius:20px;padding:12px;display:flex;flex-direction:column;gap:10px;min-width:236px}",
    ".r42-tema .seg{display:flex;background:var(--side-seg);border-radius:14px;padding:4px;gap:2px}",
    ".r42-tema .seg button{flex:1;border:0;background:transparent;color:var(--side-t);font-family:var(--font-body);font-size:12px;font-weight:600;padding:7px;border-radius:10px;cursor:pointer}",
    ".r42-tema .seg button[data-on='1']{background:var(--side-seg-on);color:var(--side-on)}",
    ".r42-tema .cores{display:flex;align-items:center;gap:7px}",
    ".r42-tema .cores span{font-size:11px;color:var(--side-t);margin-right:auto}",
    ".r42-tema .cores button{width:20px;height:20px;border-radius:99px;border:0;padding:0;cursor:pointer}",
    ".r42-tema .cores button[data-on='1']{box-shadow:0 0 0 2px var(--side-card),0 0 0 4px var(--side-on)}",
    ".r42-tap>aside>div[style*='border-top']{margin:8px 16px 0;border:0!important;padding:0 0 4px!important;min-width:236px}",
    ".r42-tap>aside>div[style*='border-top']>span{display:none}",
    ".r42-tap>aside>div[style*='border-top']>div{background:var(--side-seg)!important;border-radius:14px!important}",
    ".r42-tap>aside>div[style*='border-top']>div button{background:transparent!important;color:var(--side-t)!important;box-shadow:none!important;border-radius:10px!important}",
    ".r42-tap>aside>div[style*='border-top']>div button[style*='var(--card)']{background:var(--side-seg-on)!important;color:var(--side-on)!important}",
    ".r42-tap>aside>div:last-child{color:var(--side-t)!important;opacity:.7;padding:8px 26px 14px!important}",
    ".r42-rodape{padding:6px 26px 14px;display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:var(--side-t);opacity:.8;min-width:268px;white-space:nowrap}",
    ".r42-rodape button{border:0;background:transparent;color:var(--side-t);font-family:var(--font-body);font-size:11.5px;font-weight:600;cursor:pointer;padding:0}",
    // botão de recolher
    ".r42-recolher{position:absolute;top:22px;right:16px;z-index:3;width:30px;height:30px;border-radius:10px;border:0;cursor:pointer;background:var(--side-card);color:var(--side-t);font-size:15px;font-weight:700;display:flex;align-items:center;justify-content:center;transition:transform .25s}",
    ".r42-recolher:hover{color:var(--side-on)}",
    // modo recolhido: barra estreita; ao passar o mouse, cresce por cima do conteúdo
    ".r42-quadro.recolhido{padding-left:92px}",
    ".r42-quadro.recolhido>aside{position:absolute;left:0;top:0;bottom:0;z-index:60;width:84px!important}",
    ".r42-quadro.recolhido>aside:hover{width:268px!important;box-shadow:12px 0 40px rgba(0,0,0,.22);border-radius:0 28px 28px 0}",
    ".r42-quadro.recolhido>aside:not(:hover) .r42-recolher{right:27px;transform:rotate(180deg)}",
    ".r42-quadro.recolhido>aside:not(:hover) .r42-perfil{padding:70px 10px 8px;align-items:center;min-width:0}",
    ".r42-quadro.recolhido>aside:not(:hover) .r42-av{width:48px;height:48px;border-radius:16px;font-size:16px}",
    ".r42-quadro.recolhido>aside:not(:hover) .r42-nome,.r42-quadro.recolhido>aside:not(:hover) .r42-sub,.r42-quadro.recolhido>aside:not(:hover) .r42-tema,.r42-quadro.recolhido>aside:not(:hover) .r42-rodape{display:none}",
    ".r42-quadro.recolhido>aside:not(:hover) nav{padding:18px 0 10px!important;min-width:0;align-items:center}",
    ".r42-quadro.recolhido>aside:not(:hover) nav button{justify-content:center!important;width:52px!important;height:44px;padding:0!important}",
    ".r42-quadro.recolhido>aside:not(:hover) nav button>*{display:none!important}",
    ".r42-quadro.recolhido>aside:not(:hover) nav button::before{display:flex}",
    ".r42-quadro.recolhido>aside:not(:hover) nav .pilula.v::before{left:-16px}",
    ".r42-quadro.recolhido>aside:not(:hover) nav div[style*='text-transform']{display:none}",
    ".r42-tap.recolhido>aside:not(:hover)>div:first-child{padding:70px 0 8px!important;min-width:0;justify-content:center}",
    ".r42-tap.recolhido>aside:not(:hover)>div:first-child>div,.r42-tap.recolhido>aside:not(:hover)>div[style*='border-top'],.r42-tap.recolhido>aside:not(:hover)>div:last-child{display:none!important}",
    ".r42-tap.recolhido>aside:not(:hover) nav button[style*='font-weight:800']::after,.r42-tap.recolhido>aside:not(:hover) nav button[style*='font-weight: 800']::after{left:-16px}",
    // tudo mais arredondado
    "[style*='border-radius:16px'],[style*='border-radius: 16px']{border-radius:26px!important}",
    "[style*='border-radius:20px'],[style*='border-radius: 20px']{border-radius:30px!important}",
    "[style*='border-radius:14px'],[style*='border-radius: 14px']{border-radius:20px!important}",
    "[style*='border-radius:12px'],[style*='border-radius: 12px']{border-radius:16px!important}",
    "[style*='border-radius:11px'],[style*='border-radius: 11px'],[style*='border-radius:10px'],[style*='border-radius: 10px']{border-radius:14px!important}",
    "[style*='border-radius:9px'],[style*='border-radius: 9px'],[style*='border-radius:8px'],[style*='border-radius: 8px']{border-radius:12px!important}",
    ".btn{border-radius:14px!important}",
    "main [style*='border:1px solid var(--slate-100)'][style*='border-radius:16px'],main [style*='border: 1px solid var(--slate-100)'][style*='border-radius: 16px']{border-color:transparent!important}",
    "main h1{font-size:34px!important;font-weight:700!important;letter-spacing:-.02em}",
    ".pilula.h{border-radius:14px}",
    "@media print{html,body,.r42-quadro{background:#fff!important;padding:0!important}.r42-quadro>main{border-radius:0;box-shadow:none}}",
    /* R43: subabas em orelha de pasta (troca de página). Filtros continuam com a pílula deslizante. */
    ":root:not([data-tema='escuro']){--pasta:#ECEEF4}:root[data-tema='escuro']{--pasta:#1C1D21}",
    ".pasta-on{position:relative;isolation:isolate}",
    ".pasta-svg{position:absolute;z-index:-1;pointer-events:none;overflow:visible;filter:drop-shadow(0 -2px 5px rgba(20,28,45,.10)) drop-shadow(6px 0 8px rgba(20,28,45,.07)) drop-shadow(-6px 0 8px rgba(20,28,45,.07))}",
    ".pasta-svg path{fill:var(--pasta)}",
    "[data-pasta]{display:flex;gap:24px;padding-left:12px;height:46px;margin-top:16px;overflow-x:auto;scrollbar-width:none;scroll-padding:0 30px}",
    "[data-pasta]::-webkit-scrollbar{display:none}[data-pasta]::after{content:'';flex:none;width:6px}",
    "[data-pasta]>button{flex:none;white-space:nowrap;border:0;background:none;box-shadow:none;font:600 13.5px var(--font-body);color:var(--slate-500);padding:0 16px;cursor:pointer;transition:color .3s}",
    "[data-pasta]>button:hover{color:var(--color-text)}[data-pasta]>button[data-on='1']{color:var(--color-text);font-weight:700}",
    "@media (max-width:700px){[data-pasta]>button{font-size:12.5px;padding:0 12px}}"
  ].join("\n");
  if (!document.querySelector('link[href*="family=Poppins"]')) { var lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"; (document.head || document.documentElement).appendChild(lk); }
  var st = document.createElement("style"); st.id = "gadens-layout"; st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  // ── ícones do menu (traço, 24×24) ──
  var svg = function (p) { return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>") + '")'; };
  var IC = [
    [/^\W*dashboard|voltar/i, '<path d="M19 12H5M11 6l-6 6 6 6"/>'],
    [/^geral|^in[ií]cio|^home|painel/i, '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'],
    [/cadastro/i, '<path d="M4 21V7l8-4 8 4v14"/><path d="M9 21v-6h6v6"/><path d="M9 10h.01M15 10h.01"/>'],
    [/prazo|cronograma/i, '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M12 14v3l2 1"/>'],
    [/lan[cç]amento/i, '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>'],
    [/financ/i, '<rect x="2" y="6" width="20" height="13" rx="3"/><path d="M2 10h20"/><circle cx="16" cy="14.5" r="1.5"/>'],
    [/indicador/i, '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'],
    [/risco/i, '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>'],
    [/fornecedor/i, '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'],
    [/equipe|analista|organograma/i, '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6"/><path d="M16 4a3.5 3.5 0 0 1 0 7M22 20c0-3-2-5-5-5.7"/>'],
    [/processo|fluxo/i, '<rect x="3" y="3" width="6" height="6" rx="2"/><rect x="15" y="15" width="6" height="6" rx="2"/><path d="M6 9v4a3 3 0 0 0 3 3h6"/>'],
    [/dados|publica|base/i, '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'],
    [/termo|tap\b|\(tap\)/i, '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>'],
    [/modo tv|\btv\b/i, '<rect x="2" y="5" width="20" height="13" rx="3"/><path d="M8 22h8M12 18v4"/>'],
    [/reuni|follow/i, '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>'],
    [/novo|criar|\+/i, '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>'],
    [/premissa|configura|ajuste|admin/i, '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>']
  ];
  function icones() {
    document.querySelectorAll(".r42-quadro nav button").forEach(function (b) {
      var txt = (b.textContent || "").replace(/\s+/g, " ").trim(); if (b._icTxt === txt) return; b._icTxt = txt;
      var m = IC.filter(function (x) { return x[0].test(txt); })[0];
      if (m) { b.style.setProperty("--ic", svg(m[1])); b.removeAttribute("data-ini"); }
      else { b.style.removeProperty("--ic"); b.setAttribute("data-ini", (txt.replace(/^[^A-Za-zÀ-ú]+/, "")[0] || "•").toUpperCase()); }
      b.title = b.title || txt;
    });
  }

  // ── cor do perfil e moldura ──
  function login() { try { var s = JSON.parse(sessionStorage.getItem("gadens.sessao.v1") || "null"); return (s && s.login) || "padrao"; } catch (e) { return "padrao"; } }
  function chave() { return "gadens.cor." + login(); }
  function corAtual() { try { return localStorage.getItem(chave()) || CORES[0][0]; } catch (e) { return CORES[0][0]; } }
  var hex = function (x) { return [1, 3, 5].map(function (i) { return parseInt(x.slice(i, i + 2), 16); }); };
  var mix = function (a, b, t) { return "#" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0"); }).join(""); };
  function aplicar(c) {
    c = c || corAtual(); var el = document.documentElement, esc = el.getAttribute("data-tema") === "escuro", rgb = hex(c), orig = c.toLowerCase() === CORES[0][0].toLowerCase();
    var B = [255, 255, 255], P = [0, 0, 0], D = [23, 24, 27], set = function (k, v) { el.style.setProperty(k, v); };
    set("--ac", esc ? mix(rgb, B, .18) : c); set("--ac-50", mix(rgb, esc ? D : B, esc ? .78 : .88)); set("--ac-700", esc ? mix(rgb, B, .45) : mix(rgb, P, .28));
    if (orig || esc) { // moldura escura: preta na cor original, escura tingida no tema escuro
      set("--frame", orig ? (esc ? "#0A0A0C" : "#111214") : mix(rgb, [10, 10, 12], .86));
      set("--side-t", "#8B8D93"); set("--side-on", "#FFFFFF"); set("--side-hover", "#D6D8DE");
      set("--side-card", orig ? "#1C1E22" : mix(rgb, [28, 30, 34], .82)); set("--side-seg", orig ? "#111214" : mix(rgb, [10, 10, 12], .9)); set("--side-seg-on", "rgba(255,255,255,.12)");
      set("--side-line", "rgba(255,255,255,.06)"); set("--side-badge", "rgba(255,255,255,.08)");
    } else { // moldura pastel da cor escolhida, com textos escuros
      set("--frame", mix(rgb, B, .78)); set("--side-t", mix(rgb, [30, 34, 53], .72)); set("--side-on", "#1E2235"); set("--side-hover", "#1E2235");
      set("--side-card", "rgba(255,255,255,.55)"); set("--side-seg", mix(rgb, B, .62)); set("--side-seg-on", "#FFFFFF");
      set("--side-line", "rgba(30,34,53,.08)"); set("--side-badge", "rgba(255,255,255,.7)");
    }
  }
  function setCor(c) { try { localStorage.setItem(chave(), c); } catch (e) {} aplicar(c); document.querySelectorAll(".r42-tema .cores button").forEach(function (b) { b.setAttribute("data-on", b.dataset.cor === c ? "1" : "0"); }); }

  // ── recolher ──
  function recolhido() { try { return localStorage.getItem(KREC) === "1"; } catch (e) { return false; } }
  function estrutura() {
    var raiz = document.querySelector(".r42-quadro") || document.querySelector("[data-root='1']");
    if (!raiz || !raiz.querySelector(":scope > aside")) return;
    if (!raiz.classList.contains("r42-quadro")) { raiz.classList.add("r42-quadro", "r42-tap"); }
    raiz.classList.toggle("recolhido", recolhido());
    var aside = raiz.querySelector(":scope > aside");
    if (!aside.querySelector(".r42-recolher")) {
      var b = document.createElement("button"); b.className = "r42-recolher"; b.type = "button"; b.textContent = "‹";
      b.setAttribute("aria-label", "Recolher ou expandir o menu"); b.title = "Recolher/expandir menu";
      b.addEventListener("click", function (e) { e.stopPropagation(); var r = !raiz.classList.contains("recolhido"); raiz.classList.toggle("recolhido", r); try { localStorage.setItem(KREC, r ? "1" : "0"); } catch (x) {} window.dispatchEvent(new Event("resize")); });
      aside.appendChild(b);
      // ao abrir/fechar por cima (mouse), reposiciona a barrinha da aba ativa
      var mexe = function () { setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 270); };
      aside.addEventListener("mouseenter", mexe); aside.addEventListener("mouseleave", mexe);
    }
    // TAP: bloco de cores ao lado do tema (o dashboard já desenha o seu)
    if (raiz.classList.contains("r42-tap") && !aside.querySelector(".r42-tema")) {
      var tema = aside.querySelector(":scope > div[style*='border-top']");
      var box = document.createElement("div"); box.className = "r42-tema"; box.style.marginTop = "8px";
      box.innerHTML = '<div class="cores"><span>Cor do perfil</span>' + CORES.map(function (c) { return '<button type="button" data-cor="' + c[0] + '" title="' + c[1] + '" aria-label="' + c[1] + '" style="background:' + c[0] + '" data-on="' + (c[0] === corAtual() ? "1" : "0") + '"></button>'; }).join("") + "</div>";
      box.addEventListener("click", function (e) { var t = e.target.closest("button[data-cor]"); if (t) setCor(t.dataset.cor); });
      if (tema && tema.nextSibling) aside.insertBefore(box, tema.nextSibling); else aside.appendChild(box);
    }
    icones();
    pastas();
  }
  // ── R43: orelha de pasta ──
  var PF = 12, PRT = 16, PS = 10, PR = 18, PX = 16, NS = "http://www.w3.org/2000/svg";
  function pastaGeo(fx, cont) {
    var on = fx.querySelector(':scope > button[data-on="1"]'); if (!on) return null;
    var cs = getComputedStyle(cont), cr = cont.getBoundingClientRect(), fr = fx.getBoundingClientRect(), br = on.getBoundingClientRect();
    var left = parseFloat(cs.paddingLeft) - PX, top = fr.top - cr.top;
    return { on: on, left: left, top: top, W: cr.width - parseFloat(cs.paddingRight) + PX - left, H: cr.height - parseFloat(cs.paddingBottom) + PX - top,
      B: fr.height, x1: br.left - cr.left - left, x2: br.right - cr.left - left };
  }
  function pastaDesenha(sv, g, x1, x2) {
    sv.style.left = g.left + "px"; sv.style.top = g.top + "px"; sv.setAttribute("width", g.W); sv.setAttribute("height", g.H);
    var W = g.W - 1, H = g.H - 1, B = g.B, T = 0, L = 1, R = Math.min(PR, H / 4);
    var l = Math.max(L + PF, x1 - PS), r = Math.min(W - PF, x2 + PS);
    var r1 = Math.max(0, Math.min(R, l - PF - L)), r2 = Math.max(0, Math.min(R, W - (r + PF)));
    sv.firstChild.setAttribute("d", "M" + L + "," + (H - R) + " L" + L + "," + (B + r1) + " Q" + L + "," + B + " " + (L + r1) + "," + B + " L" + (l - PF) + "," + B +
      " Q" + l + "," + B + " " + l + "," + (B - PF) + " L" + l + "," + (T + PRT) + " Q" + l + "," + T + " " + (l + PRT) + "," + T + " L" + (r - PRT) + "," + T +
      " Q" + r + "," + T + " " + r + "," + (T + PRT) + " L" + r + "," + (B - PF) + " Q" + r + "," + B + " " + (r + PF) + "," + B + " L" + (W - r2) + "," + B +
      " Q" + W + "," + B + " " + W + "," + (B + r2) + " L" + W + "," + (H - R) + " Q" + W + "," + H + " " + (W - R) + "," + H + " L" + (L + R) + "," + H + " Q" + L + "," + H + " " + L + "," + (H - R) + " Z");
  }
  function pastaRevela(fx, cont, on) {
    if (!cont.animate || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var hdr = fx.closest("header") || fx.parentElement, br = on.getBoundingClientRect(), el = hdr.nextElementSibling, k = 0;
    while (el && k < 8) {
      if (!el.classList.contains("pasta-svg")) {
        var er = el.getBoundingClientRect();
        if (er.height) {
          var li = Math.max(0, br.left - er.left), ri = Math.max(0, er.right - br.right);
          el.animate([{ clipPath: "inset(0 " + ri + "px 100% " + li + "px round 12px)", opacity: .3 }, { clipPath: "inset(0 " + ri + "px 55% " + li + "px round 12px)", opacity: 1, offset: .38 }, { clipPath: "inset(0 0 0 0 round 0px)", opacity: 1 }],
            { duration: 640, delay: 60 + k * 40, easing: "cubic-bezier(.3,.7,.2,1)", fill: "backwards" });
          k++;
        }
      }
      el = el.nextElementSibling;
    }
  }
  function pastas() {
    document.querySelectorAll(".pasta-svg").forEach(function (sv) { var c = sv.parentElement; if (!c || !c.querySelector("[data-pasta]")) { if (c) c.classList.remove("pasta-on"); sv.remove(); } });
    document.querySelectorAll("[data-pasta]").forEach(function (fx) {
      var cont = fx.closest("[data-pasta-corpo]") || fx.parentElement; var g = pastaGeo(fx, cont); if (!g) return;
      cont.classList.add("pasta-on");
      var sv = cont.querySelector(":scope > svg.pasta-svg");
      if (!sv) { sv = document.createElementNS(NS, "svg"); sv.setAttribute("class", "pasta-svg"); sv.appendChild(document.createElementNS(NS, "path")); cont.appendChild(sv); }
      if (!fx._pasta) {
        fx._pasta = { on: g.on.textContent, x1: g.x1, x2: g.x2, anim: false };
        var re = function () { if (!fx._pasta.anim) { var h = pastaGeo(fx, cont); if (h) { fx._pasta.x1 = h.x1; fx._pasta.x2 = h.x2; pastaDesenha(sv, h, h.x1, h.x2); } } };
        fx.addEventListener("scroll", re); if (window.ResizeObserver) new ResizeObserver(re).observe(cont); window.addEventListener("resize", re);
        pastaDesenha(sv, g, g.x1, g.x2); return;
      }
      var st = fx._pasta;
      if (st.on === g.on.textContent) { if (!st.anim) { st.x1 = g.x1; st.x2 = g.x2; pastaDesenha(sv, g, g.x1, g.x2); } return; }
      // subaba trocada: a orelha corre até a nova aba e o conteúdo sai de dentro dela
      st.on = g.on.textContent;
      var sl = fx.scrollLeft; try { g.on.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (e) {}
      var dl = fx.scrollLeft - sl; if (dl) g = pastaGeo(fx, cont);
      var a1 = st.x1 - dl, a2 = st.x2 - dl, dir = g.x1 > a1, t0 = performance.now(), D = 560, eo = function (t) { return 1 - Math.pow(1 - t, 3); };
      st.anim = true;
      var passo = function (now) {
        var h = pastaGeo(fx, cont) || g, t = Math.min(1, (now - t0) / D), lead = eo(Math.min(1, t / .78)), trail = eo(Math.max(0, (t - .22) / .78));
        st.x1 = a1 + (h.x1 - a1) * (dir ? trail : lead); st.x2 = a2 + (h.x2 - a2) * (dir ? lead : trail); pastaDesenha(sv, h, st.x1, st.x2);
        if (t < 1) requestAnimationFrame(passo); else st.anim = false;
      };
      requestAnimationFrame(passo);
      pastaRevela(fx, cont, g.on);
    });
  }
  // a página é redesenhada pelo React: reaplica quando o menu muda
  var agendado = false;
  function observa() { estrutura(); aplicar(); new MutationObserver(function () { if (agendado) return; agendado = true; requestAnimationFrame(function () { agendado = false; estrutura(); }); }).observe(document.body, { childList: true, subtree: true }); }
  // tema claro/escuro trocado pela página: recalcula a moldura
  new MutationObserver(function () { aplicar(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", observa); else observa();
  aplicar();
  window.GadensLayout = { CORES: CORES, cor: corAtual, setCor: setCor, aplicar: aplicar };
})();
