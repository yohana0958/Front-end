function calcularCursos() {
    
    const natureza = Number(document.getElementById("natureza").value);
    const humanas = Number(document.getElementById("humanas").value);
    const linguagens = Number(document.getElementById("linguagens").value);
    const matematica = Number(document.getElementById("matematica").value);
    const redacao = Number(document.getElementById("redacao").value);

    if (
        natureza === 0 || humanas === 0 || linguagens === 0 ||
        matematica === 0 || redacao === 0
    ) {
        alert("Preencha todas as notas!");
        return;
    }
    const media = (natureza + humanas + linguagens + matematica + redacao) / 5;

    let cursos = "";

    if (media >= 750) {
        cursos = "Medicina, Direito, Engenharia, Odontologia";
    } else if (media >= 650) {
        cursos = "Enfermagem, Administração, Psicologia";
    } else if (media >= 550) {
        cursos = "Pedagogia, História, Letras";
    } else {
        cursos = "Cursos técnicos ou licenciaturas com nota de corte menor";
    }
    alert(
        `Sua média foi: ${media.toFixed(2)}\n\n` +
        `Cursos disponíveis:\n${cursos}`
    );
}
