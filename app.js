// Carregar e exibir dados do dashboard
async function carregarDados() {
    try {
        const response = await fetch('dashboard_data_novembro.json');
        const data = await response.json();
        
        exibirKPIs(data.kpis, data.projecoes);
        exibirRankings(data.rankings);
        exibirSetores(data.rankings.top_setores, data.kpis.total_horas);
        exibirUltimaAtualizacao();
        
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
        alert('Erro ao carregar os dados do dashboard. Verifique se o arquivo JSON está presente.');
    }
}

function exibirKPIs(kpis, projecoes) {
    // KPIs de custo por tipo
    document.getElementById('custo-50').textContent = formatarMoeda(projecoes.custo_50_percent);
    document.getElementById('custo-70').textContent = formatarMoeda(projecoes.custo_70_percent);
    document.getElementById('custo-100').textContent = formatarMoeda(projecoes.custo_100_percent);
    
    // KPIs principais
    document.getElementById('custo-total').textContent = formatarMoeda(kpis.total_custo);
    document.getElementById('qtd-colaboradores').textContent = `${kpis.qtd_colaboradores} colaboradores`;
    document.getElementById('total-horas').textContent = `${formatarNumero(kpis.total_horas)}h`;
    document.getElementById('media-horas').textContent = `${formatarNumero(kpis.media_horas)}h`;
    document.getElementById('percentual-folha').textContent = `${formatarNumero(kpis.percentual_folha)}%`;
    document.getElementById('total-folha').textContent = `Total folha: ${formatarMoeda(kpis.folha_total)}`;
}

function exibirRankings(rankings) {
    // Top 10 Colaboradores
    const colaboradoresHTML = rankings.top_colaboradores.map((col, index) => `
        <div class="ranking-item">
            <div class="ranking-position">${index + 1}</div>
            <div class="ranking-info">
                <div class="ranking-name">${col.NOME}</div>
                <div class="ranking-details">${col.CARGO} • ${col.SETOR}</div>
            </div>
            <div class="ranking-stats">
                <div class="ranking-hours">${formatarNumero(col.Total_Horas_Extras)}h</div>
                <div class="ranking-cost">${formatarMoeda(col.Custo_Total_Extras)}</div>
            </div>
        </div>
    `).join('');
    document.getElementById('top-colaboradores').innerHTML = colaboradoresHTML;
    
    // Top 10 Cargos
    const cargosHTML = rankings.top_cargos.map((cargo, index) => `
        <div class="ranking-item">
            <div class="ranking-position">${index + 1}</div>
            <div class="ranking-info">
                <div class="ranking-name">${cargo.cargo}</div>
                <div class="ranking-details">${cargo.qtd} colaboradores</div>
            </div>
            <div class="ranking-stats">
                <div class="ranking-hours">${formatarNumero(cargo.horas)}h</div>
                <div class="ranking-cost">${formatarMoeda(cargo.custo)}</div>
            </div>
        </div>
    `).join('');
    document.getElementById('top-cargos').innerHTML = cargosHTML;
}

function exibirSetores(setores, totalHoras) {
    const setoresHTML = setores.map(setor => {
        const percentual = ((setor.horas || 0) / totalHoras) * 100;
        return `
            <div class="setor-item">
                <div class="setor-header">
                    <div class="setor-info">
                        <h4>${setor.setor}</h4>
                        <p>${setor.qtd} colaboradores</p>
                    </div>
                    <div class="setor-stats">
                        <div class="setor-hours">${formatarNumero(setor.horas || 0)}h</div>
                        <div class="setor-cost">${formatarMoeda(setor.custo || 0)}</div>
                    </div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percentual}%"></div>
                </div>
            </div>
        `;
    }).join('');
    document.getElementById('setores-list').innerHTML = setoresHTML;
}

function exibirUltimaAtualizacao() {
    const agora = new Date();
    const dataFormatada = agora.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('ultima-atualizacao').textContent = dataFormatada;
}

function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(valor);
}

function formatarNumero(valor) {
    return new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(valor);
}

// Carregar dados ao iniciar
document.addEventListener('DOMContentLoaded', carregarDados);
