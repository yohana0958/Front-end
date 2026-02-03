function calcularIdade() {
    
    const campoNascimento = document.getElementById('nascimento');
    const campoAtual = document.getElementById('atual');
    const displayResultado = document.getElementById('resultado');

   
    const anoNascimento = parseInt(campoNascimento.value);
    const anoAtual = parseInt(campoAtual.value);

    
    if (isNaN(anoNascimento) || isNaN(anoAtual)) {
        displayResultado.innerText = "Por favor, preencha os dois anos.";
        return;
    }


    const idade = anoAtual - anoNascimento;

    displayResultado.innerText = `Você tem ou fará ${idade} anos neste ano.`;
}