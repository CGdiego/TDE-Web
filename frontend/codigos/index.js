const inptNome = document.getElementById("inptNome");
const inptGenero = document.getElementById("inptGenero");
const inptLink = document.getElementById("inptLink");
const inptImg = document.getElementById("inptImg");
const btnEnviar = document.getElementById("btnEnviar");

const tabelaCorpo = document.getElementById("tabelaCorpo");

function getData() {
    // Fetch, usando o verbo GET, get-dados.php
    fetch("http://localhost:8000/get-dados.php")
    .then(response => response.json())
    .then(data => populate(data))
}

function populate(data) {
    let elementosProcessados = data.map(jogo => `
    <tr>
        <td>${jogo.id}</td>
        <td><img src="${jogo.imagem}" style="width: 70px; height: 30px; border-radius: 5px;"></td>
        <td>${jogo.nome}</td>
        <td>${jogo.genero}</td>
        <td><button class="btnJogar" onclick="window.open('${jogo.link}', '_blank')">Jogar</button></td>
        <td>
            <button style="margin-right: 2px" class="btnAtualizar" data-id="${jogo.id}" data-nome="${jogo.nome}" data-genero="${jogo.genero}" data-link="${jogo.link}" data-imagem="${jogo.imagem}">Atualizar</button>
            <button style="margin-left: 2px" class="btnExcluir" data-id="${jogo.id}">Excluir</button>
        </td>
    </tr>
    `).join("");
    tabelaCorpo.innerHTML = elementosProcessados;
}

btnEnviar.onclick = () => {
    const dados = {
        nome: inptNome.value,
        genero: inptGenero.value,
        link: inptLink.value,
        imagem: inptImg.value
    }

    // Fetch, enviando dados, inserir-aluno.php
    fetch("http://localhost:8000/adicionar-jogo.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    })
    .then(r => r.json())
    .then(() => getData());
}

// Detecta os clicks dos botões de Atualizar e Excluir
tabelaCorpo.onclick = (evento) => {

    // Botão de Excluir
    if (evento.target.classList.contains("btnExcluir")) {
        const idDoJogo = evento.target.getAttribute("data-id");

        fetch("http://localhost:8000/delete-jogo.php", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({id: idDoJogo})
        })
        .then(r => r.json())
        .then(() => getData()); // Atualiza a tabela na mesma hora
    }

    // Botão de Atualizar
    if (evento.target.classList.contains("btnAtualizar")) {
        const idDoJogo = evento.target.getAttribute("data-id");

        // Pega as versões atuais do elemento
        const nomeAtual = evento.target.getAttribute("data-nome");
        const generoAtual = evento.target.getAttribute("data-genero");
        const linkAtual = evento.target.getAttribute("data-link");
        const imagemAtual = evento.target.getAttribute("data-imagem");

        // Abre pop-ups para preencher
        const novoNome = prompt("Editar Nome:", nomeAtual) || nomeAtual;
        const novoGenero = prompt("Editar Gênero:", generoAtual) || generoAtual;
        const novoLink = prompt("Editar o Link:", linkAtual) || linkAtual;
        const novaImagem = prompt("Editar a imagem:", imagemAtual) || imagemAtual;

        if (novoNome && novoGenero && novoLink && novaImagem) {
            const dados = {
                id: idDoJogo,
                nome: novoNome,
                genero: novoGenero,
                link: novoLink,
                imagem: novaImagem
            };

            fetch("http://localhost:8000/atualizar-jogo.php", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(dados)
            })
            .then(r => r.json())
            .then(() => getData()); // Atualiza a tabela na mesma hora
        }
    }
}

getData()