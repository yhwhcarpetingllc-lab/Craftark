import type { Translation } from "@/content";
import servicePages from "./service-pages";

/** Português (Brasil, tratamento "você"). Mesma estrutura de src/content (inglês). */
const pt: Translation = {
  common: {
    brandTagline: "Construído com fé. Finalizado com precisão.",
    preloader: "Construído com fé",
    homeLabel: "YHWH TRUERISE, início",
    nav: {
      services: "Serviços",
      supplyInstall: "Fornecimento e instalação",
      commercial: "Comercial",
      ourWork: "Nosso trabalho",
      about: "Sobre nós",
      ctaHome: "Orçar minha instalação",
      cta: "Pedir orçamento",
      mobileCtaHome: "Orçar minha instalação",
      mobileCta: "Orçamento grátis",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      orCall: "Ou ligue",
      call: "Ligar para {phone}",
      mainLabel: "Principal",
      mobileLabel: "Menu móvel",
    },
    language: {
      label: "Idioma",
      choose: "Escolha seu idioma",
      current: "Idioma atual: {language}. Mudar idioma",
      names: { en: "Inglês", es: "Espanhol", pt: "Português", ru: "Russo", uk: "Ucraniano" },
    },
    buttons: {
      requestEstimate: "Pedir orçamento",
      requestEstimateLower: "Pedir orçamento",
      getFreeEstimate: "Orçamento grátis",
      callPhone: "Ligar para {phone}",
      allFaqs: "Todas as perguntas",
      askAboutProject: "Tirar uma dúvida",
      startProject: "Começar meu projeto",
      supplyInstallQuote: "Orçar fornecimento + instalação",
      getMyInstallationPrice: "Ver meu preço de instalação",
      requestCommercialEstimate: "Pedir orçamento comercial",
      allServices: "Todos os serviços",
      fullProcess: "Processo completo",
      seeOurProcess: "Ver nosso processo",
      needMaterialToo: "Precisa do material também?",
      viewService: "Ver serviço",
      seeService: "Ver {service} →",
    },
    crumbs: { home: "Início", services: "Serviços" },
    footer: {
      intro: "Instalação, remoção e reparo profissional de pisos em Nova Jersey, Nova York e Pensilvânia.",
      servicesTitle: "Serviços",
      companyTitle: "Empresa",
      contactTitle: "Contato",
      services: {
        hardwood: "Madeira",
        lvp: "Vinil de luxo (LVP)",
        tile: "Porcelanato e cerâmica",
        carpet: "Carpete e placas",
        epoxy: "Epóxi",
        remodeling: "Reformas",
        all: "Todos os serviços",
      },
      company: {
        about: "Sobre nós",
        work: "Nosso trabalho",
        supply: "Fornecimento e instalação",
        commercial: "Comercial",
        process: "Processo",
        faq: "Perguntas frequentes",
      },
      location: "Nova Jersey, EUA",
      requestEstimate: "Pedir orçamento",
      rights: "© 2026 YHWH TRUERISE. Todos os direitos reservados.",
      privacy: "Política de privacidade",
      terms: "Termos",
    },
    finalCta: {
      title: "Tem um projeto de piso chegando?",
      text: "Envie os detalhes e algumas fotos. Voltamos com um escopo e um orçamento claros.",
    },
    faq: {
      fallbackBefore: "Depende do seu espaço e do seu projeto.",
      fallbackLink: "Envie os detalhes do seu projeto",
      fallbackAfter: "e respondemos junto com o seu orçamento.",
    },
    beforeAfter: {
      before: "Antes",
      after: "Depois",
      beforeAlt: "{alt}, antes",
      afterAlt: "{alt}, depois",
      drag: "Arraste para comparar o antes e o depois",
    },
    stepLabel: "Etapa {n}",
    stepBadge: "Etapa 0{n}",
    stepAlt: "Etapa {n}: {title}",
    notFound: {
      metaTitle: "Página não encontrada | YHWH TRUERISE",
      eyebrow: "Erro 404",
      titleStart: "Esta página ",
      titleAccent: "não existe.",
      text: "O link pode estar antigo ou digitado errado. Comece por um dos nossos serviços abaixo ou envie os detalhes do seu projeto.",
      home: "Voltar ao início",
      services: "Nossos serviços",
    },
    meta: {
      defaultTitle: "YHWH TRUERISE | Instalação de pisos em NJ, NY e PA",
      homeDescription:
        "Instalação, remoção e reparo de pisos em NJ, NY e PA para proprietários, administradores e empreiteiros. Só instalação, ou fornecimento e instalação.",
      businessDescription:
        "Instalação, remoção e reparo de pisos para proprietários, administradores de imóveis e empreiteiros em Nova Jersey, Nova York e Pensilvânia.",
      manifestName: "YHWH TRUERISE Pisos",
    },
    og: {
      states: "Nova Jersey · Nova York · Pensilvânia",
      freeEstimate: "Orçamento grátis por escrito",
      homeEyebrow: "Instalação de pisos",
      homeTitle: "Não só instalamos pisos. Mantemos seus projetos andando.",
      homeAlt: "YHWH TRUERISE: instalação de pisos em NJ, NY e PA",
      serviceEyebrow: "Serviço · NJ · NY · PA",
      serviceAlt: "Serviço de pisos YHWH TRUERISE em NJ, NY e PA",
      servicesFallback: "Serviços de pisos",
    },
    form: {
      eyebrow: "Pedir orçamento",
      title: "Conte sobre o seu projeto.",
      intro: "Quanto mais soubermos, mais preciso será o seu orçamento. Fotos e plantas ajudam.",
      checks: ["Orçamento grátis e sem compromisso", "Escopo, materiais e datas por escrito", "Só instalação, ou fornecimento e instalação"],
      preferTalk: "Prefere conversar?",
      whatsapp: "Ligue ou mande mensagem no WhatsApp",
      location: "Nova Jersey",
      thanksTitle: "Obrigado, recebemos o seu pedido.",
      thanksText: "Vamos analisar o seu projeto e voltar com um escopo e um orçamento claros.",
      honeypot: "Site",
      roleLegend: "Eu sou",
      roles: ["Administrador de imóveis", "Empreiteiro geral", "Proprietário", "Dono de empresa"],
      needLegend: "Eu preciso de",
      needs: ["Só instalação", "Fornecimento e instalação", "Ainda não sei"],
      service: "Serviço",
      serviceDefault: "Instalação",
      property: "Tipo de imóvel",
      propertyTypes: ["Casa", "Apartamento / condomínio", "Multifamiliar", "Escritório", "Loja", "Outro"],
      area: "Área aprox. (pés²)",
      areaPlaceholder: "ex.: 850",
      zip: "CEP do projeto (ZIP)",
      zipPlaceholder: "ex.: 07030",
      budget: "Faixa de orçamento",
      budgets: ["Ainda não sei", "Menos de $5.000", "$5.000 – $15.000", "$15.000 – $50.000", "Mais de $50.000"],
      details: "Detalhes do projeto",
      detailsPlaceholder: "Cômodos ou unidades, piso atual, prazo, tudo o que devemos saber",
      files: "Fotos ou plantas (opcional)",
      filesHint: "Até {max} arquivos. As fotos são reduzidas automaticamente antes do envio.",
      filesTooMany: "{count} arquivos selecionados. Escolha até {max}.",
      name: "Nome",
      phone: "Telefone",
      email: "E-mail",
      privacy: "Usamos seus dados apenas para preparar o seu orçamento.",
      send: "Enviar meu pedido",
      sending: "Enviando…",
      call: "Ligar para {phone}",
      errors: {
        too_many_files: "Anexe no máximo {max} arquivos.",
        files_too_large: "Os arquivos são grandes demais para enviar juntos. Tente menos fotos ou mande por e-mail.",
        file_type: "Apenas fotos (JPG, PNG, HEIC) e plantas em PDF, por favor.",
        missing_fields: "Informe seu nome, telefone e um e-mail válido.",
        generic: "Não conseguimos enviar o seu pedido agora. Tente de novo ou ligue para nós.",
      },
    },
  },

  home: {
    meta: { title: "Instalação de pisos em NJ, NY e PA | YHWH TRUERISE" },
    hero: {
      imageAlt: "Piso de madeira finalizado em um cômodo claro e vazio",
      titleLine1: "Não só instalamos pisos.",
      titleLine2: "Mantemos seus projetos andando.",
      lede:
        "Instalação, remoção e reparo profissional de pisos para administradores de imóveis, empreiteiros e proprietários. Já tem o piso? Nós instalamos. Precisa do material também? Fornecemos e instalamos.",
      cta: "Orçar minha instalação",
      note: "Orçamento grátis · Instalação no mesmo dia ou no dia seguinte · Material e mão de obra detalhados",
      highlights: [
        "Residencial e comercial",
        "Só instalação, ou fornecimento e instalação",
        "Materiais exclusivos a preço de atacado",
        "Nova Jersey · Nova York · Pensilvânia",
      ],
    },
    marquee: {
      label: "Materiais que instalamos",
      items: ["Madeira", "Vinil de luxo (LVP)", "Porcelanato e cerâmica", "Carpete", "Placas de carpete", "Epóxi", "VCT"],
    },
    about: {
      eyebrow: "Sobre a YHWH TRUERISE",
      title: "Um trabalho que se mede pelo andamento do projeto.",
      lead:
        "Todo projeto é mais do que um piso. É o seu cronograma, o seu orçamento e o seu imóvel, por isso planejamos, comunicamos e entregamos com o mesmo cuidado que colocamos na instalação.",
      body:
        "A YHWH TRUERISE oferece instalação, remoção e reparo profissional de pisos para projetos residenciais e comerciais em Nova Jersey, Nova York e Pensilvânia.",
      imageAlt: "Instalador trabalhando em um piso de madeira",
      stats: [
        { value: "3", label: "Estados atendidos: NJ, NY e PA" },
        { value: "11", label: "Serviços de pisos, superfícies e acabamentos" },
        { value: "2", label: "Formas de trabalhar: só instalação, ou fornecimento e instalação" },
        { value: "1", label: "Contato único para todo o seu projeto" },
      ],
    },
    services: {
      eyebrow: "Nossos serviços",
      title: "Cada piso, feito\ncom precisão.",
      intro: "A instalação é o nosso foco. Cada serviço começa com a preparação certa e termina com uma vistoria final.",
    },
    catalog: { filterLabel: "Filtrar serviços", all: "Todos", flooring: "Pisos", renovation: "Reformas" },
    quote: {
      eyebrow: "Seu orçamento, do seu jeito",
      title: "Receba o orçamento da sua instalação em 30 segundos.",
      text:
        "Já tem o piso? Escolha Só instalação e veja o seu preço inicial na hora. Precisa do material também ou de um orçamento comercial? Envie o seu projeto e respondemos com um orçamento por escrito.",
      primary: "Ver meu preço de instalação",
      secondary: "Orçar fornecimento + instalação",
    },
    quoteOptions: [
      { title: "Só instalação · Pessoa física", text: "Preço na hora, on-line, para casas e projetos pessoais" },
      { title: "Só instalação · Comercial", text: "Empresas, administradores de imóveis e empreiteiros" },
      { title: "Fornecimento e instalação", text: "Materiais exclusivos a preço de atacado, para qualquer orçamento" },
    ],
    howWeWork: {
      eyebrow: "Como trabalhamos com você",
      titleLines: ["Só instalação, ou", "fornecimento e instalação."],
      titleAccent: "Você escolhe.",
      intro:
        "A instalação é o nosso foco. Quando você também precisa do material, compramos a preço de atacado com desconto, incluindo linhas exclusivas, e instalamos com um único orçamento: uma só equipe responsável do início ao fim.",
      compare: "Compare as duas opções em detalhe →",
      note: "Disponibilidade do material, prazos de entrega e garantias dependem do fabricante e são confirmados em cada orçamento.",
    },
    workOptions: {
      install: {
        eyebrow: "Você tem o piso",
        badge: "Nosso serviço principal",
        title: "Só instalação",
        text: "Cuidamos da remoção, da preparação da superfície e da instalação, e confirmamos as quantidades antes de começar.",
        items: [
          "Remoção e descarte do piso antigo",
          "Verificação do contrapiso e preparação da superfície",
          "Instalação conforme as especificações do fabricante",
          "Vistoria final e limpeza",
        ],
        cta: "Orçamento de instalação",
      },
      supply: {
        eyebrow: "Material + mão de obra",
        title: "Fornecimento e instalação",
        text: "Ajudamos você a escolher o material para o espaço, o orçamento e o uso; depois pedimos a quantidade certa e instalamos.",
        items: [
          "Tudo o que está em Só instalação",
          "Recomendação de material para o seu espaço",
          "Medido, pedido e entregue por nós",
          "Material e mão de obra detalhados em um só orçamento",
        ],
        cta: "Orçar fornecimento + instalação",
      },
      unsure: {
        eyebrow: "Ainda decidindo",
        title: "Ainda não sei",
        text: "Conte sobre o espaço, como ele é usado e o seu prazo. Recomendamos a opção e o material certos.",
        items: ["Visita técnica e medições", "Opções para o seu orçamento e uso", "As duas opções orçadas, se quiser comparar", "Sem compromisso"],
        cta: "Descrever meu projeto",
      },
    },
    whyUs: {
      eyebrow: "Por que a YHWH TRUERISE",
      title: "Assim é trabalhar com a YHWH TRUERISE.",
      text: "Sem achismos e sem surpresas: uma experiência baseada em compromissos claros e execução confiável.",
      imageAlt: "Instalador colocando a manta do carpete em um quarto",
    },
    commitments: [
      { title: "Um orçamento claro", text: "Escopo, materiais, preparação e datas por escrito antes de começar." },
      { title: "Um contato único", text: "Você sempre sabe com quem falar e qual é o próximo passo." },
      { title: "Preparação antes de instalar", text: "Verificamos as condições primeiro, para o piso durar." },
      { title: "Um final documentado", text: "Vistoria final, limpeza e fotos de antes e depois." },
    ],
    process: {
      eyebrow: "Nosso processo",
      title: "Simples, do início ao fim.",
      intro: "Cinco etapas, as mesmas em todo trabalho, para você sempre saber em que ponto está o seu projeto.",
      link: "Ver cada etapa em detalhe →",
      steps: [
        { title: "Avaliar", text: "Inspecionamos o espaço, o piso existente e o contrapiso antes de recomendar qualquer coisa." },
        { title: "Definir", text: "Escopo, materiais, orçamento e datas estimadas por escrito." },
        { title: "Preparar", text: "Equipe, materiais, acesso e preparação coordenados antes do primeiro dia." },
        { title: "Executar", text: "Instalação profissional, com avisos quando algo precisa da sua atenção." },
        { title: "Verificar", text: "Inspeção, limpeza, fotos e uma vistoria final com você." },
      ],
    },
    reels: {
      eyebrow: "Projetos reais, equipes reais",
      title: "Veja nosso trabalho\nem ação.",
      intro: "Instalações reais das nossas obras: a preparação, os detalhes e o piso pronto.",
      button: "Ver nosso trabalho",
      play: "Reproduzir vídeo do projeto {n}",
    },
    comparison: {
      eyebrow: "Por que nós e não outros",
      title: "A diferença está\nem como trabalhamos.",
      intro: "Muita gente consegue colocar um piso. Veja o que você recebe com a YHWH TRUERISE e que normalmente não encontra.",
      included: "Incluído",
      includedMobile: "YHWH TRUERISE: incluído",
      others: "Outras empresas de pisos",
      othersShort: "Outras empresas: ",
      whatYouGet: "O que você recebe",
      rows: [
        ["Preço de instalação na hora, on-line", "Ligar e esperar por um preço"],
        ["Medição grátis e orçamento detalhado por escrito", "Um valor dito de boca"],
        ["Instalação no mesmo dia ou no dia seguinte", "Semanas de espera"],
        ["Materiais exclusivos a preço de atacado com desconto", "Preço de loja, ou só instalação"],
        ["Opções para todo orçamento, lado a lado", "Uma só opção, pegar ou largar"],
        ["Contrapiso verificado e preparado antes de instalar", "Preparação pulada para ganhar tempo"],
        ["Um contato único do orçamento à vistoria final", "Uma pessoa diferente a cada ligação"],
        ["Vistoria final com fotos de antes e depois", "Acaba quando o caminhão vai embora"],
      ],
    },
    commercial: {
      eyebrow: "Pisos comerciais",
      title: "Soluções de pisos que mantêm seus imóveis funcionando.",
      text: "Instalação, troca e reparo coordenados para escritórios, lojas, imóveis multifamiliares e outros projetos comerciais.",
      imageAlt: "Autonivelante aplicado em um espaço comercial",
      button: "Serviços comerciais",
    },
    commercialChecks: [
      "Escopo por escrito com inclusões e exclusões",
      "Material e mão de obra detalhados",
      "Um contato designado",
      "Vistoria final com fotos",
    ],
    audiences: {
      pm: {
        title: "Administradores de imóveis",
        tagline: "Unidades prontas. Operação funcionando.",
        tags: ["Troca de inquilinos", "Áreas comuns", "Trabalho recorrente", "Acesso combinado com inquilinos"],
      },
      gc: {
        title: "Empreiteiros gerais",
        tagline: "Um parceiro de pisos em quem confiar.",
        tags: ["Escopo a partir das suas plantas", "O seu cronograma", "Avisos ao mestre de obras", "Entrega limpa"],
      },
      biz: {
        title: "Donos de empresas",
        tagline: "Um espaço renovado com menos transtorno.",
        tags: ["Escritórios", "Lojas", "Horários planejados", "Trabalho em etapas"],
      },
    },
    reviews: {
      eyebrow: "Avaliações de clientes",
      title: "O que nossos clientes dizem.",
      intro: "Avaliações verificadas de projetos concluídos.",
      stars: "5 de 5 estrelas",
      items: [
        { quote: "Avaliação real de cliente: qual era o projeto, como foi e o resultado.", name: "Nome do cliente", meta: "Função · Cidade, Estado · Google" },
        {
          quote: "Avaliação real de cliente: de preferência de um administrador de imóveis ou empreiteiro sobre prazos e comunicação.",
          name: "Nome do cliente",
          meta: "Função · Cidade, Estado · Google",
        },
        { quote: "Avaliação real de cliente: um proprietário sobre a experiência na própria casa.", name: "Nome do cliente", meta: "Função · Cidade, Estado · Google" },
      ],
    },
    area: {
      eyebrow: "Área de atendimento",
      title: "Atendendo com orgulho Nova Jersey, Nova York e Pensilvânia.",
      text: "Estamos em Nova Jersey. Se o seu projeto fica fora da nossa área habitual, consulte-nos sobre a sua localização.",
      imageAlt: "Mapa emoldurado de Nova York, Nova Jersey e Pensilvânia em uma sala",
      states: ["Nova Jersey", "Nova York", "Pensilvânia"],
      button: "Consultar minha localização",
    },
    purpose: {
      label: "Nosso compromisso",
      seal: "Yhwh Truerise com propósito",
      line1: "Precisão em cada detalhe.",
      line2: "Integridade em cada compromisso.",
      promises: ["Orçamento grátis e sem compromisso", "Escopo por escrito", "Material e mão de obra detalhados"],
    },
    faq: {
      eyebrow: "Perguntas frequentes",
      title: "Perguntas respondidas.",
      text: "Ainda tem alguma dúvida? Envie os detalhes do seu projeto e respondemos junto com o seu orçamento.",
      whatsapp: "Falar no WhatsApp",
    },
  },

  servicesPage: {
    meta: {
      title: "Serviços de pisos em NJ, NY e PA | YHWH TRUERISE",
      description:
        "Madeira, vinil de luxo, porcelanato, carpete, epóxi e pisos comerciais, além de escadas, restauração e reformas em Nova Jersey, Nova York e Pensilvânia.",
    },
    hero: {
      imageAlt: "Piso recém-instalado em um ambiente iluminado",
      eyebrow: "Nossos serviços",
      title: [{ text: "Cada piso, feito\ncom " }, { text: "precisão." }],
      lede: "A instalação é o nosso foco. Conheça o que instalamos, reparamos e reformamos, e peça um orçamento por escrito para o seu projeto.",
      stats: [
        { value: "11", label: "Serviços de pisos, superfícies e acabamentos" },
        { value: "3", label: "Estados atendidos: NJ, NY e PA" },
        { value: "2", label: "Formas de trabalhar: só instalação, ou fornecimento e instalação" },
        { value: "1", label: "Contato único para todo o seu projeto" },
      ],
    },
    catalog: {
      eyebrow: "Navegue por categoria",
      title: "Serviços de pisos\ne reformas.",
      intro: "Escolha um serviço para ver o que inclui, para quem é indicado e como conseguir um orçamento grátis.",
    },
    included: {
      eyebrow: "O que está incluído",
      title: "O que toda\ninstalação\ninclui.",
      text: "Seja qual for o material, o trabalho segue o mesmo padrão, para o piso ficar bonito no primeiro dia e durar.",
      imageAlt: "Instalação de piso finalizada",
      items: [
        { title: "Avaliação do local e medições", text: "Medimos o espaço e verificamos o piso existente antes de recomendar qualquer coisa." },
        { title: "Remoção e descarte", text: "Piso antigo retirado e levado embora quando faz parte do escopo." },
        { title: "Verificação do contrapiso e preparação", text: "Corrigimos as condições que definem quanto tempo um piso dura." },
        { title: "Instalação conforme o fabricante", text: "Paginação, transições e acabamentos limpos, instalados como o produto exige." },
        { title: "Limpeza, vistoria e fotos", text: "Espaço organizado, vistoria final com você e fotos de antes e depois." },
      ],
    },
    materials: {
      eyebrow: "Materiais",
      title: "Pisos que instalamos.",
      intro: "Traga seu próprio material ou deixe que a gente compre. De qualquer forma, confirmamos que ele é adequado ao espaço antes de instalar.",
      action: "Precisa do material também?",
      items: [
        { title: "Madeira", text: "Maciça e engenheirada" },
        { title: "Vinil de luxo (LVP)", text: "Prático para espaços movimentados" },
        { title: "Porcelanato e cerâmica", text: "Pisos, entradas e banheiros" },
        { title: "Carpete", text: "Quartos e salas" },
        { title: "Placas de carpete", text: "Escritórios e multifamiliares" },
        { title: "Epóxi", text: "Garagens e áreas de serviço" },
        { title: "VCT", text: "Comercial e institucional" },
        { title: "Laminado", text: "Visual de madeira, preço baixo" },
        { title: "Vinil em manta", text: "Sem emendas, fácil de limpar" },
        { title: "SPC / WPC", text: "Régua de núcleo rígido" },
      ],
    },
    faq: {
      eyebrow: "Dúvidas sobre serviços",
      title: "Antes de agendar.",
      text: "Respostas rápidas sobre escopo e prazos. Mais nas nossas perguntas frequentes.",
    },
    final: {
      title: "Não sabe qual\npiso é o certo?",
      text: "Conte sobre o espaço e como ele é usado. Recomendamos opções e colocamos tudo por escrito.",
    },
    og: { eyebrow: "Nossos serviços", title: "Cada piso, feito com precisão." },
  },

  servicePageUi: {
    faqEyebrow: "Perguntas: {service}",
    imageAlt: "Projeto de {service}",
    detailAlt: "Detalhe de {service}",
    metaTitle: "{service} em NJ, NY e PA | YHWH TRUERISE",
    overview: "Visão geral",
    price: "Seu preço",
    fit: "É para você?",
    fitYes: "Ideal se",
    fitNo: "Considere outra opção se",
    benefits: "Benefícios",
    included: "O que está incluído",
    installOnly: { title: "Só instalação", text: "Você tem o material. Nós preparamos e instalamos." },
    supplyInstall: { title: "Fornecimento e instalação", text: "Ajudamos a escolher, pedimos e instalamos." },
    howItWorks: "Como funciona",
    howItWorksTitle: "Simples, do\ninício ao fim.",
    faqTitle: "Perguntas\nfrequentes.",
    faqText: "Tem uma dúvida sobre o seu espaço? Envie com os detalhes do projeto e respondemos junto com o seu orçamento.",
    related: "Serviços relacionados",
  },

  about: {
    meta: {
      title: "Sobre nossa empresa de pisos | YHWH TRUERISE",
      description:
        "A YHWH TRUERISE (antiga YHWH Carpeting LLC) instala, remove e repara pisos em Nova Jersey, Nova York e Pensilvânia. Construído com fé.",
    },
    og: { eyebrow: "Sobre nós", title: "Construído com fé. Finalizado com precisão." },
    hero: {
      imageAlt: "Equipe de pisos da YHWH TRUERISE em uma obra",
      crumb: "Sobre nós",
      eyebrow: "Sobre nós",
      title: [{ text: "Construído com fé.\n" }, { text: "Finalizado com\nprecisão." }],
      lede:
        "A YHWH TRUERISE é uma empresa de instalação de pisos que atende Nova Jersey, Nova York e Pensilvânia. Começamos como YHWH Carpeting LLC, e o nome ainda carrega a fé sobre a qual a empresa foi fundada: fazer o trabalho direito e honrar cada compromisso.",
      stats: [
        { value: "NJ · NY · PA", label: "Estados que atendemos" },
        { value: "11", label: "Serviços de pisos e reformas" },
        { value: "Mesmo dia", label: "ou no dia seguinte, quando disponível" },
        { value: "1", label: "Contato único por projeto" },
      ],
    },
    story: {
      imageAlt: "Equipe da YHWH TRUERISE trabalhando",
      eyebrow: "Nossa história",
      title: "De uma equipe\na um time com\nquem você pode contar.",
      p1: "Começamos como uma pequena equipe de instalação de carpetes e pisos, um trabalho de cada vez, para administradores de imóveis, empreiteiros e proprietários que precisavam de uma equipe confiável.",
      p2: "Hoje instalamos, removemos e reparamos pisos em casas, imóveis de aluguel, escritórios e imóveis comerciais, e também fornecemos o material a preço de atacado. O objetivo não mudou: facilitar cada projeto para quem nos contrata.",
      whyUs: "Por que nos escolher",
      process: "Nosso processo",
    },
    principles: {
      eyebrow: "Missão, visão e propósito",
      title: "O que move\nnosso trabalho.",
      intro: "Os princípios por trás de cada orçamento que escrevemos e de cada piso que instalamos.",
      items: [
        {
          label: "Nossa missão",
          text: "Entregar soluções de pisos e superfícies precisas e confiáveis, com mão de obra qualificada, execução eficiente e comunicação transparente.",
        },
        { label: "Nossa visão", text: "Ser um nome de confiança em pisos, superfícies e construção em todos os Estados Unidos." },
        {
          label: "Nosso propósito",
          text: "Gerar confiança por meio do trabalho bem feito, para que cada cliente se sinta seguro antes, durante e depois da obra.",
        },
      ],
      promise: "Nossa promessa",
      line1: "Precisão em cada detalhe.",
      line2: "Integridade em cada compromisso.",
    },
    values: {
      eyebrow: "Nossos valores",
      title: "Cinco valores,\nem todo trabalho.",
      intro: "Valores só importam se aparecem na obra. Veja como cada um funciona na prática.",
      items: [
        { title: "Integridade", text: "Propostas claras, comunicação honesta e responsabilidade quando algo dá errado." },
        { title: "Precisão", text: "Avaliamos as condições, preparamos direito e inspecionamos antes de dar o trabalho por encerrado." },
        { title: "Excelência", text: "Padrões profissionais, as técnicas certas e um trabalho limpo e cuidadoso." },
        { title: "Eficiência", text: "Bom planejamento e equipes coordenadas, para o projeto avançar sem atrasos evitáveis." },
        { title: "Propósito", text: "Relações de longo prazo, respeito às pessoas e decisões responsáveis." },
      ],
    },
    reasons: {
      eyebrow: "Por que nos escolher",
      title: "Por que escolher\na YHWH TRUERISE?",
      intro: "Seis motivos pelos quais proprietários, administradores de imóveis e empreiteiros nos escolhem em vez de outras empresas.",
      items: [
        { title: "Preço de instalação na hora", text: "Clientes pessoa física veem o preço de só instalação on-line em segundos. Sem esperar retorno." },
        { title: "Materiais exclusivos, preço de atacado", text: "Linhas da nossa rede de fornecedores que as grandes lojas não têm, a preço de atacado com desconto." },
        { title: "Início no mesmo dia ou no seguinte", text: "Com equipe e material disponíveis, começamos rápido: aluguéis, trocas de inquilinos e urgências." },
        { title: "Tudo por escrito", text: "Medição grátis e orçamento detalhado por escrito antes de qualquer trabalho. Sem surpresas." },
        { title: "Preparação bem feita", text: "Verificamos e preparamos o contrapiso primeiro, porque é isso que faz o piso durar." },
        { title: "Um contato único", text: "Uma pessoa mantém você informado do orçamento até a vistoria final e as fotos." },
      ],
    },
    comparison: {
      eyebrow: "Lado a lado",
      title: "YHWH TRUERISE\nvs. outras empresas\nde pisos.",
      intro: "Muitas empresas conseguem colocar um piso. Veja o que você recebe conosco e que normalmente não encontra.",
    },
    crew: {
      eyebrow: "Conheça a equipe",
      title: "As pessoas\npor trás do seu piso.",
      intro: "Imagens reais das nossas obras. Um vídeo curto gera mais confiança do que qualquer frase que a gente possa escrever.",
    },
    final: {
      title: "Vamos falar sobre\no seu projeto.",
      text: "Conte sobre o espaço e o seu prazo. Colocamos o escopo e o preço por escrito.",
    },
  },

  commercial: {
    meta: {
      title: "Pisos comerciais em NJ, NY e PA | YHWH TRUERISE",
      description:
        "Instalação e reparo de pisos comerciais para escritórios, lojas e multifamiliares em NJ, NY e PA, com escopo por escrito e horários conforme sua operação.",
    },
    og: { eyebrow: "Pisos comerciais", title: "Soluções de pisos que mantêm seus imóveis funcionando." },
    hero: {
      imageAlt: "Equipe preparando o contrapiso em um espaço comercial",
      crumb: "Comercial",
      eyebrow: "Pisos comerciais",
      title: [{ text: "Soluções de pisos\nque mantêm\nseus imóveis " }, { text: "funcionando." }],
      lede: "Instalação, troca e reparo coordenados para escritórios, lojas, imóveis multifamiliares e outros projetos comerciais.",
    },
    audiences: {
      eyebrow: "Com quem trabalhamos",
      title: "Pensado para como\nseu imóvel funciona.",
      intro: "Cada equipe precisa de algo diferente de um parceiro de pisos. Veja o que cada uma recebe.",
    },
    propertyTypes: {
      eyebrow: "Tipos de imóvel",
      title: "Onde instalamos.",
      intro: "Da troca de uma única unidade à substituição completa de áreas comuns.",
      items: [
        { title: "Escritórios", text: "Placas de carpete, LVP e VCT para áreas de trabalho e salas." },
        { title: "Lojas", text: "Pisos resistentes para áreas de atendimento." },
        { title: "Unidades multifamiliares", text: "Trocas e substituições, unidade por unidade." },
        { title: "Áreas comuns e corredores", text: "Halls, corredores e espaços compartilhados." },
        { title: "Obras e reformas", text: "Escopos de piso dentro de um projeto maior." },
        { title: "Outros comerciais", text: "Conte sobre o espaço e confirmamos se atendemos." },
      ],
    },
    process: {
      imageAlt: "Remoção de revestimento antigo em um espaço comercial",
      eyebrow: "Como funcionam os projetos comerciais",
      title: "Escopo claro.\nCronograma prático.",
      text: "Trabalhos comerciais envolvem mais pessoas. Mantemos o escopo, o cronograma e os avisos em um só lugar.",
      items: [
        { title: "Visita e análise de plantas", text: "Analisamos o espaço, suas plantas e o acesso antes de orçar." },
        { title: "Escopo por escrito", text: "Inclusões, exclusões, material e mão de obra detalhados." },
        { title: "Cronograma conforme a operação", text: "Etapas e acesso planejados com a sua equipe." },
        { title: "Vistoria e fotos", text: "Vistoria final e registro de antes e depois." },
      ],
    },
    featured: {
      eyebrow: "Projeto em destaque",
      title: "Comercial:\nantes e depois.",
      intro: "Arraste o controle para comparar.",
      alt: "Piso comercial",
      name: "Nome do projeto",
      type: "Escritório · Placas de carpete",
      place: "Cidade, NJ · prazo",
      summaryEyebrow: "Resumo do projeto",
      summary: "Breve resumo do escopo, do desafio e do resultado. Substituir por um projeto comercial real.",
      facts: [
        ["Imóvel", "Escritório · Cidade, NJ"],
        ["Escopo", "Remoção, preparação, instalação de placas de carpete"],
        ["Prazo", "— semanas"],
      ],
    },
    quote: {
      eyebrow: "Orçamento comercial",
      title: "Precisa de um preço para o seu imóvel?",
      text: "Envie os detalhes do seu projeto e respondemos com um escopo e um preço por escrito.",
      highlight: "Trabalhos em várias unidades ou recorrentes podem ter tarifa de contrato após uma visita.",
      button: "Pedir orçamento comercial",
    },
    faq: {
      eyebrow: "Dúvidas comerciais",
      title: "Para equipes de\nimóveis e obras.",
      text: "Envie suas plantas ou uma lista de unidades e montamos um escopo por escrito.",
      first: {
        q: "Vocês trabalham com administradores de imóveis e empreiteiros gerais?",
        a: "Sim. Trabalhamos em trocas de unidades, áreas comuns e escopos de piso dentro de projetos maiores.",
      },
    },
    final: {
      title: "Tem um\nprojeto\ncomercial\nchegando?",
      text: "Envie o tipo de imóvel, o escopo e o seu prazo. Voltamos com um escopo e um orçamento por escrito.",
    },
  },

  processPage: {
    meta: {
      title: "Nosso processo de instalação de pisos | YHWH TRUERISE",
      description:
        "Avaliar, definir, preparar, executar e verificar: as mesmas cinco etapas em todo trabalho, para você sempre saber em que ponto está o seu projeto.",
    },
    og: { eyebrow: "Nosso processo", title: "Simples, do início ao fim." },
    hero: {
      imageAlt: "Instalação de piso em andamento",
      crumb: "Processo",
      eyebrow: "Nosso processo",
      title: [{ text: "Simples, do início\n" }, { text: "ao fim." }],
      lede: "Cinco etapas, as mesmas em todo trabalho, para você sempre saber em que ponto está o seu projeto e o que vem a seguir.",
      stats: [
        { value: "01", label: "Avaliar" },
        { value: "02", label: "Definir" },
        { value: "03", label: "Preparar" },
        { value: "04 · 05", label: "Executar e verificar" },
      ],
    },
    stepsLabel: "As cinco etapas",
    steps: [
      {
        title: "Avaliar",
        text: "Visitamos o espaço, medimos e inspecionamos o piso existente e o contrapiso antes de recomendar qualquer coisa.",
        checks: ["Medições e fotos", "Verificação do piso existente e do contrapiso", "Seus objetivos, orçamento e prazos", "Apontamos o que afeta a instalação"],
      },
      {
        title: "Definir",
        text: "Você recebe um orçamento por escrito com o escopo, os materiais, o custo e as datas estimadas antes de qualquer trabalho.",
        checks: ["Escopo com inclusões e exclusões", "Material e mão de obra detalhados", "Datas estimadas", "Só instalação, ou fornecimento e instalação"],
      },
      {
        title: "Preparar",
        text: "Equipe, materiais, acesso e preparação são coordenados antes do primeiro dia, para começar no prazo.",
        checks: ["Material pedido e entregue", "Equipe e cronograma confirmados", "Acesso e proteção planejados", "Remoção e preparação da superfície"],
      },
      {
        title: "Executar",
        text: "Instalação profissional conforme as especificações do fabricante, com avisos quando algo precisa da sua atenção.",
        checks: ["Instalação conforme o fabricante", "Transições e acabamentos limpos", "Avisos quando há decisões a tomar", "Área de trabalho organizada todo dia"],
      },
      {
        title: "Verificar",
        text: "Inspecionamos o trabalho, limpamos, registramos o resultado e percorremos o espaço pronto com você.",
        checks: ["Inspeção final", "Limpeza", "Fotos de antes e depois", "Vistoria com você"],
      },
    ],
    commitments: {
      eyebrow: "O que esperar",
      title: "Nossos compromissos\nem todo trabalho.",
      intro: "Sem achismos e sem surpresas: uma experiência baseada em compromissos claros e execução confiável.",
    },
    final: {
      title: "Pronto para\no primeiro passo?",
      text: "Envie os detalhes e algumas fotos. Agendamos a avaliação e colocamos o plano por escrito.",
    },
  },

  supply: {
    meta: {
      title: "Fornecimento e instalação de pisos a preço de atacado | YHWH TRUERISE",
      description:
        "Linhas exclusivas de pisos a preço de atacado com desconto: medidas, pedidas, entregues e instaladas com um só orçamento em NJ, NY e PA.",
    },
    og: { eyebrow: "Fornecimento e instalação", title: "Pisos exclusivos, preço de atacado." },
    hero: {
      imageAlt: "Material de piso pronto para instalar",
      crumb: "Fornecimento e instalação",
      eyebrow: "Fornecimento e instalação",
      title: [{ text: "Pisos exclusivos,\n" }, { text: "preço de atacado." }],
      lede:
        "Compramos pisos pela nossa rede de fornecedores, incluindo linhas exclusivas que você não encontra nas grandes lojas, a preço de atacado com desconto, e repassamos a economia para você. Seja qual for o seu orçamento, encontramos o piso certo e instalamos com um só orçamento.",
      checks: ["Linhas de material exclusivas", "Preço de atacado com desconto", "Todo orçamento, sem exceção", "Material + mão de obra em um só orçamento"],
    },
    options: {
      eyebrow: "Veja o seu preço",
      title: "Como você quer\ntrabalhar conosco?",
      intro:
        "Escolha uma opção. Preços de só instalação para pessoa física aparecem na hora. Projetos comerciais e de fornecimento e instalação nos mandam uma mensagem para receber um orçamento por escrito.",
      items: [
        { eyebrow: "Você tem o piso", title: "Só instalação", text: "Removemos, preparamos e instalamos. Projetos de pessoa física veem o preço na hora." },
        { eyebrow: "Material + mão de obra", title: "Fornecimento e instalação", text: "Materiais exclusivos a preço de atacado, para qualquer orçamento, em um só orçamento." },
      ],
    },
    reasons: {
      eyebrow: "Por que comprar conosco",
      title: "Material melhor.\nPreço melhor.\nUma só equipe.",
      intro: "Comprar o piso da mesma equipe que instala economiza dinheiro, idas à loja e o risco de pedir a coisa errada.",
      items: [
        { title: "Linhas exclusivas", text: "Coleções da nossa rede de fornecedores que as grandes lojas não têm." },
        { title: "Preço de atacado com desconto", text: "Compramos a preço de empreiteiro e repassamos o desconto, detalhado no seu orçamento." },
        { title: "A quantidade certa", text: "Medimos e pedimos o que a obra precisa, com a sobra certa. Sem comprar a mais." },
        { title: "Pronto no dia da instalação", text: "O material chega junto com a equipe, e conferimos antes de assentar." },
      ],
    },
    budget: {
      eyebrow: "Todo orçamento",
      title: "Diga o seu orçamento.\nA gente faz dar certo.",
      intro: "Não recusamos projetos por causa do orçamento. Mostramos o que cada faixa oferece, lado a lado, e você escolhe.",
      note: "Toda faixa é instalada pela mesma equipe, com o mesmo padrão. Já tem o material?",
      link: "Veja na hora o seu preço de instalação",
    },
    comparison: {
      eyebrow: "Lado a lado",
      title: "Comprar por conta própria vs.\ncomprar conosco.",
      intro: "A instalação é a mesma. A diferença está no quanto você paga pelo piso, nas opções que tem e em quem cuida de tudo.",
      compare: "Comparar",
      whatYouGet: "O que você recebe",
      ownEyebrow: "Você tem o piso",
      own: "Só instalação",
      oursEyebrow: "Material + mão de obra",
      ours: "Fornecimento e instalação",
      ownShort: "Só instalação",
      oursShort: "Fornecimento e instalação",
      getMyPrice: "Ver meu preço",
      rows: [
        ["Preço do material", "Preço de loja", "Preço de atacado com desconto"],
        ["Variedade", "O que a loja tiver em estoque", "Linhas exclusivas da nossa rede de fornecedores, além das principais marcas"],
        ["Orçamento", "Você pesquisa por conta própria", "Opções para todo orçamento, lado a lado"],
        ["Quantidades", "Confirmamos antes de começar", "Medimos e pedimos a quantidade certa"],
        ["Entrega", "Você organiza", "Coordenada com a data da instalação"],
        ["Orçamento", "Mão de obra, preparação e remoção", "Material e mão de obra detalhados em um só orçamento"],
        ["Instalação", "Mesma equipe, mesmo padrão", "Mesma equipe, mesmo padrão"],
      ],
    },
    steps: {
      eyebrow: "Como funciona o fornecimento",
      title: "Das amostras\nao piso pronto.",
      intro: "Quatro etapas quando fornecemos o material. Você vê as opções, aprova por escrito e nós cuidamos do resto.",
      items: [
        { title: "Medir e avaliar", text: "Medimos, verificamos o contrapiso e entendemos como o espaço é usado." },
        { title: "Escolher o material", text: "Opções para o seu espaço, orçamento e uso, com amostras quando disponíveis." },
        { title: "Pedir e entregar", text: "Pedimos a quantidade certa e coordenamos a entrega com a data da instalação." },
        { title: "Instalar e vistoriar", text: "Instalação conforme o fabricante, limpeza e uma vistoria final com você." },
      ],
    },
    materials: {
      eyebrow: "Materiais que fornecemos",
      title: "Opções para todo\nespaço e orçamento.",
      intro: "Linhas exclusivas e de marca a preço de atacado com desconto. Recomendamos pelo tráfego, umidade e manutenção, não só pela aparência.",
      items: [
        { title: "Madeira", tagline: "Maciça e engenheirada", tags: ["Salas", "Quartos", "Salas de jantar"] },
        { title: "Vinil de luxo (LVP)", tagline: "Prático e resistente no dia a dia", tags: ["Cozinhas", "Aluguéis", "Casas movimentadas"] },
        { title: "Porcelanato e cerâmica", tagline: "Preciso e duradouro", tags: ["Banheiros", "Entradas", "Cozinhas"] },
        { title: "Carpete e placas", tagline: "Conforto e troca fácil", tags: ["Quartos", "Escritórios", "Multifamiliares"] },
        { title: "Laminado e SPC / WPC", tagline: "Visual de madeira, núcleo rígido", tags: ["Porões", "Reformas", "Projetos econômicos"] },
        { title: "Sistemas de epóxi", tagline: "Planejados conforme a base", tags: ["Garagens", "Áreas de serviço", "Comercial leve"] },
      ],
    },
    faq: {
      eyebrow: "Dúvidas sobre fornecimento",
      title: "Dúvidas sobre\nmateriais,\nrespondidas.",
      text: "Não sabe se compra o piso por conta própria? Pergunte antes de fazer o pedido.",
      first: {
        q: "Como vocês conseguem oferecer material com desconto?",
        a: "Compramos pela nossa rede de fornecedores a preço de atacado e repassamos o desconto para você. Material e mão de obra são detalhados, então você vê exatamente quanto paga pelo piso.",
      },
    },
    final: {
      title: "Diga o seu\norçamento. Mostramos\no que ele\nconsegue.",
      text: "Envie as medidas dos cômodos, algumas fotos e o seu orçamento. Recomendamos opções e orçamos material e mão de obra em um só orçamento.",
      secondary: "Preço de só instalação",
    },
  },

  faq: {
    supplyOrInstall: {
      q: "Vocês fornecem o piso ou só instalam?",
      a: "Os dois. A instalação é o nosso serviço principal, e também podemos comprar o piso e instalar com um só orçamento. Com Fornecimento e instalação, ajudamos você a escolher o material certo, pedimos a quantidade correta, coordenamos a entrega e cuidamos da instalação.",
    },
    ownFlooring: {
      q: "Posso comprar meu próprio piso e a YHWH TRUERISE instala?",
      a: "Sim. O serviço Só instalação foi pensado para clientes que já têm o piso. Cuidamos da remoção necessária, da preparação da superfície, da instalação, da limpeza e da vistoria final.",
    },
    types: {
      q: "Que tipos de piso vocês instalam?",
      a: "Instalamos madeira maciça, madeira engenheirada, vinil de luxo (LVP), cerâmica e porcelanato, carpete, placas de carpete, epóxi e VCT. Também oferecemos serviços relacionados de escadas, corrimãos, superfícies e acabamentos.",
    },
    estimateIncludes: {
      q: "O que está incluído no orçamento?",
      a: "O orçamento por escrito descreve o escopo do projeto, os materiais, a preparação e as datas estimadas. Material e mão de obra são detalhados separadamente, para você entender claramente o que está pagando.",
    },
    freeEstimate: {
      q: "O orçamento é grátis?",
      a: "Sim. Fazemos orçamentos grátis e sem compromisso. Quanto mais informações você enviar, como medidas, fotos, plantas, especificações do piso e o CEP do projeto, mais preciso será o seu orçamento.",
    },
    subfloor: {
      q: "Vocês verificam o contrapiso antes de instalar?",
      a: "Sim. Inspecionamos o piso existente e o contrapiso antes da instalação. Se for preciso preparar ou corrigir algo, identificamos antes de instalar, para o projeto começar bem preparado.",
    },
    removal: {
      q: "Vocês removem o piso existente?",
      a: "Sim. A remoção do piso existente pode fazer parte do seu projeto. Dependendo do escopo, também podemos coordenar o descarte do material retirado.",
    },
    start: {
      q: "Em quanto tempo vocês conseguem começar a instalação?",
      a: "Dependendo do projeto, da disponibilidade do material e da equipe, e das condições do local, pode haver instalação no mesmo dia ou no dia seguinte. A data estimada de instalação vem no orçamento por escrito.",
    },
    commercial: {
      q: "Vocês atendem imóveis comerciais e prédios multifamiliares?",
      a: "Sim. Trabalhamos com administradores de imóveis, empreiteiros gerais, donos de empresas e imóveis multifamiliares. Nosso trabalho comercial inclui escritórios, lojas, troca de unidades, áreas comuns, substituições, reparos e projetos recorrentes.",
    },
    gcPlans: {
      q: "Vocês trabalham com as plantas e o cronograma de um empreiteiro geral?",
      a: "Sim. Trabalhamos a partir das suas plantas e de um escopo definido, coordenando com o cronograma e as exigências da obra. Entregamos um escopo claro por escrito, preços detalhados, um contato designado e uma entrega final limpa.",
    },
    chooseFlooring: {
      q: "Vocês podem me ajudar a escolher o piso certo?",
      a: "Com certeza. Se não sabe qual piso combina com o seu espaço, conte como a área será usada, o visual que prefere, o seu orçamento e o seu prazo. Recomendamos opções adequadas e, se quiser, várias alternativas para comparar.",
    },
    materialAndInstall: {
      q: "Vocês orçam o material e a instalação juntos?",
      a: "Sim. Com Fornecimento e instalação, material e mão de obra são detalhados separadamente em um só orçamento. Assim você vê exatamente o que paga, enquanto a compra e a instalação ficam coordenadas por uma só equipe.",
    },
    problemFound: {
      q: "E se vocês encontrarem um problema no piso ou no contrapiso durante o projeto?",
      a: "Se identificarmos uma condição que possa afetar a instalação ou o resultado final, avisamos antes de fazer qualquer trabalho adicional. Explicamos o que precisa ser resolvido e o próximo passo antes de continuar.",
    },
    areas: {
      q: "Quais regiões vocês atendem?",
      a: "Estamos em Nova Jersey e atendemos Nova Jersey, Nova York e Pensilvânia. Se o seu projeto fica fora da nossa área habitual, fale conosco com o CEP do projeto e confirmamos se podemos atender a sua localização.",
    },
    afterInstall: {
      q: "O que acontece depois que a instalação termina?",
      a: "Fazemos a inspeção final, a limpeza e uma vistoria com você. Quando faz sentido, também registramos o projeto pronto com fotos de antes e depois, para o trabalho ficar bem documentado.",
    },
  },

  services: {
    "hardwood-flooring": {
      title: "Pisos de madeira",
      tagline: "Caráter natural. Instalação precisa.",
      description: "Madeira maciça e engenheirada com preparação cuidadosa, transições limpas e acabamento caprichado.",
      metaDescription:
        "Instalação de pisos de madeira maciça e engenheirada em NJ, NY e PA, sobre contrapiso bem preparado e com transições limpas. Orçamento grátis.",
    },
    "luxury-vinyl-plank": {
      title: "Vinil de luxo (LVP)",
      tagline: "Resistência no dia a dia, instalada com cuidado.",
      description: "O visual de materiais naturais com desempenho prático, instalado com atenção à paginação, ao contrapiso e às transições.",
      metaDescription:
        "Instalação de vinil de luxo (LVP) em NJ, NY e PA para casas, aluguéis e escritórios. Preparação do contrapiso, paginação limpa e orçamento grátis.",
    },
    "tile-flooring": {
      title: "Porcelanato e cerâmica",
      tagline: "Linhas precisas. Beleza duradoura.",
      description: "Cerâmica e porcelanato com preparação adequada, juntas uniformes e paginação alinhada.",
      metaDescription:
        "Instalação de pisos de cerâmica e porcelanato em NJ, NY e PA: cozinhas, banheiros e entradas, com boa preparação e linhas alinhadas. Orçamento grátis.",
    },
    "carpet-installation": {
      title: "Instalação de carpete",
      tagline: "Conforto, instalado por profissionais.",
      description: "Carpete residencial e comercial, ajustado às medidas do cômodo, à posição das emendas e às transições.",
      metaDescription:
        "Instalação de carpete residencial e comercial em NJ, NY e PA, com emendas bem posicionadas e transições limpas. Orçamento grátis por escrito.",
    },
    "carpet-tile-installation": {
      title: "Placas de carpete",
      tagline: "Pisos flexíveis para espaços movimentados.",
      description: "Placas de carpete modulares para escritórios e imóveis multifamiliares, bem alinhadas e fáceis de trocar por partes.",
      metaDescription:
        "Instalação de placas de carpete para escritórios e multifamiliares em NJ, NY e PA, alinhadas para trocas parciais fáceis. Orçamento grátis.",
    },
    "epoxy-flooring": {
      title: "Pisos de epóxi",
      tagline: "Um acabamento resistente, com visual marcante.",
      description: "Sistemas de epóxi para espaços residenciais, comerciais e de serviço adequados, planejados conforme o estado da base e a preparação.",
      metaDescription:
        "Revestimento epóxi para garagens, áreas de serviço e comércio leve em NJ, NY e PA, planejado conforme a preparação da base. Orçamento grátis.",
    },
    "commercial-flooring": {
      title: "Pisos comerciais",
      tagline: "Soluções de pisos que mantêm o negócio funcionando.",
      description:
        "Instalação, troca e reparo coordenados para escritórios, lojas e imóveis multifamiliares, com escopos claros e cronogramas práticos.",
      metaDescription:
        "Instalação, troca e reparo de pisos comerciais em NJ, NY e PA para escritórios, lojas e multifamiliares, com escopo claro por escrito.",
      cta: { label: "Projetos comerciais" },
    },
    "stairs-handrails": {
      title: "Escadas e corrimãos",
      tagline: "Detalhes Yhwh Truerise em cada degrau.",
      description: "Instalação ou melhoria de escadas e corrimãos, da escolha do material ao encaixe e acabamento cuidadosos.",
      metaDescription:
        "Instalação e melhoria de escadas e corrimãos em NJ, NY e PA, da escolha do material ao encaixe e acabamento. Orçamento grátis por escrito.",
    },
    "sanding-refinishing": {
      title: "Lixamento e restauração",
      tagline: "Renove a beleza da sua madeira.",
      description: "Lixamento e restauração para recuperar a madeira adequada, renovar o visual e prolongar a vida útil.",
      metaDescription:
        "Lixamento e restauração de pisos de madeira em NJ, NY e PA. Recupere pisos gastos, renove o acabamento e prolongue a vida útil. Orçamento grátis.",
    },
    "room-remodeling": {
      title: "Reforma de ambientes",
      tagline: "Renove os espaços que você usa todo dia.",
      description: "Melhorias internas que podem incluir pisos, superfícies, rodapés e outros acabamentos, conforme o escopo definido.",
      metaDescription:
        "Reforma de ambientes em NJ, NY e PA: pisos, superfícies, rodapés e acabamentos com um só escopo por escrito e um contato único. Orçamento grátis.",
    },
    "bathroom-remodeling": {
      title: "Reforma de banheiro",
      tagline: "Melhorias bem pensadas, executadas com cuidado.",
      description: "Revestimentos, pisos e acabamentos coordenados para banheiros confortáveis e funcionais, sujeitos a licenças e ao escopo.",
      metaDescription:
        "Reforma de banheiro em NJ, NY e PA: revestimentos, pisos e acabamentos coordenados para banheiros funcionais e confortáveis. Orçamento grátis.",
    },
  },

  servicePages,
};

export default pt;
