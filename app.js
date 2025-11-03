// Dados globais
let dadosOriginais = null;
let dadosFiltrados = null;

// Carregar e exibir dados do dashboard
async function carregarDados() {
    try {
        const response = await fetch('dashboard_data_novembro.json');
        const data = await response.json();
        
        dadosOriginais = data;
        dadosFiltrados = data;
        
        popularFiltros(data.dados);
        exibirDados(data);
        
        // Adicionar event listeners aos filtros
        document.getElementById('filtro-setor').addEventListener('change', aplicarFiltros);
        document.getElementById('filtro-cargo').addEventListener('change', aplicarFiltros);
        document.getElementById('filtro-tipo').addEventListener('change', aplicarFiltros);
        
    } catch (error) {
        console.error('Erro ao carregar dados:', error);
        alert('Erro ao carregar os dados do dashboard. Verifique se o arquivo JSON está presente.');
    }
}

function popularFiltros(dados) {
    // Popular filtro de setores
    const setores = [...new Set(dados.map(d => d.SETOR))].sort();
    const selectSetor = document.getElementById('filtro-setor');
    setores.forEach(setor => {
        const option = document.createElement('option');
        option.value = setor;
        option.textContent = setor;
        selectSetor.appendChild(option);
    });
    
    // Popular filtro de cargos
    const cargos = [...new Set(dados.map(d => d.CARGO))].sort();
    const selectCargo = document.getElementById('filtro-cargo');
    cargos.forEach(cargo => {
        const option = document.createElement('option');
        option.value = cargo;
        option.textContent = cargo;
        selectCargo.appendChild(option);
    });
}

function aplicarFiltros() {
    const setorSelecionado = document.getElementById('filtro-setor').value;
    const cargoSelecionado = document.getElementById('filtro-cargo').value;
    const tipoSelecionado = document.getElementById('filtro-tipo').value;
    
    let dadosFiltrados = dadosOriginais.dados;
    
    // Filtrar por setor
    if (setorSelecionado) {
        dadosFiltrados = dadosFiltrados.filter(d => d.SETOR === setorSelecionado);
    }
    
    // Filtrar por cargo
    if (cargoSelecionado) {
        dadosFiltrados = dadosFiltrados.filter(d => d.CARGO === cargoSelecionado);
    }
    
    // Filtrar por tipo de hora extra
    if (tipoSelecionado) {
        dadosFiltrados = dadosFiltrados.filter(d => {
            const campo = `Ex${tipoSelecionado}%_horas`;
            return d[campo] > 0;
        });
    }
    
    // Recalcular KPIs e rankings
    const dadosRecalculados = recalcularDados(dadosFiltrados);
    exibirDados(dadosRecalculados);
}

function limparFiltros() {
    document.getElementById('filtro-setor').value = '';
    document.getElementById('filtro-cargo').value = '';
    document.getElementById('filtro-tipo').value = '';
    exibirDados(dadosOriginais);
}

