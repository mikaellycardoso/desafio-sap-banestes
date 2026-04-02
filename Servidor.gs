/**
 * SAP - BANESTES
 * Sistema de Acompanhamento de Processos
 */

// Inicializa e renderiza a interface web
function doGet() {
  return HtmlService.createTemplateFromFile('Cliente')
    .evaluate()
    .setTitle('SAP - Banestes')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
// Permite importar arquivos secundários no HTML
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
// Busca processos e faz o cruzamento relacional (Join) com as outras abas
function buscarProcessos() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const processosRaw = getDadosAba(ss, 'Processos');
    const clientes = getDadosAba(ss, 'Clientes');
    const produtos = getDadosAba(ss, 'Produtos');
    const unidades = getDadosAba(ss, 'Unidades');

    return processosRaw.map(p => {
      const cliente = clientes.find(c => String(c.ID_Cliente) === String(p.ID_Cliente));
      const produto = produtos.find(prod => String(prod.ID_Produto) === String(p.ID_Produto));
      const unidade = unidades.find(u => String(u.ID_Unidade) === String(p.ID_Unidade));

      const formatarData = (d) => {
        if (!d) return "---";
        try {
          return Utilities.formatDate(new Date(d), "GMT-3", "dd/MM/yyyy HH:mm");
        } catch (e) { return String(d); }
      };
      // Sanitiza formatação BRL para cálculo numérico
      let valor = 0;
      if (typeof p.Valor_Contrato === 'number') {
        valor = p.Valor_Contrato; 
      } else {
        let textoLimpo = String(p.Valor_Contrato || "0").replace(/[R$\s\.]/g, '').replace(',', '.');
        valor = parseFloat(textoLimpo) || 0;
      }

      return {
        id: String(p.ID_Processo || ""),
        idCliente: String(p.ID_Cliente || ""),
        idProduto: String(p.ID_Produto || ""),
        idUnidade: String(p.ID_Unidade || ""),
        idContrato: String(p.ID_Contrato || ""),
        clienteNome: cliente ? String(cliente.Nome_Cliente) : "Não encontrado",
        produtoNome: produto ? String(produto.Nome_Produto) : "Não encontrado",
        unidadeNome: unidade ? String(unidade.Nome_Agencia) : "Não encontrado",
        valor: valor,
        tipoGarantia: String(p.Tipo_Garantia || "Nenhuma"),
        status: String(p.Status || "Iniciado"),
        eViavel: valor >= 15000,
        prioridadeAlta: ["Carro", "Moto", "Imóvel", "Equipamento"].includes(p.Tipo_Garantia),
        dataCriacao: formatarData(p.Data_Criacao),
        dataAtualizacao: formatarData(p.Data_Atualizacao || p.Data_Criacao)
      };
    });
  } catch (e) {
    throw new Error(e.message);
  }
}
// Lê os dados brutos da aba e os converte em um array de objetos
function getDadosAba(ss, nome) {
  const aba = ss.getSheetByName(nome);
  if (!aba) return [];
  const valores = aba.getDataRange().getValues();
  if (valores.length <= 1) return [];
  const cabecalhos = valores.shift().map(c => String(c).trim());
  return valores.filter(r => r[0] !== "").map(linha => {
    let obj = {};
    cabecalhos.forEach((c, i) => obj[c] = linha[i]);
    return obj;
  });
}
// Cria um novo registro (se ID for vazio) ou atualiza um existente
function salvarProcesso(proc) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const aba = ss.getSheetByName('Processos');
  const agora = new Date();

  if (proc.id === '') {

    const ultimaLinha = aba.getLastRow();
    const novoId = 'PROCESSO_' + ultimaLinha;

    const contratoFinal = proc.idContrato || '';

    aba.appendRow([
      novoId,
      proc.idCliente,    // Coluna B
      proc.idProduto,    // Coluna C
      proc.idUnidade,    // Coluna D
      contratoFinal,     // Coluna E 
      proc.valor,        // Coluna F 
      proc.tipoGarantia, // Coluna G
      proc.status,       // Coluna H
      agora,             // Coluna I 
      agora              // Coluna J 
    ]);

    return "OK";
  } else {
    const dados = aba.getDataRange().getValues();

    for (let i = 1; i < dados.length; i++) {
      if (String(dados[i][0]) === String(proc.id)) {

        aba.getRange(i + 1, 1, 1, 10).setValues([[
          proc.id,
          proc.idCliente,
          proc.idProduto,
          proc.idUnidade,
          proc.idContrato,
          proc.valor,
          proc.tipoGarantia,
          proc.status,
          dados[i][8],
          agora
        ]]);

        return "OK";
      }
    }
  }
}
// Localiza o processo pelo ID e exclui a linha inteira
function excluirProcesso(id) {
  const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Processos');
  const dados = aba.getDataRange().getValues();
  for (let i = 1; i < dados.length; i++) {
    if (String(dados[i][0]) === String(id)) {
      aba.deleteRow(i + 1);
      return "OK";
    }
  }
}
