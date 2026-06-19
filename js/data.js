// ─── Utilitário ──────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── Perguntas do Quiz ───────────────────────────────────────────────────────
// Modelo: { id, category, difficulty, question, options[], correctIndex, explanation, source, reviewedAt }
const QUESTIONS = [
  {
    id: 'bim-001',
    category: 'Fundamentos BIM',
    difficulty: 'easy',
    question: 'O que significa a sigla BIM?',
    options: ['Building Information Modeling', 'Basic Infrastructure Management', 'Block Integration Method', 'Building Industry Methodology'],
    correctIndex: 0,
    explanation: 'BIM = Building Information Modeling — Modelagem da Informação da Construção, integrando geometria e dados ao longo de todo o ciclo de vida.',
    source: 'ISO 19650-1:2018',
    reviewedAt: '2026-06-19',
  },
  {
    id: 'bim-002',
    category: 'BIM 4D',
    difficulty: 'medium',
    question: 'A dimensão BIM 4D incorpora qual informação ao modelo 3D?',
    options: ['Custo e orçamento', 'Cronograma e tempo', 'Manutenção', 'Sustentabilidade'],
    correctIndex: 1,
    explanation: 'BIM 4D vincula o modelo geométrico ao cronograma construtivo, permitindo simular a sequência de montagem da planta de britagem.',
    source: 'AIA E203-2013',
    reviewedAt: '2026-06-19',
  },
  {
    id: 'bim-003',
    category: 'Clash Detection',
    difficulty: 'medium',
    question: 'O que é "Hard Clash" em sistemas de britagem?',
    options: ['Conflito de cronograma', 'Colisão física entre elementos sólidos', 'Incompatibilidade de normas', 'Falta de documentação'],
    correctIndex: 1,
    explanation: 'Hard Clash é a interferência geométrica real: dois objetos ocupando o mesmo espaço — ex: uma tubulação passando dentro de uma viga.',
    source: 'Autodesk Navisworks Manage 2024',
    reviewedAt: '2026-06-19',
  },
  {
    id: 'bim-004',
    category: 'Moldurização',
    difficulty: 'medium',
    question: 'Qual é o principal objetivo da moldurização (framing) no BIM?',
    options: ['Detalhar instalações elétricas', 'Criar o esqueleto de eixos, níveis e grids do modelo', 'Gerar relatórios de custo', 'Planejar a manutenção preventiva'],
    correctIndex: 1,
    explanation: 'A moldurização define a estrutura organizacional do modelo BIM: eixos (grids), níveis (stories) e zonas que coordenam todas as disciplinas.',
    source: 'Autodesk Revit 2024 — Project Setup Guide',
    reviewedAt: '2026-06-19',
  },
  {
    id: 'bim-005',
    category: 'LOD',
    difficulty: 'hard',
    question: 'Qual nível LOD é recomendado para fabricação de componentes em projetos de britagem?',
    options: ['LOD 100', 'LOD 200', 'LOD 300', 'LOD 400'],
    correctIndex: 3,
    explanation: 'LOD 400 inclui detalhes de fabricação: chumbadores, parafusos, placas de desgaste e caminhos de manutenção — nível adequado para montagem industrial.',
    source: 'BIMForum Level of Development Specification 2023',
    reviewedAt: '2026-06-19',
  },
  {
    id: 'bim-006',
    category: 'Construtibilidade',
    difficulty: 'easy',
    question: 'Construtibilidade é a análise do projeto sob qual perspectiva?',
    options: ['Do cliente final', 'De quem vai construir e montar', 'Do órgão regulador', 'Do fornecedor de equipamentos'],
    correctIndex: 1,
    explanation: 'Construtibilidade analisa o projeto pela ótica de quem executa a obra, identificando dificuldades de acesso, içamento, sequenciamento e modularização.',
    source: 'CII Publication 3-3 Constructability Concepts',
    reviewedAt: '2026-06-19',
  },
  {
    id: 'bim-007',
    category: 'BIM 5D',
    difficulty: 'medium',
    question: 'A dimensão BIM 5D é utilizada para:',
    options: ['Gerenciar documentos', 'Extrair quantitativos e controlar custos', 'Simular o cronograma de obras', 'Análise estrutural dinâmica'],
    correctIndex: 1,
    explanation: 'BIM 5D extrai automaticamente quantitativos de materiais (concreto, aço, parafusos) para alimentar orçamentos e medições com rastreabilidade total.',
    source: 'ISO 19650-1:2018',
    reviewedAt: '2026-06-19',
  },
  {
    id: 'bim-008',
    category: 'CDE',
    difficulty: 'easy',
    question: 'O que é o CDE em projetos BIM?',
    options: ['Controle de Documentos Eletrônicos', 'Common Data Environment — Ambiente de Dados Comum', 'Cadastro de Disciplinas de Engenharia', 'Centro de Dados Especializado'],
    correctIndex: 1,
    explanation: 'O CDE (Common Data Environment) é o repositório central onde todos os modelos, documentos e revisões são armazenados e compartilhados por todas as equipes.',
    source: 'ISO 19650-2:2018, seção 5.1',
    reviewedAt: '2026-06-19',
  },
  {
    id: 'bim-009',
    category: 'Britagem',
    difficulty: 'hard',
    question: 'Sistemas de britagem primária podem reduzir minérios com granulometria de até:',
    options: ['150 mm', '500 mm', '1.500 mm', '5.000 mm'],
    correctIndex: 2,
    explanation: 'Britadores primários (mandíbula ou giratório) processam fragmentos de até 1.500 mm, reduzindo-os para alimentação da etapa secundária.',
    source: 'SME Mineral Processing Handbook, Cap. 5',
    reviewedAt: '2026-06-19',
  },
  {
    id: 'bim-010',
    category: 'BIM 6D',
    difficulty: 'medium',
    question: 'A dimensão BIM 6D está relacionada a qual fase do empreendimento?',
    options: ['Projeto conceitual', 'Construção e montagem', 'Operação e manutenção', 'Demolição e desmonte'],
    correctIndex: 2,
    explanation: 'BIM 6D incorpora dados dos fabricantes (manuais, peças, ciclos de manutenção) ao modelo para alimentar o CMMS durante a vida operacional da planta.',
    source: 'ISO 19650-3:2020',
    reviewedAt: '2026-06-19',
  },
  {
    id: 'bim-011',
    category: 'Ferramentas',
    difficulty: 'easy',
    question: 'Qual software é amplamente utilizado para clash detection em projetos industriais de britagem?',
    options: ['AutoCAD 2D', 'Microsoft Project', 'Autodesk Navisworks', 'SAP PM'],
    correctIndex: 2,
    explanation: 'Navisworks federa modelos de múltiplas disciplinas e executa clash detection automatizado, gerando relatórios de interferência com severidade e localização.',
    source: 'Autodesk Navisworks Manage 2024 — User Guide',
    reviewedAt: '2026-06-19',
  },
  {
    id: 'bim-012',
    category: 'LOD As-Built',
    difficulty: 'medium',
    question: 'O modelo LOD 500 corresponde a qual condição do empreendimento?',
    options: ['Ante-projeto aprovado', 'Projeto executivo emitido', 'Modelo como construído (As-Built)', 'Simulação de processo'],
    correctIndex: 2,
    explanation: 'LOD 500 é o modelo as-built — atualizado com as condições reais encontradas em campo, entregue ao operador para referência em toda a vida útil.',
    source: 'BIMForum Level of Development Specification 2023',
    reviewedAt: '2026-06-19',
  },
];