function recalcularDados(dados) {
    // Calcular KPIs
    const totalHoras = dados.reduce((sum, d) => sum + (d.Total_Horas_Extras || 0), 0);
    const totalCusto = dados.reduce((sum, d) => sum + (d.Custo_Total_Extras || 0), 0);
    const folhaTotal = dados.reduce((sum, d) => sum + (d.salario_base || 0), 0);
    
    const horas50 = dados.reduce((sum, d) => sum + (d['Ex50%_horas'] || 0), 0);
    const horas70 = dados.reduce((sum, d) => sum + (d['Ex70%_horas'] || 0), 0);
    const horas100 = dados.reduce((sum, d) => sum + (d['Ex100%_horas'] || 0), 0);
    
    const custo50 = dados.reduce((sum, d) => sum + (d.Custo_Ex50 || 0), 0);
    const custo70 = dados.reduce((sum, d) => sum + (d.Custo_Ex70 || 0), 0);
    const custo100 = dados.reduce((sum, d) => sum + (d.Custo_Ex100 || 0), 0);
    
    const kpis = {
        qtd_colaboradores: dados.length,
        total_horas: totalHoras,
        total_custo: totalCusto,
        media_horas: dados.length > 0 ? totalHoras / dados.length : 0,
        folha_total: folhaTotal,
        percentual_folha: folhaTotal > 0 ? (totalCusto / folhaTotal) * 100 : 0
    };
    
    const projecoes = {
        horas_50_percent: horas50,
        horas_70_percent: horas70,
        horas_100_percent: horas100,
        custo_50_percent: custo50,
        custo_70_percent: custo70,
        custo_100_percent: custo100
    };
    
    // Top 10 colaboradores
    const topColaboradores = [...dados]
        .sort((a, b) => (b.Total_Horas_Extras || 0) - (a.Total_Horas_Extras || 0))
        .slice(0, 10);
    
    // Top 10 cargos
    const cargosMap = {};
    dados.forEach(d => {
        if (!cargosMap[d.CARGO]) {
            cargosMap[d.CARGO] = { cargo: d.CARGO, horas: 0, custo: 0, qtd: 0 };
        }
        cargosMap[d.CARGO].horas += d.Total_Horas_Extras || 0;
        cargosMap[d.CARGO].custo += d.Custo_Total_Extras || 0;
        cargosMap[d.CARGO].qtd += 1;
    });
    const topCargos = Object.values(cargosMap)
        .sort((a, b) => b.horas - a.horas)
        .slice(0, 10);
    
    // Top setores
    const setoresMap = {};
    dados.forEach(d => {
        if (!setoresMap[d.SETOR]) {
            setoresMap[d.SETOR] = { setor: d.SETOR, horas: 0, custo: 0, qtd: 0 };
        }
        setoresMap[d.SETOR].horas += d.Total_Horas_Extras || 0;
        setoresMap[d.SETOR].custo += d.Custo_Total_Extras || 0;
        setoresMap[d.SETOR].qtd += 1;
    });
    const topSetores = Object.values(setoresMap)
        .sort((a, b) => b.horas - a.horas);
    
    return {
        kpis,
        projecoes,
        rankings: {
            top_colaboradores: topColaboradores,
            top_cargos: topCargos,
            top_setores: topSetores
        },
        dados
    };
}

function exibirDados(data) {
    exibirKPIs(data.kpis, data.projecoes);
    exibirDistribuicaoPorTipo(data.projecoes, data.kpis.total_horas);
    exibirRankings(data.rankings);
    exibirSetores(data.rankings.top_setores, data.kpis.total_horas);
    exibirUltimaAtualizacao();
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

function exibirDistribuicaoPorTipo(projecoes, totalHoras) {
    // Calcular horas por tipo
    const horas50 = projecoes.horas_50_percent || 0;
    const horas70 = projecoes.horas_70_percent || 0;
    const horas100 = projecoes.horas_100_percent || 0;
    
    // Calcular percentuais
    const perc50 = totalHoras > 0 ? ((horas50 / totalHoras) * 100).toFixed(1) : 0;
    const perc70 = totalHoras > 0 ? ((horas70 / totalHoras) * 100).toFixed(1) : 0;
    const perc100 = totalHoras > 0 ? ((horas100 / totalHoras) * 100).toFixed(1) : 0;
    
    // Atualizar 50%
    document.getElementById('horas-50').textContent = `${formatarNumero(horas50)}h`;
    document.getElementById('custo-dist-50').textContent = formatarMoeda(projecoes.custo_50_percent || 0);
    document.getElementById('perc-horas-50').textContent = `${perc50}%`;
    document.getElementById('bar-50').style.width = `${perc50}%`;
    
    // Atualizar 70%
    document.getElementById('horas-70').textContent = `${formatarNumero(horas70)}h`;
    document.getElementById('custo-dist-70').textContent = formatarMoeda(projecoes.custo_70_percent || 0);
    document.getElementById('perc-horas-70').textContent = `${perc70}%`;
    document.getElementById('bar-70').style.width = `${perc70}%`;
    
    // Atualizar 100%
    document.getElementById('horas-100').textContent = `${formatarNumero(horas100)}h`;
    document.getElementById('custo-dist-100').textContent = formatarMoeda(projecoes.custo_100_percent || 0);
    document.getElementById('perc-horas-100').textContent = `${perc100}%`;
    document.getElementById('bar-100').style.width = `${perc100}%`;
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
        const percentual = totalHoras > 0 ? ((setor.horas || 0) / totalHoras) * 100 : 0;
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
