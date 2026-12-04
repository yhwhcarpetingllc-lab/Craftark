import type { Translation } from "@/content";

// Textos que se repiten en todas las páginas de servicio
const flooring = "Pisos · NJ · NY · PA";
const renovation = "Renovación · NJ · NY · PA";
const free = { value: "Gratis", label: "Presupuesto por escrito" };
const fitIntro = "Preferimos recomendarle la solución correcta antes que venderle la equivocada. Así puede saberlo.";
const yesTitle = "Le encantará si…";
const noTitle = "Quizá no si…";
const benefitsIntro = "Lo que obtiene del material y de instalarlo correctamente.";
const includedTitle = "Todo lo que su\nproyecto necesita.";
const included = (job: string) => `Cada trabajo de ${job} sigue el mismo estándar, detallado en su presupuesto por escrito antes de empezar.`;
const quickPrice =
  "¿Ya tiene el material? Elija Solo instalación y Particular, ingrese los pies cuadrados y vea su precio inicial al instante. Los proyectos comerciales y de suministro e instalación reciben una cotización por escrito.";
const priced = (service: string) =>
  `${service} depende del estado, el trazado y el acabado que elija, por eso lo cotizamos por escrito después de una medición gratis.`;
const pricedTitle = "Precio después de\nver el espacio.";
const stepsIntro = "Cuatro pasos, de la primera visita a la revisión final.";
const steps = (project: string) => [
  { title: "Evaluar", text: `Visitamos, medimos y revisamos el piso existente y el contrapiso antes de recomendar su proyecto de ${project}.` },
  { title: "Definir", text: "Un presupuesto por escrito con alcance, materiales, preparación y fechas estimadas. Material y mano de obra detallados." },
  { title: "Instalar", text: "Preparación e instalación según el fabricante, con avisos cuando algo requiere su atención." },
  { title: "Verificar", text: "Inspección, limpieza, fotos de antes y después y una revisión final con usted." },
];
const finalText = "Envíenos el espacio, algunas fotos y sus plazos. Le responderemos con un presupuesto claro y por escrito.";

// Descripciones cortas reutilizadas en "Servicios relacionados"
const rel = {
  hardwood: "Madera maciza y de ingeniería instalada sobre un contrapiso bien preparado, con transiciones limpias y detalles bien terminados.",
  lvp: "El aspecto de la madera o la piedra natural con el rendimiento práctico que necesitan los espacios con mucho uso.",
  tile: "Cerámica y porcelanato instalados sobre una base bien preparada, con juntas uniformes, diseños alineados y acabados cuidados.",
  carpet: "Pisos cómodos y silenciosos ajustados a las medidas de su habitación, con uniones bien ubicadas, el acolchado correcto y transiciones limpias.",
  carpetTile: "Losetas de alfombra modulares para oficinas, propiedades multifamiliares y espacios comerciales.",
  epoxy: "Sistemas de epoxi sin juntas para garajes, sótanos y espacios comerciales y de servicio adecuados.",
  commercial: "Instalación, reemplazo y reparación para oficinas, locales comerciales, propiedades multifamiliares y otros proyectos comerciales.",
  stairs: "Instalación o mejora de escaleras y pasamanos, desde la elección del material hasta el ajuste y el acabado cuidadosos.",
  sanding: "Restaure madera gastada, rayada u opaca sin reemplazarla.",
  room: "Mejoras interiores que pueden incluir pisos, superficies, molduras y otros acabados, coordinadas bajo un solo alcance definido.",
  bathroom: "Cerámica, pisos y acabados coordinados para un baño cómodo, funcional y fácil de mantener limpio.",
};

