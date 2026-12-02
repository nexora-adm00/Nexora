/* ============================================================
   NEXORA — script compartilhado por todas as páginas
   Cabeçalho, rodapé e carrinho são montados aqui, em um só lugar.
   ============================================================ */

const PAGINA = document.body.dataset.pagina || "";

/* As páginas de produto ficam dentro de produtos/, então o caminho de volta
   até a raiz precisa ser calculado, não fixado no HTML. */
const RAIZ = document.querySelector("script[data-raiz]")?.dataset.raiz || "";

const MENU = [
    { href: "index.html", texto: "Início", pagina: "inicio" },
    { href: "index.html#produtos", texto: "Produtos", pagina: "produtos" },
    { href: "entrega.html", texto: "Entrega", pagina: "entrega" },
    { href: "contato.html", texto: "Contato", pagina: "contato" },
];

/* ---------- Cabeçalho ---------- */

function montarCabecalho() {
    const cabecalho = document.getElementById("cabecalho");
    if (!cabecalho) return;

    const links = MENU.map((item) => {
        const atual = item.pagina === PAGINA ? ' aria-current="page"' : "";
        return `<a href="${RAIZ}${item.href}"${atual}>${item.texto}</a>`;
    }).join("");

    cabecalho.innerHTML = `
        <div class="cabecalho-interno">
            <a href="${RAIZ}index.html" class="logo"><i class="logo-simbolo"></i><span class="logo-texto">NEXORA</span><span class="ponto">.</span></a>
            <p class="subtitulo">TECNOLOGIA &amp; LIFESTYLE</p>

            <nav class="menu-navegacao" aria-label="Navegação principal">
                ${links}
            </nav>

            <a href="${RAIZ}contato.html" class="botao-sacola">Fale comigo</a>
        </div>
    `;
}

/* ---------- Catálogo ---------- */

function montarCatalogo() {
    const catalogo = document.getElementById("catalogo");
    if (!catalogo || typeof PRODUTOS === "undefined") return;

    catalogo.innerHTML = PRODUTOS.map(
        (p) => `
        <div class="produto">
            <a href="${p.link}" aria-label="Ver detalhes de ${p.nome}">
                <img
                    src="${p.imagem}"
                    alt="${p.alt}"
                    class="imagem-produto"
                    loading="lazy"
                >
            </a>

            <h3>
                <a href="${p.link}" class="link-produto">${p.nomeCurto}</a>
            </h3>

            <p>${p.descricao}</p>
            <strong>R$ ${formataMoeda(p.preco)}</strong>

            <button type="button" onclick="irParaContato()">
                Quero uma loja assim
            </button>
        </div>
    `
    ).join("");
}

/* ---------- Rodapé ---------- */

function montarRodape() {
    const rodape = document.getElementById("rodape");
    if (!rodape) return;

    rodape.innerHTML = `
        <div class="conteudo-rodape">
            <div class="marca-rodape">
                <h2>NEXORA<span>.</span></h2>
                <p>TECNOLOGIA &amp; LIFESTYLE</p>
            </div>

            <div class="descricao-rodape">
                <h3>Tecnologia para o seu dia a dia.</h3>
                <p>
                    Descubra produtos que unem praticidade,
                    tecnologia e inovação.
                </p>
            </div>
        </div>

        <div class="base-rodape">
            <p>© 2026 Nexora. Todos os direitos reservados.</p>
            <a href="index.html#produtos">Explorar produtos</a>
        </div>
    `;
}

/* ---------- Contato a partir do catálogo ---------- */

function irParaContato() {
    window.location.href = RAIZ + "contato.html";
}

/* ---------- Página de produto ---------- */

function trocarImagem(miniatura) {
    const principal = document.getElementById("imagem-principal");
    if (!principal) return;

    principal.src = miniatura.src;
    document.querySelectorAll(".miniatura").forEach((img) => {
        img.classList.toggle("ativa", img === miniatura);
    });
}

/* ---------- Formulários demonstrativos ---------- */

function ligarFormulario(idFormulario, idResposta, mensagem) {
    const formulario = document.getElementById(idFormulario);
    if (!formulario) return;

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        const resposta = document.getElementById(idResposta);
        if (resposta) resposta.textContent = mensagem;
        formulario.reset();
    });
}

/* ---------- Inicialização ---------- */

function iniciar() {
    montarCabecalho();
    montarRodape();
    montarCatalogo();

    ligarFormulario(
        "form-contato",
        "resposta-contato",
        "Mensagem registrada. Este é um site demonstrativo, então nada foi enviado de verdade."
    );

    ligarFormulario(
        "form-rastreamento",
        "resultado-rastreamento",
        "Este é um site demonstrativo: a consulta de pedidos ainda não está disponível."
    );
}

document.addEventListener("DOMContentLoaded", iniciar);
