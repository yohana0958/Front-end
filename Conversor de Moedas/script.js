function converter() {
    let reais = Number(document.getElementById("reais").value);
    let cotacao = Number(document.getElementById("cotacao").value);

    if (reais <= 0 || cotacao <= 0) {
        document.getElementById("resultado").innerText =
            "Digite valores válidos!";
        return;
    }

    let dolar = reais / cotacao;

    document.getElementById("resultado").innerText =
        "Valor em Dólar: US$ " + dolar.toFixed(2);
}
