function calcularArea() {
    let base = Number(document.getElementById("base").value);
    let altura = Number(document.getElementById("altura").value);

    if (base <= 0 || altura <= 0) {
        document.getElementById("resultado").innerText =
            "Digite valores válidos!";
        return;
    }

    let area = base * altura;

    document.getElementById("resultado").innerText =
        "A área do retângulo é: " + area;
}