const servicePages: Translation["servicePages"] = {
  "hardwood-flooring": {
    eyebrow: flooring,
    title: [{ text: "Instalación de\npisos de madera " }, { text: "con\ncarácter duradero." }],
    lede: "Madera maciza y de ingeniería instalada sobre un contrapiso bien preparado, con transiciones limpias y detalles bien terminados. Calidez que aumenta el valor de su hogar o propiedad, instalada para durar.",
    stats: [{ value: "Maciza e ingeniería", label: "Instalamos ambas" }, free, { value: "2 formas", label: "Solo instalación, o suministro e instalación" }],
    overview: {
      title: "Madera real,\ninstalada como se debe.",
      lead: "La madera es uno de los pocos pisos que mejora con el tiempo. Aporta calidez y carácter, puede lijarse y barnizarse en lugar de reemplazarse, y compradores e inquilinos reconocen su valor. Eso solo se cumple si se instala correctamente.",
      body: "La mayoría de los problemas de la madera, como separaciones, combado o crujidos, empiezan antes de colocar la primera tabla. Por eso cada instalación comienza con la revisión del contrapiso, el control de la humedad y un plan de trazado, y termina con transiciones limpias, molduras y una revisión con usted.",
    },
    price: { title: pricedTitle, text: priced("El piso de madera") },
    fit: {
      title: "Cuándo conviene\nun piso\nde madera.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Quiere un piso que aumente el valor de la propiedad a largo plazo",
        "Piensa quedarse, vender o alquilar a un precio más alto",
        "El espacio es una sala, dormitorio, comedor o pasillo",
        "Le gusta la idea de renovarlo en el futuro en vez de reemplazarlo",
      ],
      noTitle,
      no: [{ text: "El área se moja, como un baño completo o un cuarto de lavado" }, { text: "Necesita la máxima resistencia a rayones con un presupuesto ajustado" }],
    },
    benefits: {
      title: "Por qué los clientes\neligen madera.",
      intro: benefitsIntro,
      items: [
        { title: "Estética atemporal", text: "Veta y tono naturales que combinan con interiores clásicos y modernos." },
        { title: "Se puede renovar", text: "La madera maciza y muchos pisos de ingeniería pueden lijarse y barnizarse con los años." },
        { title: "Aumenta el valor", text: "Una característica que compradores e inquilinos buscan." },
        { title: "Maciza o de ingeniería", text: "La de ingeniería se adapta a más contrapisos y condiciones." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("pisos de madera"),
      items: [
        { title: "Mediciones y plan de trazado", text: "Dirección de las tablas, línea de inicio y transiciones planificadas antes de empezar." },
        { title: "Retiro del piso anterior", text: "Lo retiramos y nos lo llevamos cuando forma parte del alcance." },
        { title: "Revisión y preparación del contrapiso", text: "Nivelación y estado corregidos para que el piso quede firme y silencioso." },
        { title: "Instalación según el fabricante", text: "Clavada, pegada o flotante, según el producto." },
        { title: "Molduras, transiciones y revisión", text: "Acabados limpios, limpieza y fotos de antes y después." },
      ],
    },
    stepsIntro,
    steps: steps("pisos de madera"),
    faq: [
      {
        q: "Madera maciza o de ingeniería: ¿cuál debo elegir?",
        a: "La madera maciza puede renovarse más veces; la de ingeniería es más estable y funciona sobre más tipos de contrapiso. Le recomendamos una según su espacio y su contrapiso.",
      },
      { q: "¿Pueden instalar madera en un sótano?" },
      { q: "¿Cuánto tarda la instalación de madera?" },
      { q: "¿Puedo proporcionar mi propia madera?" },
    ],
    related: { title: "Suele combinarse\ncon pisos de madera.", items: [{ text: rel.sanding }, { text: rel.stairs }, { text: rel.lvp }] },
    final: { title: "¿Listo para empezar\nsu proyecto de\npisos de madera?", text: finalText },
  },

  "luxury-vinyl-plank": {
    eyebrow: flooring,
    title: [{ text: "Instalación de\nvinilo de lujo " }, { text: "hecho para\nla vida diaria." }],
    lede: "El aspecto de la madera o la piedra natural con el rendimiento práctico que necesitan los espacios con mucho uso. Instalado con atención al trazado, el contrapiso y las transiciones, para que luzca bien y se mantenga así.",
    stats: [{ value: "Hogares y alquileres", label: "Residencial y multifamiliar" }, free, { value: "Rápido", label: "Ideal para rotación de unidades" }],
    overview: {
      title: "El aspecto de la madera.\nLo práctico del vinilo.",
      lead: "El vinilo de lujo (LVP) es uno de los pisos más solicitados por una razón: parece madera real, es cómodo al pisar y soporta niños, mascotas e inquilinos mejor que la mayoría de los materiales. Muchos productos son resistentes al agua o impermeables, según la línea que elija.",
      body: "La diferencia entre un piso LVP que dura y uno que se separa está en la instalación. Revisamos la nivelación del contrapiso, planificamos el trazado para que uniones y extremos se vean naturales, dejamos las juntas de dilatación correctas y terminamos con transiciones limpias entre habitaciones.",
    },
    price: { title: "Vea su precio de\ninstalación de LVP\nen 30 segundos.", text: quickPrice },
    fit: {
      title: "Cuándo conviene\nel vinilo de lujo.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Quiere aspecto de madera con menos mantenimiento",
        "Tiene niños, mascotas o mucho tránsito",
        "Administra alquileres o unidades que rotan seguido",
        "Necesita un piso práctico para cocinas o sótanos (según el producto)",
      ],
      noTitle,
      no: [{ text: "Quiere un piso que pueda lijarse y renovarse durante décadas" }, { text: "El espacio necesita una superficie sin juntas y resistente a químicos, como un garaje" }],
    },
    benefits: {
      title: "Por qué los clientes\neligen LVP.",
      intro: benefitsIntro,
      items: [
        { title: "Acabados realistas", text: "Aspecto de madera y piedra en muchos tonos y tamaños." },
        { title: "Rendimiento práctico", text: "Muchas líneas son resistentes al agua o impermeables (según el producto)." },
        { title: "Cómodo y silencioso", text: "Más suave y cálido al pisar que la cerámica." },
        { title: "Ideal para rotaciones", text: "Perfecto para rotación de unidades y renovaciones rápidas." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("LVP"),
      items: [
        { title: "Mediciones y trazado", text: "Dirección de tablas y patrón de uniones planificados para un aspecto natural." },
        { title: "Retiro del piso anterior", text: "Alfombra, cerámica o vinilo viejo retirados cuando se incluye." },
        { title: "Nivelación del contrapiso", text: "El paso más importante en los pisos de encastre (click)." },
        { title: "Instalación según el fabricante", text: "Juntas de dilatación, base y transiciones bien hechas." },
        { title: "Molduras, limpieza y revisión", text: "Zócalo o cuarto de caña, limpieza y fotos." },
      ],
    },
    stepsIntro,
    steps: steps("LVP"),
    faq: [
      {
        q: "¿El LVP es impermeable?",
        a: "Depende del producto. Muchas líneas de LVP son resistentes al agua o impermeables en la superficie. Confirmamos la clasificación del producto en su presupuesto.",
      },
      { q: "¿Se puede instalar LVP sobre mi piso actual?" },
      { q: "¿El LVP es bueno para unidades de alquiler?" },
      { q: "¿Cuánto tarda la instalación de LVP?" },
    ],
    related: { title: "Suele combinarse\ncon LVP.", items: [{ text: rel.hardwood }, { text: rel.tile }, { text: rel.commercial }] },
    final: { title: "¿Listo para empezar\nsu proyecto de LVP?", text: finalText },
  },

  "tile-flooring": {
    eyebrow: flooring,
    title: [{ text: "Instalación de\npisos de cerámica " }, { text: "con\nlíneas precisas." }],
    lede: "Cerámica y porcelanato instalados sobre una base bien preparada, con juntas uniformes, diseños alineados y acabados cuidados. Un piso que luce impecable durante años.",
    stats: [{ value: "Cerámica y porcelanato", label: "Pisos y entradas" }, free, { value: "Diseños", label: "Recto, escalonado, espiga" }],
    overview: {
      title: "La cerámica es tan buena\ncomo lo que tiene debajo.",
      lead: "La cerámica es uno de los pisos más duraderos y resistentes a la humedad. Es ideal para baños, cocinas, entradas y cuartos de lavado, y el porcelanato en particular resiste un uso diario intenso.",
      body: "Las piezas rotas y la lechada suelta suelen venir de una base débil o un trazado apresurado. Empezamos por la base, planificamos el trazado para que los cortes queden equilibrados y los diseños alineados, y terminamos con juntas uniformes y bordes limpios.",
    },
    price: { title: "Vea su precio de\ninstalación de cerámica\nen 30 segundos.", text: quickPrice },
    fit: {
      title: "Cuándo conviene\nla cerámica.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "El área se moja: baños, cuartos de lavado, entradas",
        "Quiere una superficie muy resistente y fácil de limpiar",
        "Quiere piezas de gran formato o un diseño definido",
        "Necesita un piso que combine con una ducha o salpicadero de cerámica",
      ],
      noTitle,
      no: [{ text: "Quiere algo más cálido y suave al pisar" }, { text: "Va a remodelar todo el baño, no solo el piso" }],
    },
    benefits: {
      title: "Por qué los clientes\neligen cerámica.",
      intro: benefitsIntro,
      items: [
        { title: "Resiste la humedad", text: "La elección natural para zonas húmedas y de mucho tránsito." },
        { title: "Flexibilidad de diseño", text: "Tamaños, acabados y diseños para cualquier estilo." },
        { title: "Larga duración", text: "El porcelanato resiste un uso diario intenso." },
        { title: "Fácil mantenimiento", text: "Fácil de limpiar con la lechada y el sellador adecuados." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("cerámica"),
      items: [
        { title: "Plan de trazado", text: "Cortes equilibrados, diseños centrados y líneas alineadas." },
        { title: "Retiro del piso anterior", text: "Cerámica, vinilo o alfombra vieja retirados cuando se incluye." },
        { title: "Preparación de la base", text: "Una base plana y firme, la clave para que la cerámica no se agriete." },
        { title: "Colocación, juntas y lechada", text: "Juntas uniformes y líneas de lechada limpias." },
        { title: "Bordes, transiciones y revisión", text: "Acabados limpios, limpieza y fotos." },
      ],
    },
    stepsIntro,
    steps: steps("cerámica"),
    faq: [
      {
        q: "Cerámica o porcelanato: ¿cuál es la diferencia?",
        a: "El porcelanato es más denso y resiste mejor la humedad y el desgaste. La cerámica es una gran opción para áreas de menos tránsito. Le ayudamos a elegir según el espacio.",
      },
      { q: "¿Pueden instalar piezas de gran formato?" },
      { q: "¿Sellan la lechada?" },
      { q: "¿Cuánto tiempo debo esperar para pisar la cerámica nueva?" },
    ],
    related: { title: "Suele combinarse\ncon cerámica.", items: [{ text: rel.bathroom }, { text: rel.lvp }, { text: rel.room }] },
    final: { title: "¿Listo para\nempezar su proyecto\nde cerámica?", text: finalText },
  },

  "carpet-installation": {
    eyebrow: flooring,
    title: [{ text: "Instalación de alfombra\n" }, { text: "colocada por\nprofesionales." }],
    lede: "Pisos cómodos y silenciosos ajustados a las medidas de su habitación, con uniones bien ubicadas, el acolchado correcto y transiciones limpias. Residencial y comercial.",
    stats: [{ value: "Hogares y oficinas", label: "Residencial y comercial" }, free, { value: "Uniones", label: "Planificadas para que se noten menos" }],
    overview: {
      title: "Comodidad que se siente.\nUniones que no se ven.",
      lead: "La alfombra hace que una habitación sea más cálida, silenciosa y cómoda; por eso sigue siendo favorita en dormitorios, salas familiares y muchas oficinas. También es una de las formas más económicas de renovar un espacio.",
      body: "Un buen trabajo de alfombra es sobre todo planificación: dónde quedan las uniones, hacia dónde va el pelo, qué acolchado lleva debajo y cómo se une con los pisos de alrededor. Planificamos todo eso antes de cortar, para que el resultado se vea a medida, no remendado.",
    },
    price: { title: "Vea su precio de\ninstalación de alfombra\nen 30 segundos.", text: quickPrice },
    fit: {
      title: "Cuándo conviene\nla alfombra.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Quiere una habitación cálida, silenciosa y cómoda",
        "El espacio es un dormitorio, sala familiar u oficina",
        "Quiere una renovación económica",
        "Necesita reducir el ruido entre pisos",
      ],
      noTitle,
      no: [{ text: "El espacio se moja o requiere limpiar derrames a menudo" }, { text: "Quiere reemplazar con facilidad partes dañadas en un espacio comercial" }],
    },
    benefits: {
      title: "Por qué los clientes\neligen alfombra.",
      intro: benefitsIntro,
      items: [
        { title: "Comodidad al pisar", text: "Suave, cálida y acogedora." },
        { title: "Reduce el ruido", text: "Ayuda a silenciar habitaciones y pisos superiores." },
        { title: "Económica", text: "Una gran renovación por la inversión." },
        { title: "Ajuste a medida", text: "Uniones y transiciones planificadas según la habitación." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("alfombra"),
      items: [
        { title: "Mediciones y plan de uniones", text: "Uniones donde menos se notan." },
        { title: "Retiro de alfombra y acolchado viejos", text: "Nos los llevamos cuando forman parte del alcance." },
        { title: "Acolchado y tiras de agarre", text: "El acolchado adecuado para la alfombra y la habitación." },
        { title: "Estirado y ajuste", text: "Bien estirada para evitar arrugas y ondas." },
        { title: "Transiciones y revisión", text: "Bordes limpios, limpieza y fotos." },
      ],
    },
    stepsIntro,
    steps: steps("alfombra"),
    faq: [
      { q: "¿El acolchado está incluido?", a: "El acolchado figura en su presupuesto. Le recomendamos el tipo y el grosor adecuados para la alfombra y el espacio." },
      { q: "¿Habrá uniones?" },
      { q: "¿Instalan alfombra en escaleras?" },
      { q: "¿Mueven los muebles?" },
    ],
    related: { title: "Suele combinarse\ncon alfombra.", items: [{ text: rel.carpetTile }, { text: rel.stairs }, { text: rel.lvp }] },
    final: { title: "¿Listo para empezar\nsu proyecto\nde alfombra?", text: finalText },
  },

  "carpet-tile-installation": {
    eyebrow: flooring,
    title: [{ text: "Losetas de alfombra " }, { text: "para\nespacios activos." }],
    lede: "Losetas de alfombra modulares para oficinas, propiedades multifamiliares y espacios comerciales. Trazados repetibles, reemplazo parcial fácil y alineación cuidadosa de pared a pared.",
    stats: [{ value: "Oficinas", label: "Entornos comerciales" }, free, { value: "Reemplazables", label: "Loseta por loseta" }],
    overview: {
      title: "Un piso que se\nadapta a cómo se\nusa el espacio.",
      lead: "Las losetas de alfombra dan a los espacios comerciales la comodidad y la acústica de la alfombra con una gran ventaja práctica: cuando un área se mancha o se desgasta, se cambian unas pocas losetas, no toda la habitación. También abren opciones de diseño con patrones, bordes y señalización.",
      body: "Las instalaciones comerciales dependen de la alineación y la planificación. Trazamos líneas de referencia limpias, seguimos el método de instalación del fabricante y coordinamos las fases para que su equipo pueda seguir trabajando.",
    },
    price: { title: "Vea su precio de\nlosetas de alfombra\nen 30 segundos.", text: quickPrice },
    fit: {
      title: "Cuándo conviene\nla loseta\nde alfombra.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Administra una oficina, pasillo o área común",
        "Quiere reemplazar zonas gastadas sin rehacer la habitación",
        "Necesita un diseño con patrones o zonas",
        "Quiere buena acústica y comodidad en un espacio de trabajo",
      ],
      noTitle,
      no: [{ text: "Es un dormitorio o sala, donde la alfombra continua se siente mejor" }, { text: "El área necesita una superficie dura y fácil de limpiar" }],
    },
    benefits: {
      title: "Por qué los clientes\neligen losetas\nde alfombra.",
      intro: benefitsIntro,
      items: [
        { title: "Reemplazo parcial", text: "Cambie las losetas dañadas en vez de todo el piso." },
        { title: "Opciones de diseño", text: "Patrones, bordes y zonas para orientar." },
        { title: "Comodidad y acústica", text: "Espacios de trabajo más silenciosos y cómodos." },
        { title: "Instalación por fases", text: "Planificada según cómo funciona el espacio." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("losetas de alfombra"),
      items: [
        { title: "Trazado y líneas de referencia", text: "Patrones y alineación planificados antes de instalar." },
        { title: "Retiro del piso anterior", text: "Alfombra o losetas viejas retiradas cuando se incluye." },
        { title: "Preparación del piso", text: "Una base limpia y plana para el adhesivo y las losetas." },
        { title: "Instalación según el método", text: "Monolítico, cuarto de vuelta o escalonado, según el producto." },
        { title: "Transiciones y revisión", text: "Bordes limpios, limpieza y fotos." },
      ],
    },
    stepsIntro,
    steps: steps("losetas de alfombra"),
    faq: [
      { q: "¿Pueden instalar losetas en una oficina ocupada?", a: "Sí. Planificamos las fases y el acceso con su equipo para reducir las interrupciones." },
      { q: "¿Guardan losetas de repuesto?" },
      { q: "¿Qué patrón de instalación debo elegir?" },
      { q: "¿Se pueden instalar losetas sobre un piso existente?" },
    ],
    related: { title: "Suele combinarse\ncon losetas\nde alfombra.", items: [{ text: rel.commercial }, { text: rel.carpet }, { text: rel.lvp }] },
    final: { title: "¿Listo para empezar\nsu proyecto de\nlosetas de alfombra?", text: finalText },
  },

  "epoxy-flooring": {
    eyebrow: flooring,
    title: [{ text: "Pisos\nde epoxi " }, { text: "con un acabado\nintencional." }],
    lede: "Sistemas de epoxi sin juntas para garajes, sótanos y espacios comerciales y de servicio adecuados. Planificados según el estado de su concreto, porque la preparación es lo que hace durar el epoxi.",
    stats: [{ value: "Garajes y servicio", label: "Residencial y comercial" }, free, { value: "Sin juntas", label: "Acabado fácil de limpiar" }],
    overview: {
      title: "Un piso sin juntas\nfácil de mantener.",
      lead: "El epoxi convierte el concreto desnudo en una superficie limpia, continua y fácil de mantener. Es una mejora popular para garajes, sótanos, talleres y espacios comerciales adecuados, y puede terminarse en colores sólidos o con hojuelas decorativas.",
      body: "La mayoría de las fallas del epoxi vienen de saltarse la preparación. Primero evaluamos el concreto, buscamos humedad y recubrimientos existentes, y preparamos la superficie antes de aplicar el sistema elegido. El rendimiento depende del producto y de las condiciones, y le explicamos ambos en su presupuesto.",
    },
    price: { title: "Vea su precio de\npiso de epoxi\nen 30 segundos.", text: quickPrice },
    fit: {
      title: "Cuándo conviene\nel epoxi.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Tiene un garaje, sótano o cuarto de servicio de concreto",
        "Quiere una superficie sin juntas y fácil de limpiar",
        "Quiere un aspecto más limpio y terminado en un taller",
        "Está mejorando un área comercial o industrial ligera adecuada",
      ],
      noTitle,
      no: [{ text: "Quiere un piso cálido con aspecto de madera para zonas de estar" }, { text: "El piso es de madera, no de concreto" }],
    },
    benefits: {
      title: "Por qué los clientes\neligen epoxi.",
      intro: benefitsIntro,
      items: [
        { title: "Superficie continua", text: "Sin juntas donde se acumule la suciedad." },
        { title: "Fácil mantenimiento", text: "Fácil de barrer y trapear." },
        { title: "Opciones de acabado", text: "Colores sólidos u hojuelas decorativas." },
        { title: "Según la base", text: "Preparación elegida según el estado de su concreto." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("epoxi"),
      items: [
        { title: "Evaluación del concreto", text: "Revisamos estado, humedad, grietas y recubrimientos existentes." },
        { title: "Preparación de la superficie", text: "Limpieza y perfilado para que el recubrimiento adhiera." },
        { title: "Grietas y reparaciones", text: "Reparaciones antes del recubrimiento, cuando se incluyen." },
        { title: "Aplicación del recubrimiento", text: "El sistema elegido, aplicado en el orden correcto." },
        { title: "Curado y revisión", text: "Indicaciones claras para volver a usarlo, limpieza y fotos." },
      ],
    },
    stepsIntro,
    steps: steps("epoxi"),
    faq: [
      { q: "¿Cuánto dura el epoxi?", a: "Depende del producto, la preparación y el uso del espacio. Le explicamos qué esperar del sistema que recomendamos." },
      { q: "¿Se puede aplicar epoxi sobre un piso agrietado o manchado?" },
      { q: "¿Cuánto tiempo debo esperar para usar el piso?" },
      { q: "¿El epoxi es resbaladizo?" },
    ],
    related: { title: "Suele combinarse\ncon epoxi.", items: [{ text: rel.commercial }, { text: rel.tile }, { text: rel.room }] },
    final: { title: "¿Listo para empezar\nsu proyecto\nde epoxi?", text: finalText },
  },

  "commercial-flooring": {
    eyebrow: flooring,
    title: [{ text: "Pisos comerciales\n" }, { text: "que mantienen\nel negocio en marcha." }],
    lede: "Instalación, reemplazo y reparación para oficinas, locales comerciales, propiedades multifamiliares y otros proyectos comerciales. Alcances claros, horarios prácticos y menos interrupciones evitables.",
    stats: [
      { value: "Oficinas y locales", label: "Tipos de propiedad" },
      { value: "Por escrito", label: "Alcance con inclusiones" },
      { value: "1", label: "Persona de contacto asignada" },
    ],
    overview: {
      title: "El piso correcto\npara el espacio, con\nun calendario que funciona.",
      lead: "Los pisos comerciales soportan más tránsito y tienen menos margen para detenerse. Le ayudamos a elegir materiales según el uso, desde losetas de alfombra y LVP hasta VCT y vinilo en rollo, y planificamos la instalación según cómo funciona su propiedad.",
      body: "Cada proyecto comercial incluye un alcance por escrito con inclusiones y exclusiones, material y mano de obra detallados y una persona de contacto asignada. Para administradores de propiedades y contratistas generales, eso significa menos sorpresas y una entrega limpia.",
    },
    price: {
      title: "Cuéntenos sobre su\nproyecto comercial.",
      text: "Las instalaciones comerciales se cotizan por proyecto. Envíenos el tipo de propiedad, el tamaño y sus plazos, y le responderemos con un alcance y un precio por escrito.",
    },
    fit: {
      title: "Cuándo conviene\nun piso\ncomercial.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Administra oficinas, locales o propiedades multifamiliares",
        "Necesita trabajar por fases alrededor de inquilinos u operaciones",
        "Es contratista general y busca un socio de pisos",
        "Necesita resultados uniformes en muchas unidades",
      ],
      noTitle,
      no: [{ text: "Es una sola habitación de su casa" }, { text: "Solo necesita un recubrimiento para garaje o área de servicio" }],
    },
    benefits: {
      title: "Por qué los clientes\neligen nuestros\npisos comerciales.",
      intro: benefitsIntro,
      items: [
        { title: "Alcances claros por escrito", text: "Inclusiones, exclusiones, material y mano de obra." },
        { title: "Horarios prácticos", text: "Fases y acceso planificados con su equipo." },
        { title: "Materiales comerciales", text: "Losetas de alfombra, LVP, VCT, vinilo en rollo y más." },
        { title: "Una sola persona de contacto", text: "Avisos para su jefe de obra o administrador." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("pisos comerciales"),
      items: [
        { title: "Recorrido y revisión de planos", text: "Espacio, planos, acceso y restricciones revisados." },
        { title: "Alcance y presupuesto por escrito", text: "Material y mano de obra detallados." },
        { title: "Plan por fases", text: "Trabajo secuenciado según la operación." },
        { title: "Instalación y reparación", text: "Según el fabricante, área por área." },
        { title: "Lista de pendientes y revisión", text: "Revisión final y documentación." },
      ],
    },
    stepsIntro,
    steps: steps("pisos comerciales"),
    faq: [
      {
        q: "¿Qué materiales instalan en espacios comerciales?",
        a: "Losetas de alfombra, LVP y LVT, VCT, vinilo en rollo, cerámica y epoxi para áreas adecuadas. Recomendamos según el tránsito y el uso.",
      },
      { q: "¿Pueden trabajar fuera de horario o por fases?" },
      { q: "¿Trabajan con contratistas generales?" },
      { q: "¿Se encargan de la rotación de unidades multifamiliares?" },
    ],
    related: { title: "Suele combinarse con\npisos comerciales.", items: [{ text: rel.carpetTile }, { text: rel.lvp }, { text: rel.epoxy }] },
    final: { title: "¿Listo para empezar\nsu proyecto de\npisos comerciales?", text: finalText },
  },

  "stairs-handrails": {
    eyebrow: renovation,
    title: [{ text: "Escaleras y\npasamanos " }, { text: "hechos para\ncada escalón." }],
    lede: "Instalación o mejora de escaleras y pasamanos, desde la elección del material hasta el ajuste y el acabado cuidadosos. La escalera es la pieza central de un hogar, así que los detalles importan.",
    stats: [{ value: "Peldaños", label: "Madera y acabados a juego" }, free, { value: "Coherente", label: "A juego con sus pisos" }],
    overview: {
      title: "La escalera es lo\nque todos miran.",
      lead: "Las escaleras alfombradas o gastadas pueden hacer que toda la casa se vea anticuada. Reemplazar huellas y contrahuellas, o mejorar pasamanos y balaustres, es una de las mejoras más visibles que puede hacer, sobre todo si combina con pisos nuevos.",
      body: "Las escaleras son trabajo de precisión: cada huella debe encajar, cada nariz debe alinearse y el pasamanos debe sentirse firme. Los requisitos de seguridad y de código aplicables se evalúan en cada proyecto antes de empezar.",
    },
    price: { title: "Vea su precio de\nescaleras y pasamanos\nen 30 segundos.", text: quickPrice },
    fit: {
      title: "Cuándo conviene\nrenovar escaleras\ny pasamanos.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Está instalando pisos nuevos y quiere escaleras a juego",
        "Sus escaleras tienen alfombra y quiere madera",
        "Su pasamanos o balaustres se ven anticuados o están flojos",
        "Quiere una mejor primera impresión en la entrada",
      ],
      noTitle,
      no: [{ text: "Solo quiere renovar el acabado de la madera existente" }, { text: "Prefiere alfombra en las escaleras" }],
    },
    benefits: {
      title: "Por qué los clientes\neligen escaleras\ny pasamanos.",
      intro: benefitsIntro,
      items: [
        { title: "Un punto focal", text: "La mejora que los invitados notan primero." },
        { title: "Acabados a juego", text: "Huellas y narices que combinan con sus pisos." },
        { title: "Ajuste cuidadoso", text: "Cada huella medida y ajustada." },
        { title: "Aumenta el valor", text: "Una mejora visible que los compradores notan." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("escaleras y pasamanos"),
      items: [
        { title: "Mediciones y diseño", text: "Cada escalón medido; materiales y estilo elegidos." },
        { title: "Retiro del revestimiento anterior", text: "Alfombra o huellas gastadas retiradas cuando se incluye." },
        { title: "Huellas, contrahuellas y narices", text: "Ajustadas y fijadas para un resultado limpio y silencioso." },
        { title: "Pasamanos y balaustres", text: "Instalados o mejorados según el alcance acordado." },
        { title: "Acabado y revisión", text: "Tinte o acabado, limpieza y fotos." },
      ],
    },
    stepsIntro,
    steps: steps("escaleras y pasamanos"),
    faq: [
      {
        q: "¿Pueden reemplazar escaleras alfombradas por madera?",
        a: "Sí. Retiramos la alfombra, evaluamos la estructura de la escalera e instalamos huellas y contrahuellas nuevas a juego con sus pisos.",
      },
      { q: "¿Pueden igualar el color de mi piso actual?" },
      { q: "¿Instalan pasamanos y balaustres nuevos?" },
      { q: "¿Cuánto tarda un proyecto de escalera?" },
    ],
    related: { title: "Suele combinarse\ncon escaleras\ny pasamanos.", items: [{ text: rel.hardwood }, { text: rel.sanding }, { text: rel.room }] },
    final: { title: "¿Listo para empezar\nsu proyecto de\nescaleras y pasamanos?", text: finalText },
  },

  "sanding-refinishing": {
    eyebrow: renovation,
    title: [{ text: "Lijado y\nbarnizado de madera " }, { text: "como\nnueva otra vez." }],
    lede: "Restaure madera gastada, rayada u opaca sin reemplazarla. Lijamos, renovamos y barnizamos los pisos adecuados para devolverles su belleza y prolongar su vida útil.",
    stats: [{ value: "Restaurar", label: "En lugar de reemplazar" }, free, { value: "Color", label: "Cambie el tono si quiere" }],
    overview: {
      title: "Quizá su piso solo\nnecesita una segunda vida.",
      lead: "Muchos pisos de madera que parecen gastados siguen en perfecto estado por debajo. El lijado elimina rayones, manchas y el acabado viejo, y un acabado nuevo recupera la veta, o cambia el color por completo, por una fracción del costo de pisos nuevos.",
      body: "No todos los pisos se pueden lijar igual. El tipo de madera, el grosor de las tablas y su estado definen el método, por eso evaluamos primero el piso y le decimos con honestidad si conviene más renovarlo o reemplazarlo.",
    },
    price: { title: pricedTitle, text: priced("El lijado y barnizado") },
    fit: {
      title: "Cuándo conviene\nlijar y barnizar.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Su madera está rayada, opaca o descolorida",
        "Quiere un color nuevo sin reemplazar el piso",
        "Está preparando una casa o unidad para vender o alquilar",
        "Las tablas siguen estructuralmente sanas",
      ],
      noTitle,
      no: [{ text: "Las tablas están muy dañadas, combadas o empapadas" }, { text: "El piso es laminado o vinilo, que no se puede lijar" }],
    },
    benefits: {
      title: "Por qué los clientes\neligen lijar\ny barnizar.",
      intro: benefitsIntro,
      items: [
        { title: "Aspecto como nuevo", text: "Rayones y desgaste eliminados." },
        { title: "Cambie el color", text: "Tonos más claros, más oscuros o naturales." },
        { title: "Más barato que reemplazar", text: "Conserve el piso que ya tiene." },
        { title: "Prolonga la vida del piso", text: "Un acabado protector nuevo." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("lijado y barnizado"),
      items: [
        { title: "Evaluación del piso", text: "Revisamos tipo de madera, grosor y estado." },
        { title: "Lijado", text: "Se elimina el acabado viejo y el desgaste superficial." },
        { title: "Reparaciones menores", text: "Pequeñas reparaciones y cambio de tablas cuando se incluye." },
        { title: "Tinte y acabado", text: "Muestra de color aprobada y luego capas de acabado." },
        { title: "Curado y revisión", text: "Indicaciones para volver a usarlo, limpieza y fotos." },
      ],
    },
    stepsIntro,
    steps: steps("lijado y barnizado"),
    faq: [
      {
        q: "¿Cuántas veces se puede renovar un piso de madera?",
        a: "Depende de la madera y de la capa de desgaste. La madera maciza suele poder renovarse varias veces; en los pisos de ingeniería depende de la capa superior.",
      },
      { q: "¿Pueden cambiar el color de mis pisos?" },
      { q: "¿Cuánto tiempo debo esperar para pisar los pisos renovados?" },
      { q: "¿Se puede renovar la madera de ingeniería?" },
    ],
    related: { title: "Suele combinarse\ncon lijado\ny barnizado.", items: [{ text: rel.hardwood }, { text: rel.stairs }, { text: rel.room }] },
    final: { title: "¿Listo para empezar\nsu proyecto de\nlijado y barnizado?", text: finalText },
  },

  "room-remodeling": {
    eyebrow: renovation,
    title: [{ text: "Remodelación\n" }, { text: "de los espacios que\nusa cada día." }],
    lede: "Mejoras interiores que pueden incluir pisos, superficies, molduras y otros acabados, coordinadas bajo un solo alcance definido. Un equipo, un presupuesto, una persona de contacto.",
    stats: [{ value: "Pisos y acabados", label: "Alcance coordinado" }, free, { value: "1", label: "Persona de contacto" }],
    overview: {
      title: "Una habitación terminada,\nno solo un piso nuevo.",
      lead: "A veces un piso nuevo es el comienzo, no todo el proyecto. La remodelación reúne el piso, las molduras, las superficies y los detalles de acabado, para que el espacio se sienta completo y funcione mejor para su uso.",
      body: "Cada remodelación empieza con un alcance definido: qué incluye, qué no, materiales y fechas, todo por escrito. El trabajo se limita a las capacidades confirmadas para su proyecto, así las expectativas quedan claras desde el primer día.",
    },
    price: { title: pricedTitle, text: priced("La remodelación de habitaciones") },
    fit: {
      title: "Cuándo conviene\nremodelar\nuna habitación.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "Quiere renovar una sala, dormitorio o sótano",
        "Está cambiando pisos y quiere molduras y acabados a juego",
        "Está preparando una propiedad para vender o alquilar",
        "Quiere un solo equipo en lugar de coordinar varios",
      ],
      noTitle,
      no: [{ text: "Solo necesita cambiar el piso" }, { text: "La habitación es un baño" }],
    },
    benefits: {
      title: "Por qué los clientes\neligen remodelar.",
      intro: benefitsIntro,
      items: [
        { title: "Acabados coordinados", text: "Pisos, molduras y superficies que combinan." },
        { title: "Un solo alcance por escrito", text: "Inclusiones y exclusiones claras." },
        { title: "Una sola persona de contacto", text: "Sin coordinar varios contratistas." },
        { title: "Aumenta el valor", text: "Una habitación terminada que compradores e inquilinos notan." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("remodelación"),
      items: [
        { title: "Recorrido y alcance", text: "Objetivos, presupuesto y prioridades definidos." },
        { title: "Demolición y retiro", text: "Cuando forma parte del alcance." },
        { title: "Pisos y superficies", text: "Instalados según el fabricante." },
        { title: "Molduras y acabados", text: "Zócalos, transiciones y trabajos de acabado." },
        { title: "Revisión final", text: "Lista de pendientes, limpieza y fotos." },
      ],
    },
    stepsIntro,
    steps: steps("remodelación"),
    faq: [
      {
        q: "¿Qué puede incluir una remodelación de habitación?",
        a: "Puede incluir pisos, superficies, molduras y otros acabados, según el alcance definido y las capacidades confirmadas para su proyecto.",
      },
      { q: "¿Se encargan de los permisos?" },
      { q: "¿Puedo vivir en la casa durante la remodelación?" },
      { q: "¿Cuánto tarda la remodelación de una habitación?" },
    ],
    related: { title: "Suele combinarse\ncon remodelación.", items: [{ text: rel.bathroom }, { text: rel.hardwood }, { text: rel.stairs }] },
    final: { title: "¿Listo para empezar\nsu proyecto de\nremodelación?", text: finalText },
  },

  "bathroom-remodeling": {
    eyebrow: renovation,
    title: [{ text: "Remodelación de baños " }, { text: "ejecutada con cuidado." }],
    lede: "Cerámica, pisos y acabados coordinados para un baño cómodo, funcional y fácil de mantener limpio. Alcance claro, detalles cuidados y un resultado que disfrutará cada día.",
    stats: [{ value: "Cerámica y pisos", label: "Alcance coordinado" }, free, { value: "Detalle", label: "Líneas y bordes limpios" }],
    overview: {
      title: "El espacio que usa\ncada mañana merece\nlos detalles.",
      lead: "La remodelación del baño es una de las mejoras que más se sienten en casa, y una de las primeras que notan los compradores. Cerámica nueva, un piso nuevo y acabados coordinados pueden hacer que un baño anticuado se sienta limpio, luminoso y nuevo.",
      body: "Los baños son cuestión de agua y precisión. Nos enfocamos en una buena preparación, un trabajo de cerámica uniforme y bordes limpios. El alcance está sujeto a los permisos aplicables, oficios calificados y la disponibilidad confirmada del servicio, todo definido antes de empezar.",
    },
    price: { title: pricedTitle, text: priced("La remodelación de baños") },
    fit: {
      title: "Cuándo conviene\nremodelar\nel baño.",
      intro: fitIntro,
      yesTitle,
      yes: [
        "La cerámica o el piso de su baño se ve anticuado o dañado",
        "Quiere un baño más limpio y fácil de mantener",
        "Está preparando una casa o unidad para vender o alquilar",
        "Quiere cerámica, piso y acabados coordinados por un solo equipo",
      ],
      noTitle,
      no: [{ text: "Solo necesita un piso nuevo en el baño" }, { text: "El proyecto es otra habitación de la casa" }],
    },
    benefits: {
      title: "Por qué los clientes\neligen remodelar\nsu baño.",
      intro: benefitsIntro,
      items: [
        { title: "Superficies para la humedad", text: "Cerámica y pisos elegidos para zonas húmedas." },
        { title: "Un aspecto fresco y moderno", text: "Cerámica y acabados coordinados." },
        { title: "Gran retorno", text: "Una de las mejoras que más notan los compradores." },
        { title: "Detalles cuidados", text: "Lechada, bordes y transiciones limpios." },
      ],
    },
    included: {
      title: includedTitle,
      text: included("remodelación de baños"),
      items: [
        { title: "Diseño y alcance", text: "Cerámica, trazado y acabados definidos por escrito." },
        { title: "Demolición y retiro", text: "Cerámica y pisos viejos retirados cuando se incluye." },
        { title: "Preparación de superficies", text: "Una base adecuada para pisos y paredes." },
        { title: "Instalación de cerámica y pisos", text: "Juntas uniformes y diseños alineados." },
        { title: "Acabado y revisión", text: "Molduras, limpieza y fotos de antes y después." },
      ],
    },
    stepsIntro,
    steps: steps("remodelación de baños"),
    faq: [
      {
        q: "¿Qué incluye una remodelación de baño?",
        a: "El alcance puede incluir cerámica, pisos y acabados coordinados. Todo se define por escrito antes de empezar.",
      },
      { q: "¿Se encargan de plomería y electricidad?" },
      { q: "¿Cuánto tarda la remodelación de un baño?" },
      { q: "¿Pueden cambiar solo la cerámica de la ducha o el piso?" },
    ],
    related: { title: "Suele combinarse\ncon remodelación\nde baños.", items: [{ text: rel.tile }, { text: rel.room }, { text: rel.lvp }] },
    final: { title: "¿Listo para empezar\nsu proyecto de\nremodelación de baño?", text: finalText },
  },
};

export default servicePages;
