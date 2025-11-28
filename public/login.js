// array - colecao de dados 
const bairros = [
      "Aberta dos Morros",
      "Agronomia",
      "Anchieta",
      "Arquipélago",
      "Auxiliadora",
      "Azenha",
      "Bela Vista",
      "Belém Novo",
      "Belém Velho",
      "Boa Vista",
      "Boa Vista do Sul",
      "Bom Fim",
      "Bom Jesus",
      "Camaquã",
      "Campo Novo",
      "Cascata",
      "Cavalhada",
      "Centro Histórico",
      "Chácara das Pedras",
      "Chapéu do Sol",
      "Cidade Baixa",
      "Coronel Aparício Borges",
      "Costa e Silva",
      "Cristal",
      "Cristo Redentor",
      "Espírito Santo",
      "Extrema",
      "Farrapos",
      "Farroupilha",
      "Floresta",
      "Glória",
      "Guarujá",
      "Higienópolis",
      "Hípica",
      "Humaitá",
      "Independência",
      "Ipanema",
      "Jardim Botânico",
      "Jardim Carvalho",
      "Jardim Dona Leopoldina",
      "Jardim Europa",
      "Jardim Floresta",
      "Jardim Isabel",
      "Jardim Itu",
      "Jardim Lindóia",
      "Jardim do Salso",
      "Jardim Sabará",
      "Jardim São Pedro",
      "Lageado",
      "Lami",
      "Lomba do Pinheiro",
      "Mário Quintana",
      "Medianeira",
      "Menino Deus",
      "Moinhos de Vento",
      "Mont’Serrat",
      "Morro Santana",
      "Navegantes",
      "Nonoai",
      "Parque Santa Fé",
      "Partenon",
      "Passo d’Areia",
      "Passo das Pedras",
      "Pedra Redonda",
      "Petrópolis",
      "Pitinga",
      "Ponta Grossa",
      "Praia de Belas",
      "Restinga",
      "Rio Branco",
      "Rubem Berta",
      "Santa Cecília",
      "Santa Maria Goretti",
      "Santa Rosa de Lima",
      "Santa Tereza",
      "Santana",
      "Santo Antônio",
      "São Caetano",
      "São Geraldo",
      "São João",
      "São Sebastião",
      "Sarandi",
      "Serraria",
      "Sétimo Céu",
      "Teresópolis",
      "Três Figueiras",
      "Tristeza",
      "Vila Assunção",
      "Vila Conceição",
      "Vila Ipiranga",
      "Vila Jardim",
      "Vila João Pessoa",
      "Vila Nova",
      "Vila São José"
    ];


    function preencherSelectBairros(selectElementId) {
      // seleciona o elemento
      const selectEl = document.getElementById(selectElementId);
      // verificacao do elemento 
      if (!selectEl) {
        console.warn(`Elemento <select> com id="${selectElementId}" não encontrado.`);
        return;
      }
      // criando o option de selecao
      selectEl.innerHTML = '<option value="">-- selecione --</option>';
      // preenche os dados do bairro 
      bairros.forEach(bairro => {
        const opt = document.createElement('option');
        opt.value = bairro;
        opt.textContent = bairro;
        selectEl.appendChild(opt);
      });
    }

// INICIALIZACAO do conteudo
    document.addEventListener('DOMContentLoaded', () => {
        // executa a funcao de preencher os bairros
      preencherSelectBairros('bairro');
    });
