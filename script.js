function gerarTicket() {
    const nomeRaw = document.getElementById('input-nome').value;

    // Validação: pelo menos 3 caracteres (sem contar espaços em branco)
    if (nomeRaw.trim().length < 3) {
        alert('O nome deve ter pelo menos 3 caracteres.');
        return;
    }

    // Formatação: apenas primeiro e último nome
    const nomeLimpo = nomeRaw.toUpperCase().trim();
    const partes = nomeLimpo.split(' ').filter(Boolean);
    const primeiroNome = partes[0];
    const ultimoNome = partes[partes.length - 1];
    const nomeFormatado = partes.length > 1 ? `${primeiroNome} ${ultimoNome}` : primeiroNome;

    // Datas
    const dataAtual = new Date();
    const diasPrazo = parseInt(document.getElementById('select-urgencia').value, 10);
    const dataPrazo = new Date(dataAtual);
    dataPrazo.setDate(dataAtual.getDate() + diasPrazo);

    // Exibir resultados
    document.getElementById('out-nome').innerText = nomeFormatado;
    document.getElementById('out-data').innerText = dataAtual.toLocaleDateString('pt-BR');
    document.getElementById('out-prazo').innerText = dataPrazo.toLocaleDateString('pt-BR');
    document.getElementById('ticket-resultado').style.display = 'block';
}
