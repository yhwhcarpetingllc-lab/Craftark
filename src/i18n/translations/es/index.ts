import type { Translation } from "@/content";
import servicePages from "./service-pages";

/** Español (neutro, trato de "usted"). Mantiene la misma estructura que src/content (inglés). */
const es: Translation = {
  common: {
    brandTagline: "Construido sobre la fe. Terminado con precisión.",
    preloader: "Construido sobre la fe",
    homeLabel: "YHWH TRUERISE, inicio",
    nav: {
      services: "Servicios",
      supplyInstall: "Suministro e instalación",
      commercial: "Comercial",
      ourWork: "Nuestro trabajo",
      about: "Nosotros",
      ctaHome: "Cotizar mi instalación",
      cta: "Pedir presupuesto",
      mobileCtaHome: "Cotizar mi instalación",
      mobileCta: "Presupuesto gratis",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      orCall: "O llame al",
      call: "Llamar al {phone}",
      mainLabel: "Principal",
      mobileLabel: "Menú móvil",
    },
    language: {
      label: "Idioma",
      choose: "Elija su idioma",
      current: "Idioma actual: {language}. Cambiar idioma",
      names: { en: "Inglés", es: "Español", pt: "Portugués", ru: "Ruso", uk: "Ucraniano" },
    },
    buttons: {
      requestEstimate: "Pedir presupuesto",
      requestEstimateLower: "Pedir presupuesto",
      getFreeEstimate: "Presupuesto gratis",
      callPhone: "Llamar al {phone}",
      allFaqs: "Todas las preguntas",
      askAboutProject: "Consultar mi proyecto",
      startProject: "Iniciar mi proyecto",
      supplyInstallQuote: "Cotizar suministro + instalación",
      getMyInstallationPrice: "Ver mi precio de instalación",
      requestCommercialEstimate: "Pedir presupuesto comercial",
      allServices: "Todos los servicios",
      fullProcess: "Proceso completo",
      seeOurProcess: "Ver nuestro proceso",
      needMaterialToo: "¿También necesita el material?",
      viewService: "Ver servicio",
      seeService: "Ver {service} →",
    },
    crumbs: { home: "Inicio", services: "Servicios" },
    footer: {
      intro: "Instalación, retiro y reparación profesional de pisos en Nueva Jersey, Nueva York y Pensilvania.",
      servicesTitle: "Servicios",
      companyTitle: "Empresa",
      contactTitle: "Contacto",
      services: {
        hardwood: "Madera maciza",
        lvp: "Vinilo de lujo (LVP)",
        tile: "Cerámica y porcelanato",
        carpet: "Alfombra y losetas",
        epoxy: "Epoxi",
        remodeling: "Remodelación",
        all: "Todos los servicios",
      },
      company: {
        about: "Nosotros",
        work: "Nuestro trabajo",
        supply: "Suministro e instalación",
        commercial: "Comercial",
        process: "Proceso",
        faq: "Preguntas frecuentes",
      },
      location: "Nueva Jersey, EE. UU.",
      requestEstimate: "Pedir presupuesto",
      rights: "© 2026 YHWH TRUERISE. Todos los derechos reservados.",
      privacy: "Política de privacidad",
      terms: "Términos",
    },
    finalCta: {
      title: "¿Tiene un proyecto de pisos en camino?",
      text: "Envíenos los detalles y algunas fotos. Le responderemos con un alcance y un presupuesto claros.",
    },
    faq: {
      fallbackBefore: "Depende de su espacio y su proyecto.",
      fallbackLink: "Envíenos los detalles de su proyecto",
      fallbackAfter: "y le responderemos junto con su presupuesto.",
    },
    beforeAfter: {
      before: "Antes",
      after: "Después",
      beforeAlt: "{alt}, antes",
      afterAlt: "{alt}, después",
      drag: "Deslice para comparar el antes y el después",
    },
    stepLabel: "Paso {n}",
    stepBadge: "Paso 0{n}",
    stepAlt: "Paso {n}: {title}",
    notFound: {
      metaTitle: "Página no encontrada | YHWH TRUERISE",
      eyebrow: "Error 404",
      titleStart: "Esta página ",
      titleAccent: "no existe.",
      text: "Puede que el enlace sea antiguo o tenga un error. Empiece por uno de nuestros servicios o envíenos los detalles de su proyecto.",
      home: "Volver al inicio",
      services: "Nuestros servicios",
    },
    meta: {
      defaultTitle: "YHWH TRUERISE | Instalación de pisos en NJ, NY y PA",
      homeDescription:
        "Instalación, retiro y reparación de pisos en NJ, NY y PA para propietarios, administradores y contratistas. Solo instalación, o suministro e instalación.",
      businessDescription:
        "Instalación, retiro y reparación de pisos para propietarios, administradores de propiedades y contratistas en Nueva Jersey, Nueva York y Pensilvania.",
      manifestName: "YHWH TRUERISE Pisos",
    },
    og: {
      states: "Nueva Jersey · Nueva York · Pensilvania",
      freeEstimate: "Presupuesto gratis por escrito",
      homeEyebrow: "Instalación de pisos",
      homeTitle: "No solo instalamos pisos. Mantenemos sus proyectos en marcha.",
      homeAlt: "YHWH TRUERISE: instalación de pisos en NJ, NY y PA",
      serviceEyebrow: "Servicio · NJ · NY · PA",
      serviceAlt: "Servicio de pisos YHWH TRUERISE en NJ, NY y PA",
      servicesFallback: "Servicios de pisos",
    },
    form: {
      eyebrow: "Pedir presupuesto",
      title: "Cuéntenos sobre su proyecto.",
      intro: "Cuanto más sepamos, más preciso será su presupuesto. Las fotos y los planos ayudan.",
      checks: ["Presupuesto gratis y sin compromiso", "Alcance, materiales y fechas por escrito", "Solo instalación, o suministro e instalación"],
      preferTalk: "¿Prefiere hablar?",
      whatsapp: "Llame o escriba por WhatsApp",
      location: "Nueva Jersey",
      thanksTitle: "Gracias, recibimos su solicitud.",
      thanksText: "Revisaremos su proyecto y le responderemos con un alcance y un presupuesto claros.",
      honeypot: "Sitio web",
      roleLegend: "Soy",
      roles: ["Administrador de propiedades", "Contratista general", "Propietario de vivienda", "Dueño de negocio"],
      needLegend: "Necesito",
      needs: ["Solo instalación", "Suministro e instalación", "Aún no lo sé"],
      service: "Servicio",
      serviceDefault: "Instalación",
      property: "Tipo de propiedad",
      propertyTypes: ["Casa", "Apartamento / condominio", "Multifamiliar", "Oficina", "Local comercial", "Otro"],
      area: "Área aprox. (pies²)",
      areaPlaceholder: "p. ej. 850",
      zip: "Código postal (ZIP)",
      zipPlaceholder: "p. ej. 07030",
      budget: "Presupuesto estimado",
      budgets: ["Aún no lo sé", "Menos de $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "Más de $50,000"],
      details: "Detalles del proyecto",
      detailsPlaceholder: "Habitaciones o unidades, piso actual, plazos, cualquier cosa que debamos saber",
      files: "Fotos o planos (opcional)",
      filesHint: "Hasta {max} archivos. Las fotos se reducen automáticamente antes de enviarlas.",
      filesTooMany: "Seleccionó {count} archivos. Elija hasta {max}.",
      name: "Nombre",
      phone: "Teléfono",
      email: "Correo electrónico",
      privacy: "Usamos sus datos solo para preparar su presupuesto.",
      send: "Enviar mi solicitud",
      sending: "Enviando…",
      call: "Llamar al {phone}",
      errors: {
        too_many_files: "Adjunte como máximo {max} archivos.",
        files_too_large: "Los archivos son demasiado pesados para enviarlos juntos. Pruebe con menos fotos o envíenoslas por correo.",
        file_type: "Solo fotos (JPG, PNG, HEIC) y planos en PDF, por favor.",
        missing_fields: "Agregue su nombre, teléfono y un correo válido.",
        generic: "No pudimos enviar su solicitud en este momento. Inténtelo de nuevo o llámenos.",
      },
    },
  },

  home: {
    meta: { title: "Instalación de pisos en NJ, NY y PA | YHWH TRUERISE" },
    hero: {
      imageAlt: "Piso de madera terminado en una habitación luminosa y vacía",
      titleLine1: "No solo instalamos pisos.",
      titleLine2: "Mantenemos sus proyectos en marcha.",
      lede:
        "Instalación, retiro y reparación profesional de pisos para administradores de propiedades, contratistas y propietarios. ¿Ya tiene el piso? Nosotros lo instalamos. ¿Necesita también el material? Lo suministramos e instalamos.",
      cta: "Cotizar mi instalación",
      note: "Presupuesto gratis · Instalación el mismo día o al día siguiente · Material y mano de obra detallados",
      highlights: [
        "Residencial y comercial",
        "Solo instalación, o suministro e instalación",
        "Materiales exclusivos a precio de mayorista",
        "Nueva Jersey · Nueva York · Pensilvania",
      ],
    },
    marquee: {
      label: "Materiales que instalamos",
      items: ["Madera maciza", "Vinilo de lujo (LVP)", "Cerámica y porcelanato", "Alfombra", "Losetas de alfombra", "Epoxi", "VCT"],
    },
    about: {
      eyebrow: "Sobre YHWH TRUERISE",
      title: "Un oficio que se mide por cómo avanza el proyecto.",
      lead:
        "Cada proyecto es más que un piso. Es su calendario, su presupuesto y su propiedad, por eso planificamos, comunicamos y entregamos con el mismo cuidado que ponemos en la instalación.",
      body:
        "YHWH TRUERISE ofrece instalación, retiro y reparación profesional de pisos para proyectos residenciales y comerciales en Nueva Jersey, Nueva York y Pensilvania.",
      imageAlt: "Instalador trabajando en un piso de madera",
      stats: [
        { value: "3", label: "Estados atendidos: NJ, NY y PA" },
        { value: "11", label: "Servicios de pisos, superficies y acabados" },
        { value: "2", label: "Formas de trabajar: solo instalación, o suministro e instalación" },
        { value: "1", label: "Persona de contacto para todo su proyecto" },
      ],
    },
    services: {
      eyebrow: "Nuestros servicios",
      title: "Cada piso, hecho\ncon precisión.",
      intro: "La instalación es nuestro núcleo. Cada servicio empieza con la preparación correcta y termina con una revisión final.",
    },
    catalog: { filterLabel: "Filtrar servicios", all: "Todos", flooring: "Pisos", renovation: "Renovación" },
    quote: {
      eyebrow: "Su cotización, a su manera",
      title: "Obtenga su cotización de instalación en 30 segundos.",
      text:
        "¿Ya tiene el piso? Elija Solo instalación y vea su precio inicial al instante. ¿Necesita también el material o una cotización comercial? Envíenos su proyecto y le responderemos con un presupuesto por escrito.",
      primary: "Ver mi precio de instalación",
      secondary: "Cotizar suministro + instalación",
    },
    quoteOptions: [
      { title: "Solo instalación · Particular", text: "Precio al instante en línea para hogares y proyectos personales" },
      { title: "Solo instalación · Comercial", text: "Empresas, administradores de propiedades y contratistas" },
      { title: "Suministro e instalación", text: "Materiales exclusivos a precio de mayorista, para todo presupuesto" },
    ],
    howWeWork: {
      eyebrow: "Cómo trabajamos con usted",
      titleLines: ["Solo instalación, o", "suministro e instalación."],
      titleAccent: "Usted elige.",
      intro:
        "La instalación es nuestro núcleo. Si también necesita el material, lo conseguimos a precio de mayorista con descuento, incluidas líneas exclusivas, y lo instalamos bajo un solo presupuesto: un solo equipo responsable de principio a fin.",
      compare: "Compare ambas opciones en detalle →",
      note: "La disponibilidad del material, los plazos de entrega y las garantías dependen del fabricante y se confirman en cada presupuesto.",
    },
    workOptions: {
      install: {
        eyebrow: "Usted tiene el piso",
        badge: "Nuestro servicio principal",
        title: "Solo instalación",
        text: "Nos encargamos del retiro, la preparación de la superficie y la instalación, y confirmamos las cantidades antes de empezar.",
        items: [
          "Retiro y desecho del piso anterior",
          "Revisión del contrapiso y preparación de la superficie",
          "Instalación según las especificaciones del fabricante",
          "Revisión final y limpieza",
        ],
        cta: "Presupuesto de instalación",
      },
      supply: {
        eyebrow: "Material + mano de obra",
        title: "Suministro e instalación",
        text: "Le ayudamos a elegir el material según el espacio, el presupuesto y el uso; luego pedimos la cantidad correcta y lo instalamos.",
        items: [
          "Todo lo incluido en Solo instalación",
          "Recomendaciones de material para su espacio",
          "Medido, pedido y entregado por nosotros",
          "Material y mano de obra detallados en un solo presupuesto",
        ],
        cta: "Cotizar suministro + instalación",
      },
      unsure: {
        eyebrow: "Aún decidiendo",
        title: "Aún no lo sé",
        text: "Cuéntenos sobre el espacio, cómo se usa y sus plazos. Le recomendaremos la opción y el material adecuados.",
        items: ["Visita y mediciones", "Opciones según su presupuesto y uso", "Ambas opciones cotizadas si quiere comparar", "Sin compromiso"],
        cta: "Describir mi proyecto",
      },
    },
    whyUs: {
      eyebrow: "Por qué YHWH TRUERISE",
      title: "Así es trabajar con YHWH TRUERISE.",
      text: "Sin conjeturas ni sorpresas: una experiencia basada en compromisos claros y una ejecución confiable.",
      imageAlt: "Instalador colocando el acolchado de la alfombra en un dormitorio",
    },
    commitments: [
      { title: "Un presupuesto claro", text: "Alcance, materiales, preparación y fechas por escrito antes de empezar." },
      { title: "Una sola persona de contacto", text: "Siempre sabe a quién llamar y qué sigue." },
      { title: "Preparación antes de instalar", text: "Revisamos las condiciones primero, para que el piso dure." },
      { title: "Un final documentado", text: "Revisión final, limpieza y fotos de antes y después." },
    ],
    process: {
      eyebrow: "Nuestro proceso",
      title: "Simple, de principio a fin.",
      intro: "Cinco pasos, los mismos en cada trabajo, para que siempre sepa en qué punto está su proyecto.",
      link: "Ver cada paso en detalle →",
      steps: [
        { title: "Evaluar", text: "Inspeccionamos el espacio, el piso existente y el contrapiso antes de recomendar nada." },
        { title: "Definir", text: "Alcance, materiales, presupuesto y fechas estimadas por escrito." },
        { title: "Preparar", text: "Equipo, materiales, acceso y preparación coordinados antes del primer día." },
        { title: "Ejecutar", text: "Instalación profesional, con avisos cuando algo requiere su atención." },
        { title: "Verificar", text: "Inspección, limpieza, fotos y una revisión final con usted." },
      ],
    },
    reels: {
      eyebrow: "Proyectos reales, equipos reales",
      title: "Vea nuestro trabajo\nen acción.",
      intro: "Instalaciones reales de nuestras obras: la preparación, los detalles y el piso terminado.",
      button: "Ver nuestro trabajo",
      play: "Reproducir video del proyecto {n}",
    },
    comparison: {
      eyebrow: "Por qué nosotros y no otros",
      title: "La diferencia está\nen cómo trabajamos.",
      intro: "Muchos equipos pueden colocar un piso. Esto es lo que obtiene con YHWH TRUERISE y que normalmente no encuentra.",
      included: "Incluido",
      includedMobile: "YHWH TRUERISE: incluido",
      others: "Otras empresas de pisos",
      othersShort: "Otras empresas: ",
      whatYouGet: "Lo que obtiene",
      rows: [
        ["Precio de instalación al instante en línea", "Llamar y esperar un precio"],
        ["Medición gratis y presupuesto detallado por escrito", "Un número de palabra"],
        ["Instalación el mismo día o al día siguiente", "Semanas de espera"],
        ["Materiales exclusivos a precio de mayorista con descuento", "Precios de tienda, o solo instalación"],
        ["Opciones para cada presupuesto, lado a lado", "Una sola opción, la toma o la deja"],
        ["Contrapiso revisado y preparado antes de instalar", "Se omite la preparación para ahorrar tiempo"],
        ["Una sola persona de contacto, del presupuesto a la revisión final", "Una persona distinta en cada llamada"],
        ["Revisión final con fotos de antes y después", "Termina cuando se va el camión"],
      ],
    },
    commercial: {
      eyebrow: "Pisos comerciales",
      title: "Soluciones de pisos que mantienen sus propiedades en marcha.",
      text: "Instalación, reemplazo y reparación coordinados para oficinas, locales comerciales, propiedades multifamiliares y otros proyectos comerciales.",
      imageAlt: "Autonivelante vertido en un local comercial",
      button: "Servicios comerciales",
    },
    commercialChecks: [
      "Alcance por escrito con inclusiones y exclusiones",
      "Material y mano de obra detallados",
      "Una persona de contacto asignada",
      "Revisión final con fotos",
    ],
    audiences: {
      pm: {
        title: "Administradores de propiedades",
        tagline: "Unidades listas. Operaciones en marcha.",
        tags: ["Rotación de unidades", "Áreas comunes", "Trabajo recurrente", "Acceso coordinado con inquilinos"],
      },
      gc: {
        title: "Contratistas generales",
        tagline: "Un socio de pisos en quien confiar.",
        tags: ["Alcance según sus planos", "Su cronograma", "Avisos al jefe de obra", "Entrega limpia"],
      },
      biz: {
        title: "Dueños de negocios",
        tagline: "Un espacio renovado con menos interrupciones.",
        tags: ["Oficinas", "Locales comerciales", "Horarios planificados", "Trabajo por fases"],
      },
    },
    reviews: {
      eyebrow: "Opiniones de clientes",
      title: "Lo que dicen nuestros clientes.",
      intro: "Opiniones verificadas de proyectos terminados.",
      stars: "5 de 5 estrellas",
      items: [
        { quote: "Opinión real de un cliente: qué proyecto era, cómo fue y el resultado.", name: "Nombre del cliente", meta: "Rol · Ciudad, Estado · Google" },
        {
          quote: "Opinión real de un cliente: idealmente de un administrador de propiedades o contratista sobre la programación y la comunicación.",
          name: "Nombre del cliente",
          meta: "Rol · Ciudad, Estado · Google",
        },
        { quote: "Opinión real de un cliente: un propietario sobre la experiencia en su hogar.", name: "Nombre del cliente", meta: "Rol · Ciudad, Estado · Google" },
      ],
    },
    area: {
      eyebrow: "Zona de servicio",
      title: "Con orgullo en Nueva Jersey, Nueva York y Pensilvania.",
      text: "Estamos en Nueva Jersey. Si su proyecto está fuera de nuestra zona habitual, consúltenos por su ubicación.",
      imageAlt: "Mapa enmarcado de Nueva York, Nueva Jersey y Pensilvania en una sala",
      states: ["Nueva Jersey", "Nueva York", "Pensilvania"],
      button: "Consultar mi ubicación",
    },
    purpose: {
      label: "Nuestro compromiso",
      seal: "Yhwh Truerise con propósito",
      line1: "Precisión en cada detalle.",
      line2: "Integridad en cada compromiso.",
      promises: ["Presupuesto gratis y sin compromiso", "Alcance por escrito", "Material y mano de obra detallados"],
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Preguntas y respuestas.",
      text: "¿Le queda alguna duda? Envíenos los detalles de su proyecto y le responderemos junto con su presupuesto.",
      whatsapp: "Escríbanos por WhatsApp",
    },
  },

  servicesPage: {
    meta: {
      title: "Servicios de pisos en NJ, NY y PA | YHWH TRUERISE",
      description:
        "Madera, vinilo de lujo, cerámica, alfombra, epoxi y pisos comerciales, además de escaleras, pulido y remodelación en Nueva Jersey, Nueva York y Pensilvania.",
    },
    hero: {
      imageAlt: "Piso recién instalado en una habitación luminosa",
      eyebrow: "Nuestros servicios",
      title: [{ text: "Cada piso, hecho\ncon " }, { text: "precisión." }],
      lede: "La instalación es nuestro núcleo. Explore lo que instalamos, reparamos y renovamos, y pida un presupuesto por escrito para su proyecto.",
      stats: [
        { value: "11", label: "Servicios de pisos, superficies y acabados" },
        { value: "3", label: "Estados atendidos: NJ, NY y PA" },
        { value: "2", label: "Formas de trabajar: solo instalación, o suministro e instalación" },
        { value: "1", label: "Persona de contacto para todo su proyecto" },
      ],
    },
    catalog: {
      eyebrow: "Explore por categoría",
      title: "Servicios de pisos\ny renovación.",
      intro: "Elija un servicio para ver qué incluye, para quién es y cómo obtener un presupuesto gratis.",
    },
    included: {
      eyebrow: "Qué incluye",
      title: "Lo que incluye\ncada instalación.",
      text: "Sea cual sea el material, el trabajo sigue el mismo estándar, para que el piso luzca bien desde el primer día y dure.",
      imageAlt: "Instalación de piso terminada",
      items: [
        { title: "Evaluación del sitio y mediciones", text: "Medimos el espacio y revisamos el piso existente antes de recomendar nada." },
        { title: "Retiro y desecho", text: "Retiramos y nos llevamos el piso anterior cuando forma parte del alcance." },
        { title: "Revisión del contrapiso y preparación", text: "Atendemos las condiciones que determinan cuánto dura un piso." },
        { title: "Instalación según el fabricante", text: "Trazado, transiciones y molduras limpios, instalados como el producto lo requiere." },
        { title: "Limpieza, revisión y fotos", text: "Un espacio ordenado, una revisión final con usted y fotos de antes y después." },
      ],
    },
    materials: {
      eyebrow: "Materiales",
      title: "Pisos que instalamos.",
      intro: "Traiga su propio material o deje que lo consigamos. En ambos casos confirmamos que es adecuado para el espacio antes de instalar.",
      action: "¿También necesita el material?",
      items: [
        { title: "Madera maciza", text: "Maciza y de ingeniería" },
        { title: "Vinilo de lujo (LVP)", text: "Práctico para espacios con mucho uso" },
        { title: "Cerámica y porcelanato", text: "Pisos, entradas y baños" },
        { title: "Alfombra", text: "Dormitorios y salas" },
        { title: "Losetas de alfombra", text: "Oficinas y multifamiliares" },
        { title: "Epoxi", text: "Garajes y áreas de servicio" },
        { title: "VCT", text: "Comercial e institucional" },
        { title: "Laminado", text: "Aspecto de madera, buen precio" },
        { title: "Vinilo en rollo", text: "Sin juntas, fácil de limpiar" },
        { title: "SPC / WPC", text: "Tablón de núcleo rígido" },
      ],
    },
    faq: {
      eyebrow: "Preguntas sobre servicios",
      title: "Antes de reservar.",
      text: "Respuestas rápidas sobre alcance y plazos. Más en nuestras preguntas frecuentes.",
    },
    final: {
      title: "¿No sabe qué\npiso le conviene?",
      text: "Cuéntenos sobre el espacio y cómo se usa. Le recomendaremos opciones y pondremos todo por escrito.",
    },
    og: { eyebrow: "Nuestros servicios", title: "Cada piso, hecho con precisión." },
  },

  servicePageUi: {
    faqEyebrow: "Preguntas: {service}",
    imageAlt: "Proyecto de {service}",
    detailAlt: "Detalle de {service}",
    metaTitle: "{service} en NJ, NY y PA | YHWH TRUERISE",
    overview: "Descripción general",
    price: "Su precio",
    fit: "¿Es para usted?",
    fitYes: "Ideal si",
    fitNo: "Considere otra opción si",
    benefits: "Beneficios",
    included: "Qué incluye",
    installOnly: { title: "Solo instalación", text: "Usted tiene el material. Nosotros preparamos e instalamos." },
    supplyInstall: { title: "Suministro e instalación", text: "Le ayudamos a elegirlo, lo pedimos y lo instalamos." },
    howItWorks: "Cómo funciona",
    howItWorksTitle: "Simple, de\nprincipio a fin.",
    faqTitle: "Preguntas\nfrecuentes.",
    faqText: "¿Tiene una pregunta sobre su espacio? Envíela con los detalles de su proyecto y le responderemos junto con su presupuesto.",
    related: "Servicios relacionados",
  },

  about: {
    meta: {
      title: "Sobre nuestra empresa de pisos | YHWH TRUERISE",
      description:
        "YHWH TRUERISE (antes YHWH Carpeting LLC) instala, retira y repara pisos en Nueva Jersey, Nueva York y Pensilvania. Construido sobre la fe.",
    },
    og: { eyebrow: "Nosotros", title: "Construido sobre la fe. Terminado con precisión." },
    hero: {
      imageAlt: "Equipo de pisos de YHWH TRUERISE en una obra",
      crumb: "Nosotros",
      eyebrow: "Nosotros",
      title: [{ text: "Construido sobre la fe.\n" }, { text: "Terminado con\nprecisión." }],
      lede:
        "YHWH TRUERISE es una empresa de instalación de pisos que atiende Nueva Jersey, Nueva York y Pensilvania. Empezamos como YHWH Carpeting LLC, y el nombre aún lleva la fe con la que se fundó la empresa: hacer bien el trabajo y cumplir cada compromiso.",
      stats: [
        { value: "NJ · NY · PA", label: "Estados que atendemos" },
        { value: "11", label: "Servicios de pisos y renovación" },
        { value: "Mismo día", label: "o al día siguiente, cuando hay disponibilidad" },
        { value: "1", label: "Persona de contacto por proyecto" },
      ],
    },
    story: {
      imageAlt: "Equipo de YHWH TRUERISE trabajando",
      eyebrow: "Nuestra historia",
      title: "De un solo equipo\na un equipo con el\nque puede contar.",
      p1: "Empezamos como un pequeño equipo de instalación de alfombras y pisos, un trabajo a la vez, para administradores de propiedades, contratistas y propietarios que necesitaban un equipo confiable.",
      p2: "Hoy instalamos, retiramos y reparamos pisos en casas, viviendas de alquiler, oficinas y propiedades comerciales, y también suministramos el material a precio de mayorista. El objetivo no ha cambiado: facilitar cada proyecto a quienes nos contratan.",
      whyUs: "Por qué elegirnos",
      process: "Nuestro proceso",
    },
    principles: {
      eyebrow: "Misión, visión y propósito",
      title: "Lo que impulsa\nnuestro trabajo.",
      intro: "Los principios detrás de cada presupuesto que escribimos y cada piso que instalamos.",
      items: [
        {
          label: "Nuestra misión",
          text: "Ofrecer soluciones de pisos y superficies precisas y confiables mediante un oficio experto, una ejecución eficiente y una comunicación transparente.",
        },
        { label: "Nuestra visión", text: "Ser un nombre de confianza en pisos, superficies y construcción en todo Estados Unidos." },
        {
          label: "Nuestro propósito",
          text: "Generar confianza a través del oficio, para que cada cliente se sienta seguro del trabajo antes, durante y después.",
        },
      ],
      promise: "Nuestra promesa",
      line1: "Precisión en cada detalle.",
      line2: "Integridad en cada compromiso.",
    },
    values: {
      eyebrow: "Nuestros valores",
      title: "Cinco valores,\nen cada trabajo.",
      intro: "Los valores solo importan si se ven en la obra. Así se ve cada uno en la práctica.",
      items: [
        { title: "Integridad", text: "Propuestas claras, comunicación honesta y responsabilidad cuando algo sale mal." },
        { title: "Precisión", text: "Evaluamos las condiciones, preparamos bien e inspeccionamos antes de dar un trabajo por terminado." },
        { title: "Excelencia", text: "Estándares profesionales, las técnicas correctas y un trabajo limpio y cuidadoso." },
        { title: "Eficiencia", text: "Buena planificación y equipos coordinados, para avanzar sin retrasos evitables." },
        { title: "Propósito", text: "Relaciones a largo plazo, respeto por las personas y decisiones responsables." },
      ],
    },
    reasons: {
      eyebrow: "Por qué elegirnos",
      title: "¿Por qué elegir\nYHWH TRUERISE?",
      intro: "Seis razones por las que propietarios, administradores de propiedades y contratistas nos eligen frente a otras empresas.",
      items: [
        { title: "Precio de instalación al instante", text: "Los clientes particulares ven su precio de solo instalación en línea en segundos. Sin esperar una llamada." },
        { title: "Materiales exclusivos, precio de mayorista", text: "Líneas de nuestra red de proveedores que las grandes tiendas no tienen, a precio de mayorista con descuento." },
        { title: "Inicio el mismo día o al siguiente", text: "Cuando hay equipo y material disponibles, empezamos rápido: alquileres, rotaciones y trabajos urgentes." },
        { title: "Todo por escrito", text: "Medición gratis y presupuesto detallado por escrito antes de empezar. Sin sorpresas." },
        { title: "Preparación bien hecha", text: "Revisamos y preparamos el contrapiso primero, porque eso es lo que hace durar un piso." },
        { title: "Una sola persona de contacto", text: "Una persona le mantiene informado desde el presupuesto hasta la revisión final y las fotos." },
      ],
    },
    comparison: {
      eyebrow: "Lado a lado",
      title: "YHWH TRUERISE\nfrente a otras\nempresas de pisos.",
      intro: "Muchas empresas pueden colocar un piso. Esto es lo que obtiene con nosotros y que normalmente no encuentra.",
    },
    crew: {
      eyebrow: "Conozca al equipo",
      title: "Las personas\ndetrás de su piso.",
      intro: "Imágenes reales de nuestras obras. Un video corto genera más confianza que cualquier frase que podamos escribir.",
    },
    final: {
      title: "Hablemos de\nsu proyecto.",
      text: "Cuéntenos sobre el espacio y sus plazos. Pondremos el alcance y el precio por escrito.",
    },
  },

  commercial: {
    meta: {
      title: "Pisos comerciales en NJ, NY y PA | YHWH TRUERISE",
      description:
        "Instalación y reparación de pisos comerciales para oficinas, locales y multifamiliares en NJ, NY y PA, con alcance por escrito y horarios según su operación.",
    },
    og: { eyebrow: "Pisos comerciales", title: "Soluciones de pisos que mantienen sus propiedades en marcha." },
    hero: {
      imageAlt: "Equipo preparando el contrapiso en un local comercial",
      crumb: "Comercial",
      eyebrow: "Pisos comerciales",
      title: [{ text: "Soluciones de pisos\nque mantienen\nsus propiedades " }, { text: "en marcha." }],
      lede: "Instalación, reemplazo y reparación coordinados para oficinas, locales comerciales, propiedades multifamiliares y otros proyectos comerciales.",
    },
    audiences: {
      eyebrow: "Con quién trabajamos",
      title: "Pensado para cómo\nfunciona su propiedad.",
      intro: "Cada equipo necesita algo distinto de un socio de pisos. Esto es lo que recibe cada uno.",
    },
    propertyTypes: {
      eyebrow: "Tipos de propiedad",
      title: "Dónde instalamos.",
      intro: "Desde la rotación de una sola unidad hasta el reemplazo completo de áreas comunes.",
      items: [
        { title: "Oficinas", text: "Losetas de alfombra, LVP y VCT para espacios de trabajo y suites." },
        { title: "Locales comerciales", text: "Pisos resistentes para áreas de atención al cliente." },
        { title: "Unidades multifamiliares", text: "Rotaciones y reemplazos, unidad por unidad." },
        { title: "Áreas comunes y pasillos", text: "Vestíbulos, pasillos y espacios compartidos." },
        { title: "Adecuaciones y renovaciones", text: "Trabajos de pisos dentro de un proyecto mayor." },
        { title: "Otros comerciales", text: "Cuéntenos sobre el espacio y le confirmamos si encaja." },
      ],
    },
    process: {
      imageAlt: "Retiro de baldosas antiguas en un local comercial",
      eyebrow: "Cómo funcionan los proyectos comerciales",
      title: "Alcance claro.\nHorarios prácticos.",
      text: "En los trabajos comerciales participan más personas. Mantenemos el alcance, el cronograma y los avisos en un solo lugar.",
      items: [
        { title: "Recorrido y revisión de planos", text: "Revisamos el espacio, sus planos y el acceso antes de cotizar." },
        { title: "Alcance por escrito", text: "Inclusiones, exclusiones, material y mano de obra detallados." },
        { title: "Horarios según su operación", text: "Fases y acceso planificados con su equipo." },
        { title: "Revisión final y fotos", text: "Revisión final y documentación de antes y después." },
      ],
    },
    featured: {
      eyebrow: "Proyecto destacado",
      title: "Comercial:\nantes y después.",
      intro: "Deslice el control para comparar.",
      alt: "Piso comercial",
      name: "Nombre del proyecto",
      type: "Oficina · Losetas de alfombra",
      place: "Ciudad, NJ · plazo",
      summaryEyebrow: "Resumen del proyecto",
      summary: "Breve resumen del alcance, el reto y el resultado. Reemplazar con un proyecto comercial real.",
      facts: [
        ["Propiedad", "Oficina · Ciudad, NJ"],
        ["Alcance", "Retiro, preparación, instalación de losetas de alfombra"],
        ["Plazo", "— semanas"],
      ],
    },
    quote: {
      eyebrow: "Cotización comercial",
      title: "¿Necesita un precio para su propiedad?",
      text: "Envíenos los detalles de su proyecto y le responderemos con un alcance y un precio por escrito.",
      highlight: "El trabajo en varias unidades o recurrente puede calificar para tarifas por contrato tras un recorrido.",
      button: "Pedir cotización comercial",
    },
    faq: {
      eyebrow: "Preguntas comerciales",
      title: "Para equipos de\npropiedades y obras.",
      text: "Envíenos sus planos o una lista de unidades y prepararemos un alcance por escrito.",
      first: {
        q: "¿Trabajan con administradores de propiedades y contratistas generales?",
        a: "Sí. Trabajamos en rotaciones de unidades, áreas comunes y trabajos de pisos dentro de proyectos mayores.",
      },
    },
    final: {
      title: "¿Tiene un\nproyecto\ncomercial\nen camino?",
      text: "Envíenos el tipo de propiedad, el alcance y sus plazos. Le responderemos con un alcance y un presupuesto por escrito.",
    },
  },

  processPage: {
    meta: {
      title: "Nuestro proceso de instalación de pisos | YHWH TRUERISE",
      description:
        "Evaluar, definir, preparar, ejecutar y verificar: los mismos cinco pasos en cada trabajo, para que siempre sepa en qué punto está su proyecto.",
    },
    og: { eyebrow: "Nuestro proceso", title: "Simple, de principio a fin." },
    hero: {
      imageAlt: "Instalación de piso en curso",
      crumb: "Proceso",
      eyebrow: "Nuestro proceso",
      title: [{ text: "Simple, de principio\n" }, { text: "a fin." }],
      lede: "Cinco pasos, los mismos en cada trabajo, para que siempre sepa en qué punto está su proyecto y qué sigue.",
      stats: [
        { value: "01", label: "Evaluar" },
        { value: "02", label: "Definir" },
        { value: "03", label: "Preparar" },
        { value: "04 · 05", label: "Ejecutar y verificar" },
      ],
    },
    stepsLabel: "Los cinco pasos",
    steps: [
      {
        title: "Evaluar",
        text: "Visitamos el espacio, medimos e inspeccionamos el piso existente y el contrapiso antes de recomendar nada.",
        checks: ["Mediciones y fotos", "Revisión del piso existente y del contrapiso", "Sus objetivos, presupuesto y plazos", "Señalamos lo que afecta la instalación"],
      },
      {
        title: "Definir",
        text: "Recibe un presupuesto por escrito con el alcance, los materiales, el costo y las fechas estimadas antes de empezar.",
        checks: ["Alcance con inclusiones y exclusiones", "Material y mano de obra detallados", "Fechas estimadas", "Solo instalación, o suministro e instalación"],
      },
      {
        title: "Preparar",
        text: "Equipo, materiales, acceso y preparación se coordinan antes del primer día, para empezar a tiempo.",
        checks: ["Material pedido y entregado", "Equipo y calendario confirmados", "Acceso y protección planificados", "Retiro y preparación de la superficie"],
      },
      {
        title: "Ejecutar",
        text: "Instalación profesional según las especificaciones del fabricante, con avisos cuando algo requiere su atención.",
        checks: ["Instalación según el fabricante", "Transiciones y molduras limpias", "Avisos cuando hay que decidir algo", "Área de trabajo ordenada cada día"],
      },
      {
        title: "Verificar",
        text: "Inspeccionamos el trabajo, limpiamos, documentamos el resultado y recorremos el espacio terminado con usted.",
        checks: ["Inspección final", "Limpieza", "Fotos de antes y después", "Revisión final con usted"],
      },
    ],
    commitments: {
      eyebrow: "Qué puede esperar",
      title: "Nuestros compromisos\nen cada trabajo.",
      intro: "Sin conjeturas ni sorpresas: una experiencia basada en compromisos claros y una ejecución confiable.",
    },
    final: {
      title: "¿Listo para\nel primer paso?",
      text: "Envíenos los detalles y algunas fotos. Programaremos la evaluación y pondremos el plan por escrito.",
    },
  },

  supply: {
    meta: {
      title: "Suministro e instalación de pisos a precio de mayorista | YHWH TRUERISE",
      description:
        "Líneas exclusivas de pisos a precio de mayorista con descuento: medidas, pedidas, entregadas e instaladas bajo un solo presupuesto en NJ, NY y PA.",
    },
    og: { eyebrow: "Suministro e instalación", title: "Pisos exclusivos, precio de mayorista." },
    hero: {
      imageAlt: "Material de piso listo para instalar",
      crumb: "Suministro e instalación",
      eyebrow: "Suministro e instalación",
      title: [{ text: "Pisos exclusivos,\n" }, { text: "precio de mayorista." }],
      lede:
        "Conseguimos los pisos a través de nuestra red de proveedores, incluidas líneas exclusivas que no encontrará en las grandes tiendas, a precio de mayorista con descuento, y le pasamos el ahorro. Sea cual sea su presupuesto, encontramos el piso adecuado y lo instalamos bajo un solo presupuesto.",
      checks: ["Líneas de material exclusivas", "Precio de mayorista con descuento", "Todo presupuesto, sin excepciones", "Material + mano de obra en un solo presupuesto"],
    },
    options: {
      eyebrow: "Obtenga su precio",
      title: "¿Cómo quiere\ntrabajar con nosotros?",
      intro:
        "Elija una opción. Los precios de solo instalación para particulares aparecen al instante. Los proyectos comerciales y de suministro e instalación nos envían un mensaje para recibir una cotización por escrito.",
      items: [
        { eyebrow: "Usted tiene el piso", title: "Solo instalación", text: "Retiramos, preparamos e instalamos. Los proyectos particulares ven su precio al instante." },
        { eyebrow: "Material + mano de obra", title: "Suministro e instalación", text: "Materiales exclusivos a precio de mayorista, para todo presupuesto, en una sola cotización." },
      ],
    },
    reasons: {
      eyebrow: "Por qué comprar con nosotros",
      title: "Mejor material.\nMejor precio.\nUn solo equipo.",
      intro: "Comprar el piso al mismo equipo que lo instala le ahorra dinero, viajes a la tienda y el riesgo de pedir lo que no es.",
      items: [
        { title: "Líneas exclusivas", text: "Colecciones de nuestra red de proveedores que las grandes tiendas no tienen." },
        { title: "Precio de mayorista con descuento", text: "Compramos a tarifa de contratista y le pasamos el descuento, detallado en su presupuesto." },
        { title: "La cantidad correcta", text: "Medimos y pedimos lo que el trabajo necesita, con el margen adecuado. Sin comprar de más." },
        { title: "Listo el día de la instalación", text: "El material llega con el equipo, y lo revisamos antes de colocarlo." },
      ],
    },
    budget: {
      eyebrow: "Todo presupuesto",
      title: "Díganos su presupuesto.\nNosotros lo hacemos posible.",
      intro: "No rechazamos proyectos por presupuesto. Le mostramos lo que ofrece cada nivel, lado a lado, y usted elige.",
      note: "Cada nivel lo instala el mismo equipo, con el mismo estándar. ¿Ya tiene el material?",
      link: "Vea al instante su precio de instalación",
    },
    comparison: {
      eyebrow: "Lado a lado",
      title: "Comprarlo usted mismo vs.\ncomprarlo con nosotros.",
      intro: "La instalación es la misma. La diferencia está en cuánto paga por el piso, entre qué puede elegir y quién se encarga.",
      compare: "Comparar",
      whatYouGet: "Lo que obtiene",
      ownEyebrow: "Usted tiene el piso",
      own: "Solo instalación",
      oursEyebrow: "Material + mano de obra",
      ours: "Suministro e instalación",
      ownShort: "Solo instalación",
      oursShort: "Suministro e instalación",
      getMyPrice: "Ver mi precio",
      rows: [
        ["Precio del material", "Precio de tienda", "Precio de mayorista con descuento"],
        ["Selección", "Lo que la tienda tenga en existencia", "Líneas exclusivas de nuestra red de proveedores, más marcas líderes"],
        ["Presupuesto", "Usted busca por su cuenta", "Opciones para cada presupuesto, lado a lado"],
        ["Cantidades", "Las confirmamos antes de empezar", "Medimos y pedimos la cantidad correcta"],
        ["Entrega", "Usted la organiza", "Coordinada con su fecha de instalación"],
        ["Presupuesto", "Mano de obra, preparación y retiro", "Material y mano de obra detallados en un solo presupuesto"],
        ["Instalación", "Mismo equipo, mismo estándar", "Mismo equipo, mismo estándar"],
      ],
    },
    steps: {
      eyebrow: "Cómo funciona el suministro",
      title: "De las muestras\nal piso terminado.",
      intro: "Cuatro pasos cuando suministramos el material. Usted ve opciones, las aprueba por escrito y nosotros nos encargamos del resto.",
      items: [
        { title: "Medir y evaluar", text: "Medimos, revisamos el contrapiso y vemos cómo se usa el espacio." },
        { title: "Elegir el material", text: "Opciones para su espacio, presupuesto y uso, con muestras cuando estén disponibles." },
        { title: "Pedir y entregar", text: "Pedimos la cantidad correcta y coordinamos la entrega con su fecha de instalación." },
        { title: "Instalar y revisar", text: "Instalación según el fabricante, limpieza y una revisión final con usted." },
      ],
    },
    materials: {
      eyebrow: "Materiales que suministramos",
      title: "Opciones para cada\nespacio y presupuesto.",
      intro: "Líneas exclusivas y de marca a precio de mayorista con descuento. Recomendamos según el tránsito, la humedad y el mantenimiento, no solo por estética.",
      items: [
        { title: "Madera maciza", tagline: "Maciza y de ingeniería", tags: ["Salas", "Dormitorios", "Comedores"] },
        { title: "Vinilo de lujo (LVP)", tagline: "Práctico y resistente al uso diario", tags: ["Cocinas", "Alquileres", "Hogares con mucho uso"] },
        { title: "Cerámica y porcelanato", tagline: "Preciso y duradero", tags: ["Baños", "Entradas", "Cocinas"] },
        { title: "Alfombra y losetas", tagline: "Comodidad y reemplazo fácil", tags: ["Dormitorios", "Oficinas", "Multifamiliares"] },
        { title: "Laminado y SPC / WPC", tagline: "Aspecto de madera, núcleo rígido", tags: ["Sótanos", "Remodelaciones", "Proyectos económicos"] },
        { title: "Sistemas de epoxi", tagline: "Planificados según la base", tags: ["Garajes", "Áreas de servicio", "Comercial ligero"] },
      ],
    },
    faq: {
      eyebrow: "Preguntas sobre suministro",
      title: "Preguntas sobre\nmateriales,\nrespondidas.",
      text: "¿No sabe si comprar el piso usted mismo? Pregúntenos antes de hacer el pedido.",
      first: {
        q: "¿Cómo pueden ofrecer precios de material con descuento?",
        a: "Compramos a través de nuestra red de proveedores a tarifa de mayorista y le pasamos el descuento. El material y la mano de obra van detallados, así que ve exactamente lo que paga por el piso.",
      },
    },
    final: {
      title: "Díganos su\npresupuesto. Le\nmostraremos lo\nque ofrece.",
      text: "Envíe las medidas de las habitaciones, algunas fotos y su presupuesto. Le recomendaremos opciones y cotizaremos material y mano de obra en un solo presupuesto.",
      secondary: "Precio de solo instalación",
    },
  },

  faq: {
    supplyOrInstall: {
      q: "¿Ustedes suministran el piso o solo lo instalan?",
      a: "Ambas cosas. La instalación es nuestro servicio principal, y también podemos conseguir el piso e instalarlo bajo un solo presupuesto. Con Suministro e instalación le ayudamos a elegir el material adecuado, pedimos la cantidad correcta, coordinamos la entrega y nos encargamos de la instalación.",
    },
    ownFlooring: {
      q: "¿Puedo comprar mi propio piso y que YHWH TRUERISE lo instale?",
      a: "Sí. Nuestro servicio Solo instalación está pensado para clientes que ya tienen su piso. Nos encargamos del retiro necesario, la preparación de la superficie, la instalación, la limpieza y la revisión final.",
    },
    types: {
      q: "¿Qué tipos de pisos instalan?",
      a: "Instalamos madera maciza, madera de ingeniería, vinilo de lujo (LVP), cerámica y porcelanato, alfombra, losetas de alfombra, epoxi y VCT. También ofrecemos servicios relacionados de escaleras, pasamanos, superficies y acabados.",
    },
    estimateIncludes: {
      q: "¿Qué incluye su presupuesto?",
      a: "Su presupuesto por escrito describe el alcance del proyecto, los materiales, la preparación y las fechas estimadas. El material y la mano de obra se detallan por separado para que entienda claramente lo que paga.",
    },
    freeEstimate: {
      q: "¿El presupuesto es gratis?",
      a: "Sí. Ofrecemos presupuestos gratis y sin compromiso. Cuanta más información nos dé, como medidas, fotos, planos, especificaciones del piso y el código postal del proyecto, más preciso será su presupuesto.",
    },
    subfloor: {
      q: "¿Revisan el contrapiso antes de instalar?",
      a: "Sí. Inspeccionamos el piso existente y el contrapiso antes de la instalación. Si se necesita preparación o corrección, lo identificamos antes de instalar para que el proyecto quede bien preparado desde el principio.",
    },
    removal: {
      q: "¿Retiran el piso existente?",
      a: "Sí. El retiro del piso existente puede incluirse en su proyecto. Según el alcance, también podemos coordinar el desecho del material retirado.",
    },
    start: {
      q: "¿Qué tan pronto pueden empezar mi instalación?",
      a: "Según el proyecto, la disponibilidad del material y del equipo, y las condiciones del sitio, puede haber instalación el mismo día o al día siguiente. La fecha estimada de instalación se incluye en el presupuesto por escrito.",
    },
    commercial: {
      q: "¿Trabajan con propiedades comerciales y edificios multifamiliares?",
      a: "Sí. Trabajamos con administradores de propiedades, contratistas generales, dueños de negocios y propiedades multifamiliares. Nuestro trabajo comercial incluye oficinas, locales, rotación de unidades, áreas comunes, reemplazos, reparaciones y proyectos recurrentes.",
    },
    gcPlans: {
      q: "¿Pueden trabajar con los planos y el cronograma de un contratista general?",
      a: "Sí. Trabajamos a partir de sus planos y un alcance definido, coordinándonos con el cronograma y los requisitos de la obra. Entregamos un alcance claro por escrito, precios detallados, una persona de contacto asignada y una entrega final limpia.",
    },
    chooseFlooring: {
      q: "¿Pueden ayudarme a elegir el piso adecuado?",
      a: "Por supuesto. Si no está seguro de qué piso conviene a su espacio, cuéntenos cómo se usará el área, el aspecto que prefiere, su presupuesto y sus plazos. Le recomendaremos opciones adecuadas y, si lo desea, varias alternativas para comparar.",
    },
    materialAndInstall: {
      q: "¿Pueden cotizar tanto el material como la instalación?",
      a: "Sí. Con Suministro e instalación, el material y la mano de obra se detallan por separado en un solo presupuesto. Así ve exactamente lo que paga, mientras la compra del material y la instalación se coordinan con un solo equipo.",
    },
    problemFound: {
      q: "¿Qué pasa si encuentran un problema en el piso o el contrapiso durante el proyecto?",
      a: "Si identificamos una condición que pueda afectar la instalación o el resultado final, se lo comunicaremos antes de hacer trabajo adicional. Le explicaremos qué hay que atender y el siguiente paso adecuado antes de continuar.",
    },
    areas: {
      q: "¿Qué zonas atienden?",
      a: "Estamos en Nueva Jersey y atendemos Nueva Jersey, Nueva York y Pensilvania. Si su proyecto está fuera de nuestra zona habitual, contáctenos con el código postal del proyecto y le confirmaremos si podemos atender su ubicación.",
    },
    afterInstall: {
      q: "¿Qué pasa cuando termina la instalación?",
      a: "Hacemos una inspección final, limpieza y una revisión con usted. Cuando corresponde, también documentamos el proyecto terminado con fotos de antes y después para que el trabajo quede claramente registrado.",
    },
  },

  services: {
    "hardwood-flooring": {
      title: "Pisos de madera",
      tagline: "Carácter natural. Instalación precisa.",
      description: "Madera maciza y de ingeniería con una preparación cuidadosa, transiciones limpias y detalles bien terminados.",
      metaDescription:
        "Instalación de pisos de madera maciza y de ingeniería en NJ, NY y PA, sobre un contrapiso bien preparado y con transiciones limpias. Presupuesto gratis.",
    },
    "luxury-vinyl-plank": {
      title: "Vinilo de lujo (LVP)",
      tagline: "Resistencia diaria, instalada con cuidado.",
      description: "El aspecto de los materiales naturales con un rendimiento práctico, instalado con atención al trazado, el contrapiso y las transiciones.",
      metaDescription:
        "Instalación de vinilo de lujo (LVP) en NJ, NY y PA para hogares, alquileres y oficinas. Preparación del contrapiso, trazado limpio y presupuesto gratis.",
    },
    "tile-flooring": {
      title: "Pisos de cerámica",
      tagline: "Líneas precisas. Belleza duradera.",
      description: "Cerámica y porcelanato con una preparación adecuada, juntas uniformes y diseños alineados.",
      metaDescription:
        "Instalación de pisos de cerámica y porcelanato en NJ, NY y PA: cocinas, baños y entradas, con buena preparación y líneas alineadas. Presupuesto gratis.",
    },
    "carpet-installation": {
      title: "Instalación de alfombra",
      tagline: "Comodidad, colocada por profesionales.",
      description: "Alfombra residencial y comercial, ajustada a las medidas de la habitación, la ubicación de las uniones y las transiciones.",
      metaDescription:
        "Instalación de alfombra residencial y comercial en NJ, NY y PA, con uniones bien ubicadas y transiciones limpias. Presupuesto gratis por escrito.",
    },
    "carpet-tile-installation": {
      title: "Losetas de alfombra",
      tagline: "Pisos flexibles para espacios activos.",
      description: "Losetas de alfombra modulares para oficinas y propiedades multifamiliares, bien alineadas y fáciles de reemplazar por partes.",
      metaDescription:
        "Instalación de losetas de alfombra para oficinas y multifamiliares en NJ, NY y PA, alineadas para reemplazos parciales fáciles. Presupuesto gratis.",
    },
    "epoxy-flooring": {
      title: "Pisos de epoxi",
      tagline: "Un acabado resistente con un aspecto intencional.",
      description: "Sistemas de epoxi para espacios residenciales, comerciales y de servicio adecuados, planificados según el estado de la base y la preparación.",
      metaDescription:
        "Recubrimiento de epoxi para garajes, cuartos de servicio y comercios ligeros en NJ, NY y PA, planificado según la preparación de la base. Presupuesto gratis.",
    },
    "commercial-flooring": {
      title: "Pisos comerciales",
      tagline: "Soluciones de pisos que mantienen el negocio en marcha.",
      description:
        "Instalación, reemplazo y reparación coordinados para oficinas, locales comerciales y propiedades multifamiliares, con alcances claros y horarios prácticos.",
      metaDescription:
        "Instalación, reemplazo y reparación de pisos comerciales en NJ, NY y PA para oficinas, locales y multifamiliares, con alcance claro por escrito.",
      cta: { label: "Proyectos comerciales" },
    },
    "stairs-handrails": {
      title: "Escaleras y pasamanos",
      tagline: "Detalles Yhwh Truerise en cada escalón.",
      description: "Instalación o mejora de escaleras y pasamanos, desde la elección del material hasta el ajuste y el acabado cuidadosos.",
      metaDescription:
        "Instalación y mejora de escaleras y pasamanos en NJ, NY y PA, desde la elección del material hasta el ajuste y el acabado. Presupuesto gratis.",
    },
    "sanding-refinishing": {
      title: "Lijado y barnizado",
      tagline: "Renueve la belleza de su madera.",
      description: "Lijado y barnizado para restaurar la madera adecuada, renovar su aspecto y prolongar su vida útil.",
      metaDescription:
        "Lijado y barnizado de pisos de madera en NJ, NY y PA. Restaure pisos gastados, renueve el acabado y prolongue su vida útil. Presupuesto gratis.",
    },
    "room-remodeling": {
      title: "Remodelación de habitaciones",
      tagline: "Renueve los espacios que usa a diario.",
      description: "Mejoras interiores que pueden incluir pisos, superficies, molduras y otros acabados, según el alcance definido.",
      metaDescription:
        "Remodelación de habitaciones en NJ, NY y PA: pisos, superficies, molduras y acabados con un solo alcance por escrito y un solo contacto. Presupuesto gratis.",
    },
    "bathroom-remodeling": {
      title: "Remodelación de baños",
      tagline: "Mejoras bien pensadas, ejecutadas con cuidado.",
      description: "Cerámica, pisos y acabados coordinados para baños cómodos y funcionales, sujeto a permisos y al alcance.",
      metaDescription:
        "Remodelación de baños en NJ, NY y PA: cerámica, pisos y acabados coordinados para baños funcionales y cómodos. Presupuesto gratis por escrito.",
    },
  },

  servicePages,
};

export default es;
