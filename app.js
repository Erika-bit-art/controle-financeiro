const dadosSalvos = localStorage.getItem('despesas');
let despesas = [];

try {
    if (dadosSalvos && dadosSalvos !== "[object Object]") {
        despesas = JSON.parse(dadosSalvos);
    }
} catch (e) {
    console.error("Erro ao ler localStorage, reiniciando lista:", e);
    despesas = [];
}


const salvarDados = () => {
    localStorage.setItem('despesas', JSON.stringify(despesas));
};

const adicionarDespesa = () => {

    const descricao =
        document.querySelector("#descricao").value.trim();

    const valor =
        Number(document.querySelector("#valor").value);

    const categoria = 
        document.querySelector("#categoria").value;



    
    if (!descricao || isNaN(valor) || valor <= 0) {
        alert("Informe dados válidos.");
        return;
    }

    despesas.push({
        id: Date.now(),
        descricao,
        valor,
        categoria
    });

    salvarDados();
    atualizarTela();
}

const atualizarTela = () => {

    listarDespesas();

    calcularEstatisticas();

    gerarGrafico();
}

const listarDespesas = () => {

    const div =
        document.querySelector("#lista");

    div.innerHTML =
        despesas.map(d => `
            <div class="item">
                ${d.descricao} -
                R$ ${d.valor.toFixed(2)}
                <span class="badge" style="background: #a1bdc3; padding: 1px 4px; border-radius: 3px; font-size: 0.7rem;">
                ${d.categoria}
                </span>
                <button class="btn-remover" data-id="${d.id}" style="background: red; width: auto; padding: 4px 7px;">X</button>
            </div>
        `).join("");
}

document.querySelector("#lista").addEventListener("click", (event) => {
    if (event.target.classList.contains("btn-remover")) {
        const id = Number(event.target.getAttribute("data-id"));
        removerDespesa(id);
    }
});






const calcularEstatisticas = () => {

    const divEst = document.querySelector("#estatisticas");
    
    divEst.innerHTML = "";

    if (despesas.length === 0) {
        divEst.innerHTML = "<p>Nenhuma despesa cadastrada.</p>";
        return;
    }

    const valores = despesas.map(d => d.valor);
    const total = valores.reduce((acc, v) => acc + v, 0);
    const valorOrcamento = Number(document.querySelector("#orcamento").value) || 0;
    const saldoRestante = valorOrcamento - total;
    const corSaldo = saldoRestante >= 0 ? "green" : "red";
    const media = total / despesas.length;
    const maior = Math.max(...valores);
    const menor = Math.min(...valores);
    const acima100 = valores.filter(v => v > 100).length;

    const percentuais = despesas.map(d => `
        ${d.descricao} → ${(d.valor / total * 100).toFixed(1)}%
    `).join("<br>");

    divEst.innerHTML = `
        <h2>📊 Estatísticas</h2>
        <p>Total: R$ ${total.toFixed(2)}</p>
        <p>Saldo Restante: <span style="color: ${corSaldo}">R$ ${saldoRestante.toFixed(2)}</span></p>
        <p>Média: R$ ${media.toFixed(2)}</p>
        <p>Maior gasto: R$ ${maior.toFixed(2)}</p>
        <p>Menor gasto: R$ ${menor.toFixed(2)}</p>
        <p>Gastos acima de R$100: ${acima100}</p>
        <h3>Percentuais</h3>
        ${percentuais}
    `;
}

document
    .querySelector("#btnAdicionar")
    .onclick = adicionarDespesa;


const removerDespesa = (id) =>{

    despesas = despesas.filter(d => d.id !== id);

    salvarDados();
    atualizarTela();

}

const ordenarDespesas = () => {
    despesas.sort((a, b) => b.valor - a.valor);
    
    atualizarTela();
}

document.querySelector("#btnOrdenar").onclick = ordenarDespesas;


let meuGrafico; 

const gerarGrafico = () => {
    const ctx = document.querySelector("#graficoDespesas").getContext('2d');
    
    if (meuGrafico) meuGrafico.destroy(); 

    meuGrafico = new Chart(ctx, {
        type: 'pie', 
        data: {
            labels: despesas.map(d => d.descricao),
            datasets: [{
                label: 'R$',
                data: despesas.map(d => d.valor),
                backgroundColor: ['red', 'blue', 'green', 'yellow', 'purple', 'orange']
            }]
        }
    });
};





atualizarTela();