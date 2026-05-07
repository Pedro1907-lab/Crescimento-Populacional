function crescimentoPopulacional() {

    let anoInicial = Number(document.getElementById("txtanoinicial").value);
    let populacao = Number(document.getElementById("txtpopulacao").value);
    let taxa = Number(document.getElementById("txttaxa").value);
    let anoFinal = Number(document.getElementById("txtanofinal").value);

    let tabela = document.querySelector("#tabelaresultado tbody");

    // Validação
    if (!anoInicial || !populacao || !taxa || !anoFinal) {
        alert("Preencha todos os campos!");
        return;
    }

    if (anoFinal <= anoInicial) {
        alert("Ano final deve ser maior que o inicial!");
        return;
    }

    // Limpar tabela
    tabela.innerHTML = "";

    for (let i = anoInicial + 1; i <= anoFinal; i++) {
        populacao += populacao * (taxa / 100);

        let linha = document.createElement("tr");

        let colunaAno = document.createElement("td");
        let colunaPop = document.createElement("td");

        colunaAno.textContent = i;
        colunaPop.textContent = populacao.toLocaleString('pt-BR');

        linha.appendChild(colunaAno);
        linha.appendChild(colunaPop);

        tabela.appendChild(linha);
    }
}