// ─── Pares do Conectar Conceitos ─────────────────────────────────────────────
const MATCH_PAIRS = [
  { left: 'BIM 3D',            right: 'Modelo geométrico federado multi-disciplina' },
  { left: 'BIM 4D',            right: 'Vinculação ao cronograma construtivo' },
  { left: 'BIM 5D',            right: 'Quantitativos e controle de custos' },
  { left: 'BIM 6D',            right: 'Operação, manutenção e dados de fabricantes' },
  { left: 'LOD 400',           right: 'Nível de fabricação e montagem industrial' },
  { left: 'CDE',               right: 'Repositório central de modelos e documentos' },
  { left: 'Clash Detection',   right: 'Identificação de interferências entre disciplinas' },
  { left: 'Construtibilidade', right: 'Análise do projeto pela ótica de quem constrói' },
];

// ─── Etapas do Ordenar Fases ─────────────────────────────────────────────────
const ORDER_STEPS = [
  { id: 1, label: 'Levantamento topográfico e scan 3D do terreno (LiDAR)' },
  { id: 2, label: 'Moldurização — definição de grids, eixos e níveis BIM' },
  { id: 3, label: 'Modelagem da estrutura civil: fundações, lajes e aço' },
  { id: 4, label: 'Inserção de equipamentos e disciplinas (piping, E&I)' },
  { id: 5, label: 'Federação dos modelos e clash detection no CDE' },
  { id: 6, label: 'Análise de construtibilidade e simulação 4D' },
  { id: 7, label: 'Emissão de IFC e documentação para execução da obra' },
  { id: 8, label: 'Atualização do modelo para as-built (LOD 500) e entrega O&M' },
];
