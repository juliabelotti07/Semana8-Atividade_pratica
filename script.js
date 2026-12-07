// =====================================================
// Atividade Prática - Objetos e Arrays (JSON)
// Catálogo simples de filmes e séries
// =====================================================

// =====================================================
// B.1. DEFINIÇÃO DOS DADOS (JSON)
// =====================================================
const catalogo = [
  { "id": 1, "titulo": "O Senhor dos Anéis: A Sociedade do Anel", "tipo": "filme", "ano": 2001, "generos": ["fantasia", "aventura"], "nota": 9.2, "assistido": true },
  { "id": 2, "titulo": "Breaking Bad", "tipo": "serie", "ano": 2008, "generos": ["drama", "crime"], "nota": 9.5, "assistido": true },
  { "id": 3, "titulo": "Toy Story", "tipo": "filme", "ano": 1995, "generos": ["animação", "comédia", "aventura"], "nota": 8.3, "assistido": true },
  { "id": 4, "titulo": "Stranger Things", "tipo": "serie", "ano": 2016, "generos": ["ficção científica", "terror"], "nota": 8.7, "assistido": false },
  { "id": 5, "titulo": "Central do Brasil", "tipo": "filme", "ano": 1998, "generos": ["drama"], "nota": 8.0, "assistido": false },
  { "id": 6, "titulo": "The Office", "tipo": "serie", "ano": 2005, "generos": ["comédia"], "nota": 9.0, "assistido": true },
  { "id": 7, "titulo": "Divertida Mente", "tipo": "filme", "ano": 2015, "generos": ["animação", "família"], "nota": 8.1, "assistido": false },
  { "id": 8, "titulo": "Sintonia", "tipo": "serie", "ano": 2019, "generos": ["drama", "música"], "nota": 7.4, "assistido": false }
];

// =====================================================
// B.2. ACESSO E LEITURA DOS DADOS
// =====================================================
console.log("===== B.2. Acesso e leitura dos dados =====");
console.log(catalogo);

// Título do primeiro item (notação ponto)
console.log("Título do primeiro item:", catalogo[0].titulo);

// Ano do último item (notação colchetes)
console.log("Ano do último item:", catalogo[catalogo.length - 1]["ano"]);

// Segundo gênero do terceiro item (quando existir)
const terceiroItem = catalogo[2];
if (terceiroItem.generos[1] !== undefined) {
  console.log(`Segundo gênero do terceiro item (${terceiroItem.titulo}):`, terceiroItem.generos[1]);
} else {
  console.log(`O terceiro item (${terceiroItem.titulo}) não possui um segundo gênero.`);
}

// =====================================================
// B.3. ITERAÇÕES COM ITERATORS
// =====================================================

// ----- A) Listagem com forEach -----
console.log("===== A) Listagem de títulos (forEach) =====");
catalogo.forEach(item => {
  console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

// ----- B) Transformação com map -----
console.log("===== B) Títulos em caixa alta (map) =====");
const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());
console.log(titulosEmCaixaAlta);

// ----- C) Seleção com filter -----
console.log("===== C) Não assistidos (filter) =====");
const naoAssistidos = catalogo.filter(item => item.assistido === false);
console.log(`Existem ${naoAssistidos.length} itens não assistidos.`);

// ----- D) Busca com find -----
console.log("===== D) Primeiro item com nota >= 9 (find) =====");
const notaAlta = catalogo.find(item => item.nota >= 9);
if (notaAlta) {
  console.log(`Encontrado: ${notaAlta.titulo} - nota ${notaAlta.nota}`);
} else {
  console.log("Nenhum item com nota maior ou igual a 9 foi encontrado.");
}

// ----- E) Agregação com reduce -----
console.log("===== E) Médias das notas (reduce) =====");
const somaNotas = catalogo.reduce((soma, item) => soma + item.nota, 0);
const mediaGeral = somaNotas / catalogo.length;

const assistidos = catalogo.filter(item => item.assistido);
const somaAssistidos = assistidos.reduce((soma, item) => soma + item.nota, 0);
const mediaAssistidos = assistidos.length > 0 ? somaAssistidos / assistidos.length : 0;

console.log(`Média geral das notas: ${mediaGeral.toFixed(2)}`);
console.log(`Média das notas dos assistidos: ${mediaAssistidos.toFixed(2)}`);

// ----- F) Checagens com some e every -----
console.log("===== F) Checagens (some e every) =====");
const temAntesDe2000 = catalogo.some(item => item.ano < 2000);
const todosTemGenero = catalogo.every(item => item.generos.length >= 1);
console.log(`Existe algum item com ano anterior a 2000? ${temAntesDe2000 ? "Sim" : "Não"}`);
console.log(`Todos os itens têm pelo menos 1 gênero? ${todosTemGenero ? "Sim" : "Não"}`);

// =====================================================
// B.4. SAÍDA NA TELA (DOM SIMPLES)
// =====================================================
const totalFilmes = catalogo.filter(item => item.tipo === "filme").length;
const totalSeries = catalogo.filter(item => item.tipo === "serie").length;

// Ranking: cópia do array ordenada pela nota (maior para menor), pegando os 3 primeiros
const top3 = [...catalogo].sort((a, b) => b.nota - a.nota).slice(0, 3);
const rankingHtml = top3.map(item => `<li>${item.titulo} — nota ${item.nota}</li>`).join("");

const output = document.getElementById("output");
output.innerHTML = `
  <h2>Resumo do catálogo</h2>
  <p><strong>Total de itens no catálogo:</strong> ${catalogo.length}</p>
  <p><strong>Filmes:</strong> ${totalFilmes} | <strong>Séries:</strong> ${totalSeries}</p>
  <p><strong>Não assistidos:</strong> ${naoAssistidos.length}</p>
  <p><strong>Média geral de notas:</strong> ${mediaGeral.toFixed(2)}</p>
  <h3>Top 3 maiores notas</h3>
  <ol>${rankingHtml}</ol>
`;
