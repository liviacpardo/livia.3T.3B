const url='https://raw.githubusercontent.com/timreis/api/refs/heads/main/livia.json'

async function vizualizarInformacoesGlobais() {
    const res = await fetch(url)
    const dados = await res.json()

    const paragrafo = document.createElement('p')
    paragrafo.classList.add('graficos-container__texto')
    paragrafo.innerHTML = `As três músicas mais tocadas em Novembro foram: Em primeiro lugar temos Pós com <span>${dados.Pos}</span> milhões de views. Em segundo lugar é Postinho de Gasolina com <span>${dados.Postinho_de_Gasolina}</span> milhões e em terceiro temos o Flash com <span>${dados.Flash}</span> milhões.`
    const container = document.getElementById('graficos-container')
    container.appendChild(paragrafo);
}

vizualizarInformacoesGlobais()