(function() {
    var POSTS = [
        ["Conheça o produto", "#2a2a2a", "#111"],
        ["Como funciona", "#3a3a3a", "#1a1a1a"],
        ["Dúvidas frequentes", "#242424", "#0d0d0d"],
        ["Antes e depois", "#333", "#151515"],
        ["Passo a passo", "#2e2e2e", "#101010"],
        ["Por que escolher", "#3d3d3d", "#1c1c1c"],
        ["Atendimento", "#282828", "#0e0e0e"],
        ["Bastidores", "#363636", "#181818"],
        ["Resultado", "#444", "#202020"],
    ];

    var GROUPS = [{
            n: "01",
            t: "Produção de conteúdo para redes",
            d: "Reels gravados em lote, com identidade visual própria.",
            subs: [{
                    t: "Pacote de vídeos para redes sociais",
                    d: "Reels de produto, de como funciona e de dúvidas.",
                },
                {
                    t: "Fotografia profissional",
                    d: "Fotos da equipe, do ambiente e dos produtos.",
                },
                {
                    t: "Captação com drone",
                    d: "Imagens aéreas da fábrica, loja, obra ou terreno.",
                },
            ],
        },
        {
            n: "02",
            t: "Filme institucional",
            d: "A história, a estrutura e os diferenciais da empresa em um único filme.",
            subs: [{
                    t: "Entrevistas e depoimentos",
                    d: "Clientes, sócios e equipe contando a própria experiência.",
                },
                {
                    t: "Captação com drone",
                    d: "Imagens aéreas da fábrica, loja, obra ou terreno.",
                },
                {
                    t: "Vídeos curtos para as redes sociais",
                    d: "Cortes do filme para usar nas redes, sem gravar de novo.",
                },
            ],
        },
    ];

    var IC = {
        eye: '<circle cx="12" cy="12" r="3"/><path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/>',
        pin: '<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
        shield: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
        heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
        brain: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><circle cx="12" cy="12" r=".9"/>',
        flag: '<path d="M5 21V4M5 5h11l-2 4 2 4H5"/>',
        link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
        bag: '<path d="M5 8h14l-1 12H6zM9 8a3 3 0 016 0"/>',
        film: '<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M10 9.5l4.5 2.5-4.5 2.5z"/>',
        list: '<path d="M4 7l2 2 3-3M4 16l2 2 3-3M13 8h7M13 17h7"/>',
        phone: '<path d="M6 4h4l2 5-2.5 1.5a11 11 0 004 4L15 12l5 2v4a2 2 0 01-2 2A16 16 0 014 6a2 2 0 012-2z"/>',
    };

    function svg(p, o) {
        o = o || {};
        return (
            '<svg width="' +
            (o.s || 24) +
            '" height="' +
            (o.s || 24) +
            '" viewBox="0 0 24 24" fill="none" stroke="' +
            (o.c || "#fff") +
            '" stroke-width="' +
            (o.w || 1.7) +
            '" stroke-linecap="round" stroke-linejoin="round">' +
            p +
            "</svg>"
        );
    }

    var CARDS = [{
            n: "01",
            t: "Produção de conteúdo para redes",
            q: "Por que fechar um pacote de vídeos?",
            r: [
                [
                    "eye",
                    "Mostra a qualidade",
                    "do seu produto ou serviço antes de o cliente chamar.",
                ],
                [
                    "pin",
                    "Mostra onde fica e como chamar",
                    "localização e contato sempre à vista.",
                ],
                [
                    "shield",
                    "Passa profissionalismo",
                    "prova que a empresa existe e entrega o que promete.",
                ],
                [
                    "heart",
                    "Atende a expectativa",
                    "gera satisfação e faz o cliente comprar de novo.",
                ],
            ],
        },
        {
            n: "02",
            t: "Filme institucional",
            q: "Para que serve o filme da sua empresa?",
            r: [
                [
                    "brain",
                    "Fica na memória do cliente",
                    "quem vê a história lembra da marca depois.",
                ],
                [
                    "flag",
                    "Sai na frente da concorrência",
                    "a sua empresa passa a ser a referência.",
                ],
                [
                    "link",
                    "Traz afinidade",
                    "aproxima o cliente de quem está por trás da empresa.",
                ],
                [
                    "bag",
                    "Ajuda na hora da compra",
                    "dá um significado a mais para a venda e para a divulgação.",
                ],
            ],
        },
    ];

    var sel = [
            [false, false, false],
            [false, false, false],
        ],
        open = -1,
        card = 0;
    var $ = function(id) {
        return document.getElementById(id);
    };
    var has = function(g) {
        return sel[g].some(Boolean);
    };

    /* ---------- lista ---------- */
    function drawList() {
        var h = "";
        GROUPS.forEach(function(g, gi) {
            var on = has(gi),
                c = sel[gi].filter(Boolean).length,
                isOpen = open === gi;
            h +=
                '<div class="item' +
                (on ? " on" : "") +
                (isOpen ? " open" : "") +
                '" data-g="' +
                gi +
                '">' +
                '<span class="k">' +
                g.n +
                '</span><span class="tx"><b>' +
                g.t +
                "</b><small>" +
                g.d +
                "</small></span>" +
                "<span>" +
                (on && !isOpen ?
                    '<em class="badge">' + c + " escolha" + (c > 1 ? "s" : "") + "</em>" :
                    "") +
                ' <svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8f8d86" stroke-width="2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></span>' +
                '<span class="ck">' +
                (on ?
                    svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', { s: 14, w: 3.2 }) :
                    "") +
                "</span></div>" +
                '<div class="subs' +
                (isOpen ? " show" : "") +
                '">' +
                g.subs
                .map(function(s, si) {
                    return (
                        '<div class="sub-it' +
                        (sel[gi][si] ? " on" : "") +
                        '" data-g="' +
                        gi +
                        '" data-s="' +
                        si +
                        '">' +
                        '<span class="bx">' +
                        (sel[gi][si] ?
                            svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', { s: 13, w: 3.2 }) :
                            "") +
                        "</span>" +
                        "<span><b>" +
                        s.t +
                        "</b><small>" +
                        s.d +
                        "</small></span></div>"
                    );
                })
                .join("") +
                "</div>";
        });
        $("list").innerHTML = h;
    }

    /* ---------- celular ---------- */
    /* ---------- conteúdo demonstrativo do simulador ----------
       Ilustrações próprias (não são trabalhos reais de clientes).
       Cada tipo aparece uma única vez na grade, por isso não há repetição. */
    /* publicações genéricas e coloridas (não são fotos de clientes) */
    var SUB_CONTEUDO = {
        "Pacote de vídeos para redes sociais": [
            { t: "Conheça o produto", c: "#1d4ed8" },
            { t: "Como funciona", c: "#c2410c" },
            { t: "Dúvidas frequentes", c: "#0f766e" },
        ],
        "Fotografia profissional": [
            { t: "Nossa equipe", c: "#7c3aed" },
            { t: "Nosso ambiente", c: "#be123c" },
            { t: "Detalhes do produto", c: "#15803d" },
        ],
        "Captação com drone": [
            { t: "Vista aérea", c: "#1f2937" },
            { t: "Nossa fachada", c: "#b45309" },
            { t: "Terreno e obra", c: "#334155" },
        ],
        "Entrevistas e depoimentos": [
            { t: "Depoimento", c: "#0f766e" },
            { t: "Quem somos", c: "#7c3aed" },
        ],
        "Vídeos curtos para as redes sociais": [
            { t: "Antes e depois", c: "#c2410c" },
            { t: "Passo a passo", c: "#be123c" },
        ],
    };

    function tileSVG(k) {
        var W = 240,
            H = 300,
            base = "",
            corpo = "",
            cor = k.split("_")[0];
        var fundo = {
            reel: "#1d2027",
            foto: "#e8e6df",
            drone: "#5d7083",
            depo: "#262626",
            corte: "#141414",
        }[cor];
        var claro = cor === "foto";
        var ink = claro ? "#0b0b0b" : "#f4f3ef",
            mid = claro ? "#8a887f" : "#7d7b74";
        var etiqueta =
            '<rect x="12" y="264" width="' +
            (CAPA[k].length * 6.6 + 24) +
            '" height="24" rx="12" fill="' +
            (claro ? "#0b0b0b" : "#ffffff") +
            '" opacity=".9"/>' +
            '<text x="24" y="280" font-size="11" font-family="Hanken Grotesk,Arial,sans-serif" fill="' +
            (claro ? "#ffffff" : "#0b0b0b") +
            '">' +
            CAPA[k] +
            "</text>" +
            '<text x="228" y="22" text-anchor="end" font-size="9" font-family="Hanken Grotesk,Arial,sans-serif" fill="' +
            mid +
            '">EXEMPLO</text>';
        switch (k) {
            case "reel_produto":
                corpo =
                    '<circle cx="120" cy="140" r="62" fill="#2563eb"/><rect x="92" y="108" width="56" height="64" rx="8" fill="#fff"/><rect x="100" y="122" width="40" height="8" rx="4" fill="#2563eb"/>';
                break;
            case "reel_como":
                corpo =
                    '<rect x="78" y="60" width="84" height="150" rx="14" fill="none" stroke="' +
                    ink +
                    '" stroke-width="3"/><path d="M104 120l22 14-22 14z" fill="' +
                    ink +
                    '"/><rect x="40" y="224" width="160" height="6" rx="3" fill="#2563eb"/><rect x="40" y="236" width="100" height="6" rx="3" fill="' +
                    mid +
                    '"/>';
                break;
            case "reel_duvida":
                corpo =
                    '<rect x="44" y="70" width="152" height="92" rx="20" fill="' +
                    ink +
                    '"/><path d="M76 160l-10 22 26-14z" fill="' +
                    ink +
                    '"/><text x="120" y="130" text-anchor="middle" font-size="60" font-family="Instrument Serif,Georgia,serif" fill="' +
                    fundo +
                    '">?</text>';
                break;
            case "foto_produto":
                corpo =
                    '<ellipse cx="120" cy="206" rx="78" ry="12" fill="#c9c6bd"/><rect x="84" y="110" width="72" height="96" rx="6" fill="#2563eb"/><rect x="92" y="128" width="56" height="18" fill="#fff"/><rect x="150" y="150" width="30" height="56" rx="4" fill="#0b0b0b"/>';
                break;
            case "foto_ambiente":
                corpo =
                    '<rect x="30" y="50" width="180" height="150" fill="#d2cfc5"/><rect x="58" y="78" width="64" height="70" fill="#f4f3ef"/><rect x="134" y="78" width="48" height="90" fill="#b6b2a6"/><rect x="40" y="200" width="160" height="10" fill="#8a887f"/>';
                break;
            case "foto_equipe":
                corpo =
                    '<rect x="46" y="84" width="54" height="78" rx="8" fill="#0b0b0b"/><rect x="93" y="70" width="54" height="92" rx="8" fill="#2563eb"/><rect x="140" y="92" width="54" height="70" rx="8" fill="#8a887f"/><rect x="60" y="176" width="120" height="6" rx="3" fill="#8a887f"/>';
                break;
            case "drone_fachada":
                corpo =
                    '<rect x="36" y="100" width="168" height="120" fill="#c8c2b6"/>' + [0, 1, 2, 3, 4]
                    .map(function(i) {
                        return (
                            '<rect x="' +
                            (50 + i * 30) +
                            '" y="116" width="18" height="20" fill="#5d7083"/>'
                        );
                    })
                    .join("") +
                    '<rect x="36" y="232" width="168" height="8" fill="#2a2f36"/>';
                break;
            case "drone_terreno":
                corpo =
                    '<rect x="26" y="60" width="188" height="180" fill="#6f8160"/><path d="M26 120h188M26 180h188" stroke="#4f5f44" stroke-width="4"/><rect x="60" y="140" width="50" height="34" fill="#c8c2b6"/><rect x="132" y="150" width="46" height="26" fill="#9a8c74"/>';
                break;
            case "drone_noite":
                corpo =
                    '<rect x="0" y="0" width="240" height="300" fill="#0f1420"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
                    .map(function(i) {
                        return (
                            '<circle cx="' +
                            (24 + ((i * 37) % 200)) +
                            '" cy="' +
                            (60 + ((i * 53) % 170)) +
                            '" r="2.5" fill="#fbbf24"/>'
                        );
                    })
                    .join("") +
                    '<path d="M24 230h192" stroke="#334155" stroke-width="3"/>';
                break;
            case "depo_1":
            case "depo_2":
            case "depo_3":
                var v = +k.slice(-1);
                corpo =
                    '<circle cx="' +
                    (60 + v * 40) +
                    '" cy="' +
                    (80 + v * 18) +
                    '" r="' +
                    (26 + v * 6) +
                    '" fill="#2563eb" opacity=".9"/><text x="36" y="150" font-size="96" font-family="Instrument Serif,Georgia,serif" fill="#f4f3ef">“</text><rect x="36" y="178" width="' +
                    (170 - v * 24) +
                    '" height="6" rx="3" fill="#f4f3ef" opacity=".7"/><rect x="36" y="194" width="' +
                    (130 - v * 16) +
                    '" height="6" rx="3" fill="#f4f3ef" opacity=".5"/><rect x="36" y="210" width="' +
                    (100 - v * 10) +
                    '" height="6" rx="3" fill="#f4f3ef" opacity=".35"/>';
                break;
            case "corte_1":
            case "corte_2":
            case "corte_3":
                corpo =
                    '<rect x="24" y="60" width="192" height="130" rx="10" fill="#262626"/><path d="M104 110l30 18-30 18z" fill="#f4f3ef"/><rect x="24" y="210" width="192" height="8" rx="4" fill="#333"/><rect x="24" y="210" width="' +
                    (60 + (k.slice(-1) | 0) * 50) +
                    '" height="8" rx="4" fill="#2563eb"/>';
                break;
        }
        return (
            '<svg viewBox="0 0 ' +
            W +
            " " +
            H +
            '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' +
            CAPA[k] +
            ' (exemplo)">' +
            '<rect width="' +
            W +
            '" height="' +
            H +
            '" fill="' +
            fundo +
            '"/>' +
            corpo +
            etiqueta +
            "</svg>"
        );
    }
    window.tileSVG = tileSVG;

    function drawPhone() {
        /* cada serviço escolhido adiciona o seu conteúdo; sem repetir tipos */
        var subs = [],
            tipos = [];
        GROUPS.forEach(function(g, gi) {
            g.subs.forEach(function(sb, si) {
                if (sel[gi][si]) subs.push(sb);
            });
        });
        subs.forEach(function(sb) {
            (SUB_CONTEUDO[sb.t] || []).forEach(function(k) {
                if (!tipos.some(function(x) {
                        return x.t === k.t;
                    }))
                    tipos.push(k);
            });
        });
        var c = has(0),
            f = has(1);

        $("n-posts").textContent = tipos.length;
        $("n-seg").textContent = 10 + subs.length * 40;
        $("loc").hidden = !(c || f);

        var hl = [];
        if (f) hl.push([IC.film, "Nossa história"]);
        if (c)
            hl.push(
                [IC.bag, "Produtos"], [IC.list, "Serviços"], [IC.phone, "Contato"],
            );
        $("hl").innerHTML = hl
            .map(function(x) {
                return (
                    "<div><i>" +
                    svg(x[0], { s: 26, c: "#111", w: 1.5 }) +
                    "</i>" +
                    x[1] +
                    "</div>"
                );
            })
            .join("");

        var grade = tipos;
        $("feed").innerHTML = grade.length ?
            '<div class="p-grid">' +
            grade
            .map(function(k, i) {
                return (
                    '<div class="cell cor" style="animation-delay:' +
                    i * 60 +
                    "ms;background:" +
                    k.c +
                    '"><span>' +
                    k.t +
                    '</span><i class="cor-play"></i></div>'
                );
            })
            .join("") +
            "</div>" :
            '<div class="p-empty"><div class="ring">' +
            svg(
                '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', { s: 30, c: "#111", w: 1.6 },
            ) +
            "</div><b>Nenhuma publicação ainda</b><span>Escolha um serviço para ver as publicações aparecerem aqui.</span></div>";

        if (window.innerWidth <= 980) {
            var pb = document.querySelector(".p-body"),
                fd = $("feed");
            clearTimeout(window.__t);
            var go = function(y) {
                try {
                    pb.scrollTo({ top: y, behavior: "smooth" });
                } catch (e) {
                    pb.scrollTop = y;
                }
            };
            go(0);
            if (grade.length)
                window.__t = setTimeout(function() {
                    go(Math.max(0, fd.offsetTop - 150));
                }, 900);
        }
        $("cap").textContent = subs.length ?
            subs.length +
            (subs.length > 1 ? " entregas escolhidas" : " entrega escolhida") :
            "Perfil de demonstração";
    }

    /* ---------- frase que muda ---------- */
    function drawLine() {
        var c = has(0),
            f = has(1),
            step = 0,
            txt,
            sub;
        if (c && f) {
            step = 2;
            txt = "E agora ele sabe<br><em>quem está por trás</em>.";
            sub =
                "O filme entra fixado no topo e passa a ser a primeira coisa que o cliente vê.";
        } else if (c) {
            step = 1;
            txt = "Agora ele vê <em>o que você faz</em> antes de chamar.";
            sub =
                "Nove vídeos já mudam o perfil: o produto, o passo a passo, as dúvidas e o atendimento.";
        } else if (f) {
            step = 1;
            txt = "Agora ele sabe <em>quem está por trás</em>.";
            sub = "O filme entra fixado no topo do perfil.";
        } else {
            txt = "Perfil vazio. É essa a <em>impressão</em> que fica.";
            sub = "Toque nos serviços e veja a vitrine mudar.";
        }
        $("line").innerHTML = txt;
        $("subline").textContent = sub;
        var d = document.querySelectorAll(".dots i");
        for (var i = 0; i < d.length; i++) d[i].className = i <= step ? "on" : "";

        var parts = [];
        GROUPS.forEach(function(g, gi) {
            if (has(gi))
                parts.push(
                    g.n +
                    " · " +
                    g.subs
                    .filter(function(_, si) {
                        return sel[gi][si];
                    })
                    .map(function(s) {
                        return s.t;
                    })
                    .join(", "),
                );
        });
        var W = {
            cli: [
                [36, 10, 7],
                [11, 7, 15],
            ],
            wha: [
                [34, 11, 4],
                [12, 4, 13],
            ],
            ven: [
                [22, 10, 4],
                [28, 4, 14],
            ],
        };
        Object.keys(W).forEach(function(k) {
            var v = 8;
            W[k].forEach(function(g, gi) {
                g.forEach(function(w, si) {
                    if (sel[gi][si]) v += w;
                });
            });
            var el = $("bar-" + k);
            if (el) el.style.width = Math.min(100, v) + "%";
        });
        $("selsum").innerHTML = parts.length ?
            "Sua seleção:<br><b>" + parts.join("<br>") + "</b>" :
            "Nenhum serviço escolhido ainda.";
        $("cont").disabled = !parts.length;
    }

    /* ---------- explicação ---------- */
    function drawCards() {
        var idx = [];
        if (has(0)) idx.push(0);
        if (has(1)) idx.push(1);
        if (card > idx.length - 1) card = idx.length - 1;
        var ci = idx[card],
            C = CARDS[ci];
        $("cards").innerHTML =
            '<div class="card"><div class="card-h"><span class="n">' +
            C.n +
            "</span><b>" +
            C.t +
            "</b><i>" +
            svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', { s: 13, w: 3.2 }) +
            "</i></div><q>" +
            C.q +
            "</q>" +
            C.r
            .map(function(r) {
                return (
                    '<div class="reason"><span class="ri">' +
                    svg(IC[r[0]], { s: 22, c: "#ffffff", w: 1.7 }) +
                    "</span><span><b>" +
                    r[1] +
                    "</b><small>" +
                    r[2] +
                    "</small></span></div>"
                );
            })
            .join("") +
            "</div>";

        var last = card === idx.length - 1;
        var h = "";
        if (last) {
            h +=
                '<button class="btn ghost" id="back">' +
                svg('<path d="M19 12H5M11 6l-6 6 6 6"/>', { s: 18, w: 1.8 }) +
                " Selecionar mais</button>";
            h +=
                '<button class="btn" id="toDiag">Agora vamos falar da SUA EMPRESA ' +
                svg('<path d="M12 5v14M6 13l6 6 6-6"/>', { s: 18, c: "#000", w: 2 }) +
                "</button>";
        } else {
            h +=
                '<button class="btn" id="next">Próximo ' +
                svg('<path d="M5 12h14M13 6l6 6-6 6"/>', { s: 18, c: "#000", w: 2 }) +
                "</button>";
        }
        $("nav").innerHTML = h;
        var n = $("next");
        if (n)
            n.onclick = function() {
                card++;
                drawCards();
            };
        var b = $("back");
        if (b)
            b.onclick = function() {
                show(1);
            };
        var t = $("toDiag");
        if (t)
            t.onclick = function() {
                document.getElementById("diag").scrollIntoView({ behavior: "smooth" });
            };
    }

    /* ---------- passos ---------- */
    function show(s) {
        $("step0").hidden = s !== 0;
        $("step1").hidden = s !== 1;
        $("step2").hidden = s !== 2;
        $("grid").className = "grid" + (s === 0 ? " flip" : "");
        if (s === 2) {
            card = 0;
            drawCards();
        }
        if (window.innerWidth > 980)
            document
            .getElementById("sim")
            .scrollIntoView({ behavior: "smooth", block: "center" });
    }

    $("go").onclick = function() {
        show(1);
    };
    $("cont").onclick = function() {
        show(2);
    };
    $("list").addEventListener("click", function(e) {
        var s = e.target.closest(".sub-it");
        if (s) {
            var g = +s.dataset.g,
                i = +s.dataset.s;
            sel[g][i] = !sel[g][i];
            drawList();
            drawPhone();
            drawLine();
            return;
        }
        var it = e.target.closest(".item");
        if (it) {
            var gi = +it.dataset.g;
            open = open === gi ? -1 : gi;
            drawList();
        }
    });

    /* ---------- validação do formulário ---------- */
    var REGRA_IG = /^@(?!.*\.\.)(?!.*\.$)[A-Za-z0-9._]{1,30}$/;

    function marcarCampo(idCampo, msg) {
        var campo = document.getElementById(idCampo),
            caixa = campo.closest(".field"),
            txt = caixa.querySelector(".erro-txt");
        if (msg) {
            caixa.classList.add("erro");
            txt.textContent = msg;
            return false;
        }
        caixa.classList.remove("erro");
        txt.textContent = "";
        return true;
    }

    function validarFormulario() {
        var ok = true;
        var nome = document.getElementById("f1").value.trim();
        var empresa = document.getElementById("f2").value.trim();
        var ig = document.getElementById("f6").value.trim();
        if (!marcarCampo(
                "f1",
                nome.length < 2 ? "Digite seu nome (pelo menos 2 letras)." : "",
            ))
            ok = false;
        if (!marcarCampo("f2", empresa.length < 2 ? "Digite o nome da empresa." : ""))
            ok = false;
        var msgIg = "";
        if (ig !== "") {
            if (ig.charAt(0) !== "@")
                msgIg = "O Instagram precisa começar com @. Exemplo: @suaempresa";
            else if (!REGRA_IG.test(ig))
                msgIg =
                "Use só letras, números, ponto ou underline, até 30 caracteres, sem espaços e sem terminar com ponto.";
        }
        if (!marcarCampo("f6", msgIg)) ok = false;
        return ok;
    }
    /* remove espaços enquanto a pessoa digita o @ */
    document.getElementById("f6").addEventListener("input", function() {
        this.value = this.value.replace(/\s/g, "");
    });
    /* as mensagens de erro somem assim que o campo é corrigido */
    ["f1", "f2", "f6"].forEach(function(id) {
        document.getElementById(id).addEventListener("input", function() {
            if (this.closest(".field").classList.contains("erro"))
                validarFormulario();
        });
    });

    $("wa").onclick = function() {
        if (!validarFormulario()) {
            var primeiro = document.querySelector(".field.erro input");
            if (primeiro) primeiro.focus();
            return;
        }
        var parts = [];
        GROUPS.forEach(function(g, gi) {
            if (has(gi))
                parts.push(
                    g.n +
                    " " +
                    g.t +
                    ": " +
                    g.subs
                    .filter(function(_, si) {
                        return sel[gi][si];
                    })
                    .map(function(s) {
                        return s.t;
                    })
                    .join(", "),
                );
        });
        var v = function(id) {
            var e = document.getElementById(id);
            return e && e.value ? e.value.trim() : "";
        };
        var L = ["Olá! Vim pelo site da Desalt."];
        if (v("f1")) L.push("Nome: " + v("f1"));
        if (v("f2")) L.push("Empresa: " + v("f2"));
        if (v("f3") || v("f3b"))
            L.push("Ramo: " + [v("f3"), v("f3b")].filter(Boolean).join(" — "));
        if (v("f6")) L.push("Instagram: " + v("f6"));
        if (v("f4")) L.push("Hoje: " + v("f4"));
        if (v("f5")) L.push("O que o cliente mais pergunta: " + v("f5"));
        if (parts.length)
            L.push("", "Serviços que marquei no simulador:", parts.join("\n"));
        var url = window.waUrl(L.join("\n"));
        var w = window.open(url, "_blank");
        if (!w) {
            location.href = url;
        }
    };

    var MI = {
        cli: '<circle cx="9" cy="8" r="3"/><path d="M3 19c0-4 12-4 12 0"/><path d="M17 11h4M19 9v4"/>',
        wha: '<path d="M4 19l1.2-3.4A7.5 7.5 0 1 1 8.4 18L4 19z"/>',
        ven: '<path d="M4 17l5-5 3.5 3L20 7"/><path d="M15 7h5v5"/>',
    };
    Object.keys(MI).forEach(function(k) {
        var e = $("mi-" + k);
        if (e) e.innerHTML = svg(MI[k], { s: 18, c: "#ffffff", w: 1.8 });
    });
    drawList();
    drawPhone();
    drawLine();
})();

