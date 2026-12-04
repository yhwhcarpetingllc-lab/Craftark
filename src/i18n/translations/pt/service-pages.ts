import type { Translation } from "@/content";

// Textos que se repetem em todas as páginas de serviço
const flooring = "Pisos · NJ · NY · PA";
const renovation = "Reformas · NJ · NY · PA";
const free = { value: "Grátis", label: "Orçamento por escrito" };
const fitIntro = "Preferimos recomendar a solução certa a vender a errada. Veja como saber.";
const yesTitle = "Você vai adorar se…";
const noTitle = "Talvez não se…";
const benefitsIntro = "O que você ganha com o material, e com a instalação feita do jeito certo.";
const includedTitle = "Tudo o que o seu\nprojeto precisa.";
const included = (job: string) => `Todo trabalho de ${job} segue o mesmo padrão, descrito no seu orçamento por escrito antes de começar.`;
const quickPrice =
  "Já tem o material? Escolha Só instalação e Pessoa física, informe a metragem em pés² e veja o seu preço inicial na hora. Projetos comerciais e de fornecimento e instalação recebem orçamento por escrito.";
const priced = (service: string) =>
  `${service} depende do estado, da paginação e do acabamento escolhidos, por isso orçamos por escrito depois de uma medição grátis.`;
const pricedTitle = "Preço depois de\nver o espaço.";
const stepsIntro = "Quatro etapas, da primeira visita à vistoria final.";
const steps = (project: string) => [
  { title: "Avaliar", text: `Visitamos, medimos e verificamos o piso existente e o contrapiso antes de recomendar o seu projeto de ${project}.` },
  { title: "Definir", text: "Um orçamento por escrito com escopo, materiais, preparação e datas estimadas. Material e mão de obra detalhados." },
  { title: "Instalar", text: "Preparação e instalação conforme o fabricante, com avisos quando algo precisa da sua atenção." },
  { title: "Verificar", text: "Inspeção, limpeza, fotos de antes e depois e uma vistoria final com você." },
];
const finalText = "Envie o espaço, algumas fotos e o seu prazo. Voltamos com um orçamento claro e por escrito.";

// Descrições curtas reutilizadas em "Serviços relacionados"
const rel = {
  hardwood: "Madeira maciça e engenheirada instalada sobre um contrapiso bem preparado, com transições limpas e acabamento caprichado.",
  lvp: "O visual da madeira ou da pedra natural com o desempenho prático que espaços movimentados precisam.",
  tile: "Cerâmica e porcelanato instalados sobre uma base bem preparada, com juntas uniformes, paginação alinhada e acabamento caprichado.",
  carpet: "Pisos confortáveis e silenciosos ajustados às medidas do cômodo, com emendas bem posicionadas, a manta certa e transições limpas.",
  carpetTile: "Placas de carpete modulares para escritórios, imóveis multifamiliares e espaços comerciais.",
  epoxy: "Sistemas de epóxi sem emendas para garagens, porões e espaços comerciais e de serviço adequados.",
  commercial: "Instalação, troca e reparo para escritórios, lojas, imóveis multifamiliares e outros projetos comerciais.",
  stairs: "Instalação ou melhoria de escadas e corrimãos, da escolha do material ao encaixe e acabamento cuidadosos.",
  sanding: "Recupere madeira gasta, riscada ou opaca sem trocar o piso.",
  room: "Melhorias internas que podem incluir pisos, superfícies, rodapés e outros acabamentos, coordenadas em um só escopo definido.",
  bathroom: "Revestimentos, pisos e acabamentos coordenados para um banheiro confortável, funcional e fácil de limpar.",
};

const servicePages: Translation["servicePages"] = {
  "hardwood-flooring": {
    eyebrow: flooring,
    title: [{ text: "Instalação de\npisos de madeira " }, { text: "com\npersonalidade duradoura." }],
    lede: "Madeira maciça e engenheirada instalada sobre um contrapiso bem preparado, com transições limpas e acabamento caprichado. Aconchego que valoriza sua casa ou imóvel, instalado para durar.",
    stats: [{ value: "Maciça e engenheirada", label: "Instalamos as duas" }, free, { value: "2 formas", label: "Só instalação, ou fornecimento e instalação" }],
    overview: {
      title: "Madeira de verdade,\ninstalada do jeito certo.",
      lead: "A madeira é um dos poucos pisos que melhoram com o tempo. Traz aconchego e personalidade, pode ser lixada e restaurada em vez de trocada, e compradores e inquilinos reconhecem o seu valor. Isso só vale quando ela é instalada corretamente.",
      body: "A maioria dos problemas da madeira, como frestas, empenamento ou rangidos, começa antes da primeira régua ser colocada. Por isso toda instalação começa com a verificação do contrapiso, o cuidado com a umidade e um plano de paginação, e termina com transições limpas, rodapés e uma vistoria com você.",
    },
    price: { title: pricedTitle, text: priced("O piso de madeira") },
    fit: {
      title: "Quando o piso\nde madeira\nfaz sentido.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Você quer um piso que valorize o imóvel a longo prazo",
        "Você pretende ficar, vender ou alugar por um valor maior",
        "O espaço é sala, quarto, sala de jantar ou corredor",
        "Você gosta da ideia de restaurar no futuro em vez de trocar",
      ],
      noTitle,
      no: [{ text: "A área fica molhada, como um banheiro completo ou lavanderia" }, { text: "Você precisa da máxima resistência a riscos com orçamento apertado" }],
    },
    benefits: {
      title: "Por que os clientes\nescolhem madeira.",
      intro: benefitsIntro,
      items: [
        { title: "Visual atemporal", text: "Veios e tons naturais que combinam com ambientes clássicos e modernos." },
        { title: "Pode ser restaurada", text: "A madeira maciça e muitos pisos engenheirados podem ser lixados e restaurados ao longo dos anos." },
        { title: "Valoriza o imóvel", text: "Um diferencial que compradores e inquilinos procuram." },
        { title: "Maciça ou engenheirada", text: "A engenheirada se adapta a mais contrapisos e condições." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("piso de madeira"),
      items: [
        { title: "Medições e plano de paginação", text: "Direção das réguas, linha de início e transições planejadas antes de começar." },
        { title: "Remoção do piso antigo", text: "Retirado e levado embora quando faz parte do escopo." },
        { title: "Verificação e preparação do contrapiso", text: "Nivelamento e condições corrigidos para o piso ficar firme e silencioso." },
        { title: "Instalação conforme o fabricante", text: "Pregada, colada ou flutuante, conforme o produto." },
        { title: "Rodapés, transições e vistoria", text: "Acabamento limpo, limpeza e fotos de antes e depois." },
      ],
    },
    stepsIntro,
    steps: steps("piso de madeira"),
    faq: [
      {
        q: "Madeira maciça ou engenheirada: qual escolher?",
        a: "A madeira maciça pode ser restaurada mais vezes; a engenheirada é mais estável e funciona sobre mais tipos de contrapiso. Recomendamos uma conforme o seu espaço e o seu contrapiso.",
      },
      { q: "Vocês instalam madeira em porão?" },
      { q: "Quanto tempo leva a instalação de madeira?" },
      { q: "Posso fornecer minha própria madeira?" },
    ],
    related: { title: "Costuma combinar com\npiso de madeira.", items: [{ text: rel.sanding }, { text: rel.stairs }, { text: rel.lvp }] },
    final: { title: "Pronto para começar\no seu projeto de\npiso de madeira?", text: finalText },
  },

  "luxury-vinyl-plank": {
    eyebrow: flooring,
    title: [{ text: "Instalação de\nvinil de luxo " }, { text: "feito para\no dia a dia." }],
    lede: "O visual da madeira ou da pedra natural com o desempenho prático que espaços movimentados precisam. Instalado com atenção à paginação, ao contrapiso e às transições, para ficar bonito e continuar assim.",
    stats: [{ value: "Casas e aluguéis", label: "Residencial e multifamiliar" }, free, { value: "Rápido", label: "Ideal para troca de inquilinos" }],
    overview: {
      title: "O visual da madeira.\nA praticidade do vinil.",
      lead: "O vinil de luxo (LVP) é um dos pisos mais pedidos por um motivo: parece madeira de verdade, é confortável ao pisar e aguenta crianças, pets e inquilinos melhor que a maioria dos materiais. Muitos produtos são resistentes à água ou à prova d'água, conforme a linha escolhida.",
      body: "A diferença entre um piso LVP que dura e um que se solta está na instalação. Verificamos o nivelamento do contrapiso, planejamos a paginação para emendas e pontas parecerem naturais, deixamos as folgas de dilatação certas e terminamos com transições limpas entre os cômodos.",
    },
    price: { title: "Veja o preço da\nsua instalação de LVP\nem 30 segundos.", text: quickPrice },
    fit: {
      title: "Quando o vinil\nde luxo faz sentido.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Você quer visual de madeira com menos manutenção",
        "Você tem crianças, pets ou muito movimento",
        "Você administra aluguéis ou unidades com troca frequente",
        "Você precisa de um piso prático para cozinha ou porão (conforme o produto)",
      ],
      noTitle,
      no: [{ text: "Você quer um piso que possa ser lixado e restaurado por décadas" }, { text: "O espaço precisa de uma superfície sem emendas e resistente a químicos, como uma garagem" }],
    },
    benefits: {
      title: "Por que os clientes\nescolhem LVP.",
      intro: benefitsIntro,
      items: [
        { title: "Acabamentos realistas", text: "Visual de madeira e pedra em muitos tons e tamanhos." },
        { title: "Desempenho prático", text: "Muitas linhas são resistentes à água ou à prova d'água (conforme o produto)." },
        { title: "Confortável e silencioso", text: "Mais macio e quente ao pisar que a cerâmica." },
        { title: "Ideal para trocas", text: "Ótimo para troca de inquilinos e renovações rápidas." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("LVP"),
      items: [
        { title: "Medições e paginação", text: "Direção das réguas e padrão de emendas planejados para um visual natural." },
        { title: "Remoção do piso antigo", text: "Carpete, cerâmica ou vinil antigo retirados quando incluído." },
        { title: "Nivelamento do contrapiso", text: "A etapa mais importante em pisos de encaixe (click)." },
        { title: "Instalação conforme o fabricante", text: "Folgas de dilatação, manta e transições bem feitas." },
        { title: "Rodapés, limpeza e vistoria", text: "Rodapé ou cordão, limpeza e fotos." },
      ],
    },
    stepsIntro,
    steps: steps("LVP"),
    faq: [
      {
        q: "O LVP é à prova d'água?",
        a: "Depende do produto. Muitas linhas de LVP são resistentes à água ou à prova d'água na superfície. Confirmamos a classificação do produto no seu orçamento.",
      },
      { q: "O LVP pode ser instalado sobre o meu piso atual?" },
      { q: "O LVP é bom para imóveis de aluguel?" },
      { q: "Quanto tempo leva a instalação de LVP?" },
    ],
    related: { title: "Costuma combinar\ncom LVP.", items: [{ text: rel.hardwood }, { text: rel.tile }, { text: rel.commercial }] },
    final: { title: "Pronto para começar\no seu projeto de LVP?", text: finalText },
  },

  "tile-flooring": {
    eyebrow: flooring,
    title: [{ text: "Instalação de\nporcelanato " }, { text: "com\nlinhas precisas." }],
    lede: "Cerâmica e porcelanato instalados sobre uma base bem preparada, com juntas uniformes, paginação alinhada e acabamento caprichado. Um piso impecável por muitos anos.",
    stats: [{ value: "Cerâmica e porcelanato", label: "Pisos e entradas" }, free, { value: "Paginações", label: "Reta, amarrada, espinha de peixe" }],
    overview: {
      title: "O revestimento é tão bom\nquanto o que está por baixo.",
      lead: "A cerâmica é um dos pisos mais duráveis e resistentes à umidade. É ideal para banheiros, cozinhas, entradas e lavanderias, e o porcelanato em especial aguenta uso diário intenso.",
      body: "Peças trincadas e rejunte solto geralmente vêm de uma base fraca ou de uma paginação apressada. Começamos pela base, planejamos a paginação para os cortes ficarem equilibrados e o desenho alinhado, e terminamos com juntas uniformes e bordas limpas.",
    },
    price: { title: "Veja o preço da sua\ninstalação de porcelanato\nem 30 segundos.", text: quickPrice },
    fit: {
      title: "Quando o porcelanato\nfaz sentido.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "A área fica molhada: banheiros, lavanderias, entradas",
        "Você quer uma superfície muito resistente e fácil de limpar",
        "Você quer peças grandes ou uma paginação definida",
        "Você precisa de um piso que combine com box ou revestimento de parede",
      ],
      noTitle,
      no: [{ text: "Você quer algo mais quente e macio ao pisar" }, { text: "Você vai reformar o banheiro todo, não só o piso" }],
    },
    benefits: {
      title: "Por que os clientes\nescolhem porcelanato.",
      intro: benefitsIntro,
      items: [
        { title: "Resiste à umidade", text: "A escolha natural para áreas molhadas e de muito tráfego." },
        { title: "Liberdade de design", text: "Tamanhos, acabamentos e paginações para qualquer estilo." },
        { title: "Longa duração", text: "O porcelanato aguenta uso diário intenso." },
        { title: "Manutenção fácil", text: "Fácil de limpar com o rejunte e o selante certos." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("porcelanato e cerâmica"),
      items: [
        { title: "Plano de paginação", text: "Cortes equilibrados, desenho centralizado e linhas alinhadas." },
        { title: "Remoção do piso antigo", text: "Cerâmica, vinil ou carpete antigo retirados quando incluído." },
        { title: "Preparação da base", text: "Uma base plana e firme, o segredo para não trincar." },
        { title: "Assentamento, juntas e rejunte", text: "Juntas uniformes e rejunte limpo." },
        { title: "Bordas, transições e vistoria", text: "Acabamento limpo, limpeza e fotos." },
      ],
    },
    stepsIntro,
    steps: steps("porcelanato"),
    faq: [
      {
        q: "Cerâmica ou porcelanato: qual é a diferença?",
        a: "O porcelanato é mais denso e resiste melhor à umidade e ao desgaste. A cerâmica tem ótimo custo-benefício para áreas de menos tráfego. Ajudamos você a escolher conforme o espaço.",
      },
      { q: "Vocês instalam peças de grande formato?" },
      { q: "Vocês impermeabilizam o rejunte?" },
      { q: "Quanto tempo devo esperar para pisar no piso novo?" },
    ],
    related: { title: "Costuma combinar\ncom porcelanato.", items: [{ text: rel.bathroom }, { text: rel.lvp }, { text: rel.room }] },
    final: { title: "Pronto para\ncomeçar o seu projeto\nde porcelanato?", text: finalText },
  },

  "carpet-installation": {
    eyebrow: flooring,
    title: [{ text: "Instalação de carpete\n" }, { text: "feita por\nprofissionais." }],
    lede: "Pisos confortáveis e silenciosos ajustados às medidas do cômodo, com emendas bem posicionadas, a manta certa e transições limpas. Residencial e comercial.",
    stats: [{ value: "Casas e escritórios", label: "Residencial e comercial" }, free, { value: "Emendas", label: "Planejadas para aparecer menos" }],
    overview: {
      title: "Conforto que se sente.\nEmendas que não se veem.",
      lead: "O carpete deixa o ambiente mais quente, silencioso e confortável; por isso ainda é o favorito em quartos, salas de estar e muitos escritórios. Também é uma das formas mais econômicas de renovar um espaço.",
      body: "Um bom trabalho de carpete é principalmente planejamento: onde ficam as emendas, para que lado vai o pelo, que manta vai por baixo e como ele encontra os pisos ao redor. Planejamos tudo isso antes de cortar, para o resultado parecer sob medida, e não remendado.",
    },
    price: { title: "Veja o preço da\nsua instalação de carpete\nem 30 segundos.", text: quickPrice },
    fit: {
      title: "Quando o carpete\nfaz sentido.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Você quer um ambiente quente, silencioso e confortável",
        "O espaço é quarto, sala de estar ou escritório",
        "Você quer uma renovação econômica",
        "Você precisa reduzir o barulho entre andares",
      ],
      noTitle,
      no: [{ text: "O espaço fica molhado ou precisa de limpeza frequente de derramamentos" }, { text: "Você quer trocar facilmente partes danificadas em um espaço comercial" }],
    },
    benefits: {
      title: "Por que os clientes\nescolhem carpete.",
      intro: benefitsIntro,
      items: [
        { title: "Conforto ao pisar", text: "Macio, quente e acolhedor." },
        { title: "Reduz o barulho", text: "Ajuda a silenciar cômodos e andares de cima." },
        { title: "Econômico", text: "Uma grande renovação pelo investimento." },
        { title: "Sob medida", text: "Emendas e transições planejadas para o cômodo." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("carpete"),
      items: [
        { title: "Medições e plano de emendas", text: "Emendas onde aparecem menos." },
        { title: "Remoção de carpete e manta antigos", text: "Levados embora quando fazem parte do escopo." },
        { title: "Manta e ripas de fixação", text: "O amortecimento certo para o carpete e o cômodo." },
        { title: "Esticamento e ajuste", text: "Bem esticado para evitar rugas e ondulações." },
        { title: "Transições e vistoria", text: "Bordas limpas, limpeza e fotos." },
      ],
    },
    stepsIntro,
    steps: steps("carpete"),
    faq: [
      { q: "A manta está incluída?", a: "A manta aparece no seu orçamento. Recomendamos o tipo e a espessura certos para o carpete e o espaço." },
      { q: "Vai ter emendas?" },
      { q: "Vocês instalam carpete em escadas?" },
      { q: "Vocês movem os móveis?" },
    ],
    related: { title: "Costuma combinar\ncom carpete.", items: [{ text: rel.carpetTile }, { text: rel.stairs }, { text: rel.lvp }] },
    final: { title: "Pronto para começar\no seu projeto\nde carpete?", text: finalText },
  },

  "carpet-tile-installation": {
    eyebrow: flooring,
    title: [{ text: "Placas de carpete " }, { text: "para espaços\nmovimentados." }],
    lede: "Placas de carpete modulares para escritórios, imóveis multifamiliares e espaços comerciais. Paginações repetíveis, troca parcial fácil e alinhamento cuidadoso de parede a parede.",
    stats: [{ value: "Escritórios", label: "Ambientes comerciais" }, free, { value: "Substituíveis", label: "Placa por placa" }],
    overview: {
      title: "Um piso que\nse adapta ao uso\ndo espaço.",
      lead: "As placas de carpete dão aos espaços comerciais o conforto e a acústica do carpete com uma grande vantagem prática: quando uma área mancha ou desgasta, você troca algumas placas, não o ambiente inteiro. Também abrem opções de design com padrões, bordas e sinalização.",
      body: "Instalações comerciais dependem de alinhamento e planejamento. Marcamos linhas de referência limpas, seguimos o método de instalação do fabricante e coordenamos as etapas para a sua equipe continuar trabalhando.",
    },
    price: { title: "Veja o preço das\nplacas de carpete\nem 30 segundos.", text: quickPrice },
    fit: {
      title: "Quando as placas\nde carpete\nfazem sentido.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Você administra um escritório, corredor ou área comum",
        "Você quer trocar trechos gastos sem refazer o ambiente",
        "Você precisa de um design com padrões ou zonas",
        "Você quer acústica e conforto em um espaço de trabalho",
      ],
      noTitle,
      no: [{ text: "É um quarto ou sala, onde o carpete em rolo fica melhor" }, { text: "A área precisa de uma superfície dura e lavável" }],
    },
    benefits: {
      title: "Por que os clientes\nescolhem placas\nde carpete.",
      intro: benefitsIntro,
      items: [
        { title: "Troca parcial", text: "Troque as placas danificadas em vez do piso todo." },
        { title: "Opções de design", text: "Padrões, bordas e zonas para orientação." },
        { title: "Conforto e acústica", text: "Ambientes de trabalho mais silenciosos e confortáveis." },
        { title: "Instalação em etapas", text: "Planejada conforme o funcionamento do espaço." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("placas de carpete"),
      items: [
        { title: "Paginação e linhas de referência", text: "Padrões e alinhamento planejados antes de instalar." },
        { title: "Remoção do piso antigo", text: "Carpete ou placas antigas retirados quando incluído." },
        { title: "Preparação do piso", text: "Uma base limpa e plana para o adesivo e as placas." },
        { title: "Instalação conforme o método", text: "Monolítico, quarto de volta ou amarrado, conforme o produto." },
        { title: "Transições e vistoria", text: "Bordas limpas, limpeza e fotos." },
      ],
    },
    stepsIntro,
    steps: steps("placas de carpete"),
    faq: [
      { q: "Vocês instalam placas de carpete em um escritório ocupado?", a: "Sim. Planejamos as etapas e o acesso com a sua equipe para reduzir o transtorno." },
      { q: "Vocês guardam placas de reserva?" },
      { q: "Que padrão de instalação devo escolher?" },
      { q: "As placas podem ser instaladas sobre um piso existente?" },
    ],
    related: { title: "Costuma combinar\ncom placas\nde carpete.", items: [{ text: rel.commercial }, { text: rel.carpet }, { text: rel.lvp }] },
    final: { title: "Pronto para começar\no seu projeto de\nplacas de carpete?", text: finalText },
  },

  "epoxy-flooring": {
    eyebrow: flooring,
    title: [{ text: "Pisos\nde epóxi " }, { text: "com acabamento\nmarcante." }],
    lede: "Sistemas de epóxi sem emendas para garagens, porões e espaços comerciais e de serviço adequados. Planejados conforme o estado do seu concreto, porque é a preparação que faz o epóxi durar.",
    stats: [{ value: "Garagens e serviço", label: "Residencial e comercial" }, free, { value: "Sem emendas", label: "Acabamento fácil de limpar" }],
    overview: {
      title: "Um piso sem emendas\nfácil de conviver.",
      lead: "O epóxi transforma o concreto cru em uma superfície limpa, contínua e fácil de manter. É uma melhoria popular para garagens, porões, oficinas e espaços comerciais adequados, e pode ter acabamento em cor sólida ou com flocos decorativos.",
      body: "A maioria das falhas do epóxi vem de pular a preparação. Primeiro avaliamos o concreto, procuramos umidade e revestimentos existentes, e preparamos a superfície antes de aplicar o sistema escolhido. O desempenho depende do produto e das condições, e explicamos os dois no seu orçamento.",
    },
    price: { title: "Veja o preço do\nseu piso de epóxi\nem 30 segundos.", text: quickPrice },
    fit: {
      title: "Quando o epóxi\nfaz sentido.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Você tem garagem, porão ou área de serviço de concreto",
        "Você quer uma superfície sem emendas e fácil de limpar",
        "Você quer um visual mais limpo e acabado na oficina",
        "Você está melhorando uma área comercial ou industrial leve adequada",
      ],
      noTitle,
      no: [{ text: "Você quer um piso aconchegante com visual de madeira para áreas de estar" }, { text: "O piso é de madeira, não de concreto" }],
    },
    benefits: {
      title: "Por que os clientes\nescolhem epóxi.",
      intro: benefitsIntro,
      items: [
        { title: "Superfície contínua", text: "Sem juntas onde a sujeira se acumula." },
        { title: "Manutenção fácil", text: "Fácil de varrer e passar pano." },
        { title: "Opções de acabamento", text: "Cores sólidas ou flocos decorativos." },
        { title: "Conforme a base", text: "Preparação escolhida pelo estado do seu concreto." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("epóxi"),
      items: [
        { title: "Avaliação do concreto", text: "Verificamos estado, umidade, trincas e revestimentos existentes." },
        { title: "Preparação da superfície", text: "Limpeza e perfilamento para o revestimento aderir." },
        { title: "Trincas e reparos", text: "Reparos feitos antes do revestimento, quando incluídos." },
        { title: "Aplicação do revestimento", text: "O sistema escolhido, aplicado na ordem certa." },
        { title: "Cura e vistoria", text: "Orientação clara para voltar a usar, limpeza e fotos." },
      ],
    },
    stepsIntro,
    steps: steps("epóxi"),
    faq: [
      { q: "Quanto tempo dura o epóxi?", a: "Depende do produto, da preparação e do uso do espaço. Explicamos o que esperar do sistema que recomendamos." },
      { q: "O epóxi pode ir sobre um piso trincado ou manchado?" },
      { q: "Quanto tempo até eu poder usar o piso?" },
      { q: "O epóxi é escorregadio?" },
    ],
    related: { title: "Costuma combinar\ncom epóxi.", items: [{ text: rel.commercial }, { text: rel.tile }, { text: rel.room }] },
    final: { title: "Pronto para começar\no seu projeto\nde epóxi?", text: finalText },
  },

  "commercial-flooring": {
    eyebrow: flooring,
    title: [{ text: "Pisos comerciais\n" }, { text: "que mantêm o\nnegócio funcionando." }],
    lede: "Instalação, troca e reparo para escritórios, lojas, imóveis multifamiliares e outros projetos comerciais. Escopos claros, cronogramas práticos e menos transtornos evitáveis.",
    stats: [
      { value: "Escritórios e lojas", label: "Tipos de imóvel" },
      { value: "Por escrito", label: "Escopo com inclusões" },
      { value: "1", label: "Contato designado" },
    ],
    overview: {
      title: "O piso certo para\no espaço, com um\ncronograma que funciona.",
      lead: "Pisos comerciais recebem mais tráfego e têm menos margem para parar. Ajudamos você a escolher materiais conforme o uso, de placas de carpete e LVP a VCT e vinil em manta, e planejamos a instalação conforme o funcionamento do seu imóvel.",
      body: "Todo projeto comercial vem com um escopo por escrito com inclusões e exclusões, material e mão de obra detalhados e um contato designado. Para administradores de imóveis e empreiteiros gerais, isso significa menos surpresas e uma entrega limpa.",
    },
    price: {
      title: "Conte sobre o seu\nprojeto comercial.",
      text: "Instalações comerciais são orçadas por projeto. Envie o tipo de imóvel, o tamanho e o seu prazo, e respondemos com um escopo e um preço por escrito.",
    },
    fit: {
      title: "Quando o piso\ncomercial\nfaz sentido.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Você administra escritórios, lojas ou imóveis multifamiliares",
        "Você precisa de trabalho em etapas, sem atrapalhar inquilinos ou a operação",
        "Você é empreiteiro geral e procura um parceiro de pisos",
        "Você precisa de resultados uniformes em muitas unidades",
      ],
      noTitle,
      no: [{ text: "É um único cômodo da sua casa" }, { text: "Você só precisa de um revestimento para garagem ou área de serviço" }],
    },
    benefits: {
      title: "Por que os clientes\nescolhem nossos\npisos comerciais.",
      intro: benefitsIntro,
      items: [
        { title: "Escopos claros por escrito", text: "Inclusões, exclusões, material e mão de obra." },
        { title: "Cronograma prático", text: "Etapas e acesso planejados com a sua equipe." },
        { title: "Materiais comerciais", text: "Placas de carpete, LVP, VCT, vinil em manta e mais." },
        { title: "Um contato único", text: "Avisos para o seu mestre de obras ou administrador." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("piso comercial"),
      items: [
        { title: "Visita e análise de plantas", text: "Espaço, plantas, acesso e restrições analisados." },
        { title: "Escopo e orçamento por escrito", text: "Material e mão de obra detalhados." },
        { title: "Plano por etapas", text: "Trabalho sequenciado conforme a operação." },
        { title: "Instalação e reparo", text: "Conforme o fabricante, área por área." },
        { title: "Lista de pendências e vistoria", text: "Vistoria final e documentação." },
      ],
    },
    stepsIntro,
    steps: steps("piso comercial"),
    faq: [
      {
        q: "Que materiais vocês instalam em espaços comerciais?",
        a: "Placas de carpete, LVP e LVT, VCT, vinil em manta, cerâmica e epóxi para áreas adequadas. Recomendamos conforme o tráfego e o uso.",
      },
      { q: "Vocês trabalham fora do horário comercial ou em etapas?" },
      { q: "Vocês trabalham com empreiteiros gerais?" },
      { q: "Vocês cuidam da troca de unidades multifamiliares?" },
    ],
    related: { title: "Costuma combinar com\npisos comerciais.", items: [{ text: rel.carpetTile }, { text: rel.lvp }, { text: rel.epoxy }] },
    final: { title: "Pronto para começar\no seu projeto de\npiso comercial?", text: finalText },
  },

  "stairs-handrails": {
    eyebrow: renovation,
    title: [{ text: "Escadas e\ncorrimãos " }, { text: "feitos para\ncada degrau." }],
    lede: "Instalação ou melhoria de escadas e corrimãos, da escolha do material ao encaixe e acabamento cuidadosos. A escada é a peça central da casa, então os detalhes importam.",
    stats: [{ value: "Pisos e espelhos", label: "Madeira e acabamentos combinando" }, free, { value: "Harmonia", label: "Combinando com seus pisos" }],
    overview: {
      title: "A escada é para onde\ntodo mundo olha.",
      lead: "Escadas com carpete ou gastas podem deixar a casa inteira com cara de antiga. Trocar pisos e espelhos dos degraus, ou melhorar corrimãos e balaústres, é uma das melhorias mais visíveis que você pode fazer, principalmente combinando com pisos novos.",
      body: "Escada é trabalho de precisão: cada degrau precisa encaixar, cada bocel precisa alinhar e o corrimão precisa ficar firme. Os requisitos de segurança e de normas aplicáveis são avaliados em cada projeto antes de começar.",
    },
    price: { title: "Veja o preço de\nescadas e corrimãos\nem 30 segundos.", text: quickPrice },
    fit: {
      title: "Quando reformar\nescadas e corrimãos\nfaz sentido.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Você está instalando pisos novos e quer a escada combinando",
        "Sua escada tem carpete e você quer madeira",
        "Seu corrimão ou balaústres parecem antigos ou estão soltos",
        "Você quer causar uma primeira impressão melhor na entrada",
      ],
      noTitle,
      no: [{ text: "Você só quer renovar o acabamento da madeira existente" }, { text: "Você prefere carpete na escada" }],
    },
    benefits: {
      title: "Por que os clientes\nescolhem escadas\ne corrimãos.",
      intro: benefitsIntro,
      items: [
        { title: "Um ponto focal", text: "A melhoria que as visitas notam primeiro." },
        { title: "Acabamentos combinando", text: "Degraus e bocéis que combinam com seus pisos." },
        { title: "Encaixe cuidadoso", text: "Cada degrau medido e ajustado." },
        { title: "Valoriza o imóvel", text: "Uma melhoria visível que compradores notam." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("escadas e corrimãos"),
      items: [
        { title: "Medições e design", text: "Cada degrau medido; materiais e estilo escolhidos." },
        { title: "Remoção do revestimento antigo", text: "Carpete ou degraus gastos retirados quando incluído." },
        { title: "Pisos, espelhos e bocéis", text: "Ajustados e fixados para um resultado limpo e silencioso." },
        { title: "Corrimão e balaústres", text: "Instalados ou melhorados conforme o escopo combinado." },
        { title: "Acabamento e vistoria", text: "Tingimento ou acabamento, limpeza e fotos." },
      ],
    },
    stepsIntro,
    steps: steps("escadas e corrimãos"),
    faq: [
      {
        q: "Vocês trocam escadas com carpete por madeira?",
        a: "Sim. Removemos o carpete, avaliamos a estrutura da escada e instalamos degraus e espelhos novos combinando com os seus pisos.",
      },
      { q: "Vocês conseguem igualar a cor do meu piso atual?" },
      { q: "Vocês instalam corrimãos e balaústres novos?" },
      { q: "Quanto tempo leva um projeto de escada?" },
    ],
    related: { title: "Costuma combinar\ncom escadas\ne corrimãos.", items: [{ text: rel.hardwood }, { text: rel.sanding }, { text: rel.room }] },
    final: { title: "Pronto para começar\no seu projeto de\nescadas e corrimãos?", text: finalText },
  },

  "sanding-refinishing": {
    eyebrow: renovation,
    title: [{ text: "Lixamento e\nrestauração de madeira " }, { text: "como\nnova de novo." }],
    lede: "Recupere madeira gasta, riscada ou opaca sem trocar o piso. Lixamos, renovamos e aplicamos novo acabamento em pisos adequados para devolver a beleza e prolongar a vida útil.",
    stats: [{ value: "Restaurar", label: "Em vez de trocar" }, free, { value: "Cor", label: "Mude o tom se quiser" }],
    overview: {
      title: "Talvez o seu piso só\nprecise de uma segunda vida.",
      lead: "Muitos pisos de madeira que parecem acabados continuam perfeitos por baixo. O lixamento remove riscos, manchas e o acabamento antigo, e um novo acabamento traz de volta os veios, ou muda a cor por completo, por uma fração do custo de um piso novo.",
      body: "Nem todo piso pode ser lixado do mesmo jeito. O tipo de madeira, a espessura das réguas e o estado definem o método, por isso avaliamos o piso primeiro e dizemos com sinceridade se vale mais restaurar ou trocar.",
    },
    price: { title: pricedTitle, text: priced("O lixamento e a restauração") },
    fit: {
      title: "Quando lixar\ne restaurar\nfaz sentido.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Sua madeira está riscada, opaca ou desbotada",
        "Você quer uma cor nova sem trocar o piso",
        "Você está preparando uma casa ou unidade para vender ou alugar",
        "As réguas ainda estão estruturalmente boas",
      ],
      noTitle,
      no: [{ text: "As réguas estão muito danificadas, empenadas ou encharcadas" }, { text: "O piso é laminado ou vinil, que não pode ser lixado" }],
    },
    benefits: {
      title: "Por que os clientes\nescolhem lixar\ne restaurar.",
      intro: benefitsIntro,
      items: [
        { title: "Visual de novo", text: "Riscos e desgaste removidos." },
        { title: "Mude a cor", text: "Tons mais claros, mais escuros ou naturais." },
        { title: "Mais barato que trocar", text: "Mantenha o piso que você já tem." },
        { title: "Prolonga a vida do piso", text: "Um novo acabamento de proteção." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("lixamento e restauração"),
      items: [
        { title: "Avaliação do piso", text: "Verificamos tipo de madeira, espessura e estado." },
        { title: "Lixamento", text: "Remoção do acabamento antigo e do desgaste da superfície." },
        { title: "Pequenos reparos", text: "Pequenos reparos e troca de réguas quando incluído." },
        { title: "Tingimento e acabamento", text: "Amostra de cor aprovada e depois as demãos de acabamento." },
        { title: "Cura e vistoria", text: "Orientação para voltar a usar, limpeza e fotos." },
      ],
    },
    stepsIntro,
    steps: steps("lixamento e restauração"),
    faq: [
      {
        q: "Quantas vezes um piso de madeira pode ser restaurado?",
        a: "Depende da madeira e da camada de desgaste. A madeira maciça normalmente pode ser restaurada várias vezes; nos pisos engenheirados depende da camada superior.",
      },
      { q: "Vocês conseguem mudar a cor dos meus pisos?" },
      { q: "Quanto tempo devo esperar para pisar no piso restaurado?" },
      { q: "A madeira engenheirada pode ser restaurada?" },
    ],
    related: { title: "Costuma combinar\ncom lixamento\ne restauração.", items: [{ text: rel.hardwood }, { text: rel.stairs }, { text: rel.room }] },
    final: { title: "Pronto para começar\no seu projeto de\nlixamento e restauração?", text: finalText },
  },

  "room-remodeling": {
    eyebrow: renovation,
    title: [{ text: "Reforma\n" }, { text: "dos espaços que\nvocê usa todo dia." }],
    lede: "Melhorias internas que podem incluir pisos, superfícies, rodapés e outros acabamentos, coordenadas em um só escopo definido. Uma equipe, um orçamento, um contato.",
    stats: [{ value: "Pisos e acabamentos", label: "Escopo coordenado" }, free, { value: "1", label: "Contato único" }],
    overview: {
      title: "Um ambiente pronto,\nnão só um piso novo.",
      lead: "Às vezes o piso novo é o começo, não o projeto inteiro. A reforma reúne piso, rodapés, superfícies e detalhes de acabamento, para o espaço ficar completo e funcionar melhor para o seu uso.",
      body: "Toda reforma começa com um escopo definido: o que está incluído, o que não está, materiais e datas, tudo por escrito. O trabalho se limita às capacidades confirmadas para o seu projeto, então as expectativas ficam claras desde o primeiro dia.",
    },
    price: { title: pricedTitle, text: priced("A reforma de ambientes") },
    fit: {
      title: "Quando reformar\num ambiente\nfaz sentido.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Você quer renovar sala, quarto ou porão",
        "Você está trocando o piso e quer rodapés e acabamentos combinando",
        "Você está preparando um imóvel para vender ou alugar",
        "Você quer uma só equipe em vez de coordenar várias",
      ],
      noTitle,
      no: [{ text: "Você só precisa trocar o piso" }, { text: "O ambiente é um banheiro" }],
    },
    benefits: {
      title: "Por que os clientes\nescolhem reformar.",
      intro: benefitsIntro,
      items: [
        { title: "Acabamentos coordenados", text: "Pisos, rodapés e superfícies que combinam." },
        { title: "Um só escopo por escrito", text: "Inclusões e exclusões claras." },
        { title: "Um contato único", text: "Sem precisar coordenar vários prestadores." },
        { title: "Valoriza o imóvel", text: "Um ambiente pronto que compradores e inquilinos notam." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("reforma"),
      items: [
        { title: "Visita e escopo", text: "Objetivos, orçamento e prioridades definidos." },
        { title: "Demolição e remoção", text: "Quando faz parte do escopo." },
        { title: "Pisos e superfícies", text: "Instalados conforme o fabricante." },
        { title: "Rodapés e acabamentos", text: "Rodapés, transições e serviços de acabamento." },
        { title: "Vistoria final", text: "Lista de pendências, limpeza e fotos." },
      ],
    },
    stepsIntro,
    steps: steps("reforma"),
    faq: [
      {
        q: "O que uma reforma de ambiente pode incluir?",
        a: "Pode incluir pisos, superfícies, rodapés e outros acabamentos, conforme o escopo definido e as capacidades confirmadas para o seu projeto.",
      },
      { q: "Vocês cuidam das licenças?" },
      { q: "Posso morar na casa durante a reforma?" },
      { q: "Quanto tempo leva a reforma de um ambiente?" },
    ],
    related: { title: "Costuma combinar\ncom reformas.", items: [{ text: rel.bathroom }, { text: rel.hardwood }, { text: rel.stairs }] },
    final: { title: "Pronto para começar\no seu projeto\nde reforma?", text: finalText },
  },

  "bathroom-remodeling": {
    eyebrow: renovation,
    title: [{ text: "Reforma de banheiro " }, { text: "executada com cuidado." }],
    lede: "Revestimentos, pisos e acabamentos coordenados para um banheiro confortável, funcional e fácil de limpar. Escopo claro, detalhes caprichados e um resultado para curtir todo dia.",
    stats: [{ value: "Revestimento e piso", label: "Escopo coordenado" }, free, { value: "Detalhe", label: "Linhas e bordas limpas" }],
    overview: {
      title: "O cômodo que você usa\ntoda manhã merece\ncapricho nos detalhes.",
      lead: "A reforma do banheiro é uma das melhorias que mais se sentem em casa, e uma das primeiras que os compradores notam. Revestimento novo, piso novo e acabamentos coordenados deixam um banheiro antigo limpo, claro e com cara de novo.",
      body: "Banheiro é questão de água e precisão. Focamos em uma boa preparação, assentamento uniforme e bordas limpas. O escopo está sujeito às licenças aplicáveis, a profissionais qualificados e à disponibilidade confirmada do serviço, tudo definido antes de começar.",
    },
    price: { title: pricedTitle, text: priced("A reforma de banheiro") },
    fit: {
      title: "Quando reformar\no banheiro\nfaz sentido.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "O revestimento ou o piso do banheiro está antigo ou danificado",
        "Você quer um banheiro mais limpo e fácil de manter",
        "Você está preparando uma casa ou unidade para vender ou alugar",
        "Você quer revestimento, piso e acabamentos coordenados por uma só equipe",
      ],
      noTitle,
      no: [{ text: "Você só precisa de um piso novo no banheiro" }, { text: "O projeto é outro cômodo da casa" }],
    },
    benefits: {
      title: "Por que os clientes\nescolhem reformar\no banheiro.",
      intro: benefitsIntro,
      items: [
        { title: "Superfícies para umidade", text: "Revestimentos e pisos escolhidos para áreas molhadas." },
        { title: "Visual moderno e renovado", text: "Revestimentos e acabamentos coordenados." },
        { title: "Ótimo retorno", text: "Uma das melhorias que compradores mais notam." },
        { title: "Detalhes caprichados", text: "Rejunte, bordas e transições limpos." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("reforma de banheiro"),
      items: [
        { title: "Design e escopo", text: "Revestimento, paginação e acabamentos definidos por escrito." },
        { title: "Demolição e remoção", text: "Revestimentos e pisos antigos retirados quando incluído." },
        { title: "Preparação das superfícies", text: "Uma base adequada para pisos e paredes." },
        { title: "Assentamento de revestimento e piso", text: "Juntas uniformes e paginação alinhada." },
        { title: "Acabamento e vistoria", text: "Arremates, limpeza e fotos de antes e depois." },
      ],
    },
    stepsIntro,
    steps: steps("reforma de banheiro"),
    faq: [
      {
        q: "O que uma reforma de banheiro inclui?",
        a: "O escopo pode incluir revestimentos, pisos e acabamentos coordenados. Tudo é definido por escrito antes de começar.",
      },
      { q: "Vocês cuidam da parte hidráulica e elétrica?" },
      { q: "Quanto tempo leva uma reforma de banheiro?" },
      { q: "Vocês podem trocar só o revestimento do box ou o piso?" },
    ],
    related: { title: "Costuma combinar\ncom reforma\nde banheiro.", items: [{ text: rel.tile }, { text: rel.room }, { text: rel.lvp }] },
    final: { title: "Pronto para começar\no seu projeto de\nreforma de banheiro?", text: finalText },
  },
};

export default servicePages;