document.addEventListener("click", function(e) {
    var b = e.target.closest("[data-rev]");
    if (!b) return;
    var box = document.getElementById("rev-" + b.dataset.rev);
    var open = box.classList.toggle("open");
    b.firstChild.nodeValue = open ?
        b.dataset.rev === "film" ?
        "Fechar" :
        "Fechar" :
        b.dataset.alt;
});
document.querySelectorAll("[data-rev]").forEach(function(b) {
    b.dataset.alt = b.textContent.trim();
});
var nt = document.getElementById("navtop");

function navCheck() {
    nt.classList.toggle("show", window.scrollY > window.innerHeight * 0.75);
}
window.addEventListener("scroll", navCheck, { passive: true });
navCheck();
(function() {
    var reduce =
        window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* prévia do filme: logo sobre o vídeo desfocado -> melhores takes -> volta */
    var fp = document.getElementById("filmprev");
    if (fp) {
        var sl = fp.querySelectorAll(".fp-slide"),
            intro = fp.querySelector(".fp-intro"),
            k = -1;

        function step() {
            if (k >= 0) sl[k].classList.remove("on");
            k++;
            if (k >= sl.length) {
                k = -1;
                intro.classList.add("on");
                setTimeout(step, 2400);
                return;
            }
            if (k === 0) intro.classList.remove("on");
            sl[k].classList.add("on");
            setTimeout(step, 2600);
        }
        if (reduce) {
            intro.classList.remove("on");
            sl[0].classList.add("on");
        } else setTimeout(step, 2400);
    }
    /* Reels: destaque passa de um para o outro */
    var rl = document.querySelectorAll("#reels .rl"),
        r = 1;
    if (rl.length && !reduce)
        setInterval(function() {
            rl[r].classList.remove("on");
            r = (r + 1) % rl.length;
            rl[r].classList.add("on");
        }, 2600);
    /* gráfico do diagnóstico desenha quando aparece */
    var ch = document.getElementById("chart");
    if (ch) {
        if (reduce || !("IntersectionObserver" in window)) ch.classList.add("go");
        else
            new IntersectionObserver(
                function(es, o) {
                    if (es[0].isIntersecting) {
                        ch.classList.add("go");
                        o.disconnect();
                    }
                }, { threshold: 0.3 },
            ).observe(ch);
    }
})();

(function() {
    var els = document.querySelectorAll(
        ".sec,.works-sec,.cta-band,.foot-dark,.marquee",
    );
    els.forEach(function(el) {
        el.classList.add("reveal");
    });
    if (!("IntersectionObserver" in window)) {
        els.forEach(function(el) {
            el.classList.add("in");
        });
        return;
    }
    var io = new IntersectionObserver(
        function(es) {
            es.forEach(function(e) {
                if (e.isIntersecting) {
                    e.target.classList.add("in");
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.12 },
    );
    els.forEach(function(el) {
        io.observe(el);
    });
})();

(function() {
    var NUM = "5547991046447";
    var MOB = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    window.waUrl = function(t) {
        return (
            (MOB ?
                "https://wa.me/" + NUM + "?text=" :
                "https://web.whatsapp.com/send?phone=" + NUM + "&text=") +
            encodeURIComponent(t || "")
        );
    };
    document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a) {
        var t = new URL(a.href).searchParams.get("text") || "";
        a.href = window.waUrl(t);
    });
})();