import type { Language } from './translations'

export interface HemingwayPageContent {
  metaTitle: string
  backToHome: string
  eyebrow: string
  title: string
  titleHighlight: string
  subtitle: string
  portraitCaption: string
  portraitYears: string
  quoteText: string
  quoteAuthor: string
  whyNameTitle: string
  whyNameParagraphs: string[]
  principlesTitle: string
  principlesSubtitle: string
  principles: {
    tag: string
    title: string
    description: string
  }[]
  timelineTitle: string
  timelineSubtitle: string
  timeline: {
    year: string
    location: string
    title: string
    description: string
  }[]
  ctaBoxTitle: string
  ctaBoxDesc: string
  ctaExploreTracks: string
  ctaAccessAva: string
  navLinkLabel: string
  aboutBtnLabel: string
}

export const hemingwayTranslations: Record<Language, HemingwayPageContent> = {
  pt: {
    metaTitle: 'Ernest Hemingway | Nossa Inspiração — Hemingway School',
    backToHome: 'Voltar para a Página Inicial',
    eyebrow: 'NOSSA INSPIRAÇÃO • LEGADO LITERÁRIO & DISCIPLINA',
    title: 'Ernest Hemingway: ',
    titleHighlight: 'Clareza, Coragem e Superação',
    subtitle:
      'Entenda por que o Prêmio Nobel de Literatura norte-americano dá nome à nossa instituição e como seus princípios de objetividade, disciplina diária e vivência multicultural guiam a formação da comunidade imigrante nos EUA.',
    portraitCaption: 'Ernest Miller Hemingway (1899–1961)',
    portraitYears: 'Prêmio Pulitzer (1953) • Prêmio Nobel de Literatura (1954)',
    quoteText:
      '“Não há nada de nobre em ser superior ao seu semelhante; a verdadeira nobreza consiste em ser superior ao que você era antes.”',
    quoteAuthor: 'Ernest Hemingway',
    whyNameTitle: 'Por que Hemingway School?',
    whyNameParagraphs: [
      'Nascido em Oak Park, Illinois, em 1899, Ernest Hemingway revolucionou a literatura e o jornalismo norte-americano ao provar que a verdadeira força da comunicação está na clareza, na precisão e na verdade prática — sem excessos ou barreiras desnecessárias.',
      'Ao longo de sua trajetória, Hemingway viveu fora de seu país, aprendeu novos idiomas, adaptou-se a diferentes culturas e enfrentou desafios extremos mantendo aquilo que definia como “elegância sob pressão” (grace under pressure).',
      'É exatamente essa filosofia que inspira a Hemingway School: oferecer ao profissional imigrante nos Estados Unidos um ensino direto ao ponto, respeitando a sua língua materna enquanto constrói confiança, qualificação certificada e protagonismo no mercado americano.',
    ],
    principlesTitle: '3 Princípios de Hemingway Aplicados ao Nosso Ensino',
    principlesSubtitle:
      'Transformamos a filosofia do autor em pilares práticos dentro do Ambiente Virtual de Aprendizagem (AVA).',
    principles: [
      {
        tag: 'PRINCÍPIO 01 • TEORIA DO ICEBERG',
        title: 'Objetividade Direta ao Ponto',
        description:
          'Hemingway eliminava o supérfluo para destacar o essencial. Nossas apostilas em PDF e vídeo-aulas seguem o mesmo rigor: conteúdo prático, aplicável no trabalho desde o primeiro dia.',
      },
      {
        tag: 'PRINCÍPIO 02 • DISCIPLINA DIÁRIA',
        title: 'Constância que Gera Resultados',
        description:
          'O autor escrevia todos os dias com método e foco, mesmo diante das adversidades. A jornada do imigrante nos EUA também é feita de dedicação diária — e nossa plataforma 24/7 acompanha o seu ritmo.',
      },
      {
        tag: 'PRINCÍPIO 03 • VISÃO MULTICULTURAL',
        title: 'Pontes Entre Idiomas e Culturas',
        description:
          'Como correspondente internacional que viveu entre os EUA, Europa e Caribe, Hemingway valorizava o diálogo entre culturas. Por isso ensinamos em Português, Inglês e Espanhol.',
      },
    ],
    timelineTitle: 'Marcos de uma Trajetória Extraordinária',
    timelineSubtitle:
      'De jovem repórter no meio-oeste americano a ícone mundial da perseverança e da escrita clara.',
    timeline: [
      {
        year: '1899',
        location: 'Oak Park, Illinois (EUA)',
        title: 'Raízes Norte-Americanas e Espírito Investigativo',
        description:
          'Nasce em uma família tradicional de Illinois, desenvolvendo desde cedo o gosto pela observação atenta, pelo trabalho duro e pela vida ao ar livre.',
      },
      {
        year: '1917–1926',
        location: 'Kansas City, Paris & Espanha',
        description:
          'No jornal The Kansas City Star aprende a regra de ouro: “frases curtas, inglês vigoroso e positivo”. Em Paris, consolida sua voz literária com o romance “O Sol Também Se Levanta”.',
        title: 'Do Jornalismo à Consagração Internacional',
      },
      {
        year: '1952–1954',
        location: 'Cuba, EUA & Estocolmo',
        title: '“O Velho e o Mar”, Pulitzer e Prêmio Nobel',
        description:
          'Publica sua obra-prima sobre a resiliência humana diante do impossível, conquistando o Prêmio Pulitzer (1953) e o Prêmio Nobel de Literatura (1954).',
      },
    ],
    ctaBoxTitle: 'Escreva o Próximo Capítulo da Sua Carreira nos EUA',
    ctaBoxDesc:
      'Assim como a superação é a marca das grandes histórias, a sua qualificação profissional começa com o primeiro passo.',
    ctaExploreTracks: 'Conhecer Trilhas de Formação',
    ctaAccessAva: 'Acessar Portal do Aluno (AVA)',
    navLinkLabel: 'Ernest Hemingway',
    aboutBtnLabel: 'Conheça a história de Ernest Hemingway',
  },

  en: {
    metaTitle: 'Ernest Hemingway | Our Inspiration — Hemingway School',
    backToHome: 'Back to Home Page',
    eyebrow: 'OUR INSPIRATION • LITERARY LEGACY & DISCIPLINE',
    title: 'Ernest Hemingway: ',
    titleHighlight: 'Clarity, Courage & Perseverance',
    subtitle:
      'Discover why the American Nobel Laureate inspires our institution—and how his principles of clarity, daily discipline, and multicultural experience guide immigrant professionals thriving in the United States.',
    portraitCaption: 'Ernest Miller Hemingway (1899–1961)',
    portraitYears: 'Pulitzer Prize (1953) • Nobel Prize in Literature (1954)',
    quoteText:
      '“There is nothing noble in being superior to your fellow man; true nobility is being superior to your former self.”',
    quoteAuthor: 'Ernest Hemingway',
    whyNameTitle: 'Why Hemingway School?',
    whyNameParagraphs: [
      'Born in Oak Park, Illinois in 1899, Ernest Hemingway revolutionized American literature and journalism by proving that true strength lies in clarity, precision, and practical truth—without unnecessary barriers.',
      'Throughout his life, Hemingway lived abroad, learned new languages, adapted to diverse cultures, and faced daunting challenges while embodying what he famously called “grace under pressure.”',
      'That exact philosophy drives Hemingway School: delivering straight-to-the-point professional education to the immigrant community in the U.S., honoring your native language while building confidence, certified skills, and leadership in the American market.',
    ],
    principlesTitle: '3 Hemingway Principles Applied to Our Teaching',
    principlesSubtitle:
      'We translate the author’s timeless discipline into practical pillars inside our Virtual Learning Environment (LMS).',
    principles: [
      {
        tag: 'PRINCIPLE 01 • THE ICEBERG THEORY',
        title: 'Straight-to-the-Point Clarity',
        description:
          'Hemingway stripped away excess to reveal what truly mattered. Our PDF workbooks and video lessons follow the same standard: practical knowledge you can apply at work from day one.',
      },
      {
        tag: 'PRINCIPLE 02 • DAILY DISCIPLINE',
        title: 'Consistency That Builds Mastery',
        description:
          'The author wrote every single day with focus and structure. An immigrant’s journey in America is also built on daily dedication—and our 24/7 platform adapts to your schedule.',
      },
      {
        tag: 'PRINCIPLE 03 • MULTICULTURAL VISION',
        title: 'Bridges Across Languages & Cultures',
        description:
          'As an international correspondent living across the U.S., Europe, and the Caribbean, Hemingway embraced cross-cultural dialogue. That is why we teach in Portuguese, English, and Spanish.',
      },
    ],
    timelineTitle: 'Milestones of an Extraordinary Journey',
    timelineSubtitle:
      'From a young Midwestern reporter to a global symbol of resilience and clear communication.',
    timeline: [
      {
        year: '1899',
        location: 'Oak Park, Illinois (USA)',
        title: 'American Roots & Keen Observation',
        description:
          'Born in Illinois, he developed an early appreciation for careful observation, hard work, and determination.',
      },
      {
        year: '1917–1926',
        location: 'Kansas City, Paris & Spain',
        title: 'From Newsroom Discipline to Global Acclaim',
        description:
          'At The Kansas City Star he mastered the golden rule: “Use short sentences. Use vigorous English.” In Paris, he published his landmark novel “The Sun Also Rises.”',
      },
      {
        year: '1952–1954',
        location: 'Cuba, USA & Stockholm',
        title: '“The Old Man and the Sea”, Pulitzer & Nobel Prize',
        description:
          'Published his timeless masterpiece on human resilience, earning both the Pulitzer Prize (1953) and the Nobel Prize in Literature (1954).',
      },
    ],
    ctaBoxTitle: 'Write the Next Chapter of Your Career in the U.S.',
    ctaBoxDesc:
      'Just as perseverance defines every great story, your certified professional growth begins with one decisive step.',
    ctaExploreTracks: 'Explore Training Tracks',
    ctaAccessAva: 'Access Student Portal (LMS)',
    navLinkLabel: 'Ernest Hemingway',
    aboutBtnLabel: 'Discover the story of Ernest Hemingway',
  },

  es: {
    metaTitle: 'Ernest Hemingway | Nuestra Inspiración — Hemingway School',
    backToHome: 'Volver a la Página Principal',
    eyebrow: 'NUESTRA INSPIRACIÓN • LEGADO LITERARIO Y DISCIPLINA',
    title: 'Ernest Hemingway: ',
    titleHighlight: 'Claridad, Coraje y Superación',
    subtitle:
      'Descubra por qué el Premio Nobel de Literatura estadounidense da nombre a nuestra institución y cómo sus principios de objetividad, disciplina diaria y vivencia multicultural guían a la comunidad inmigrante en EE. UU.',
    portraitCaption: 'Ernest Miller Hemingway (1899–1961)',
    portraitYears: 'Premio Pulitzer (1953) • Premio Nobel de Literatura (1954)',
    quoteText:
      '“No hay nada noble en ser superior a tu prójimo; la verdadera nobleza es ser superior a tu antiguo yo.”',
    quoteAuthor: 'Ernest Hemingway',
    whyNameTitle: '¿Por qué Hemingway School?',
    whyNameParagraphs: [
      'Nacido en Oak Park, Illinois, en 1899, Ernest Hemingway revolucionó la literatura y el periodismo norteamericano al demostrar que la verdadera fuerza está en la claridad, la precisión y la verdad práctica, sin barreras innecesarias.',
      'A lo largo de su vida, Hemingway vivió fuera de su país, aprendió otros idiomas, se adaptó a diversas culturas y enfrentó grandes desafíos manteniendo lo que definía como “elegancia bajo presión” (grace under pressure).',
      'Esa misma filosofía inspira a Hemingway School: brindar al profesional inmigrante en Estados Unidos una formación directa al grano, respetando su idioma materno mientras construye confianza, calificación certificada y liderazgo.',
    ],
    principlesTitle: '3 Principios de Hemingway Aplicados a Nuestra Enseñanza',
    principlesSubtitle:
      'Convertimos la disciplina del autor en pilares prácticos dentro de nuestro Ambiente Virtual de Aprendizaje (AVA).',
    principles: [
      {
        tag: 'PRINCIPIO 01 • TEORÍA DEL ICEBERG',
        title: 'Objetividad Directa al Grano',
        description:
          'Hemingway eliminaba lo superfluo para resaltar lo esencial. Nuestros manuales en PDF y videoclases siguen ese mismo rigor: contenido práctico aplicable en el trabajo desde el primer día.',
      },
      {
        tag: 'PRINCIPIO 02 • DISCIPLINA DIARIA',
        title: 'Constancia que Genera Resultados',
        description:
          'El autor escribía todos los días con método y enfoque. El camino del inmigrante en EE. UU. también se construye con dedicación diaria, y nuestra plataforma 24/7 acompaña su ritmo.',
      },
      {
        tag: 'PRINCIPIO 03 • VISIÓN MULTICULTURAL',
        title: 'Puentes Entre Idiomas y Culturas',
        description:
          'Como corresponsal internacional entre EE. UU., Europa y el Caribe, Hemingway valoraba el diálogo entre culturas. Por eso enseñamos en Portugués, Inglés y Español.',
      },
    ],
    timelineTitle: 'Hitos de una Trayectoria Extraordinaria',
    timelineSubtitle:
      'De joven periodista en el medio oeste estadounidense a símbolo mundial de perseverancia y claridad.',
    timeline: [
      {
        year: '1899',
        location: 'Oak Park, Illinois (EE. UU.)',
        title: 'Raíces Estadounidenses y Espíritu Observador',
        description:
          'Nace en Illinois, desarrollando desde muy joven el valor por la observación atenta, el trabajo duro y la determinación.',
      },
      {
        year: '1917–1926',
        location: 'Kansas City, París y España',
        title: 'Del Periodismo a la Consagración Internacional',
        description:
          'En The Kansas City Star aprende la regla de oro: “frases cortas, inglés vigoroso y positivo”. En París publica su célebre novela “Fiesta”.',
      },
      {
        year: '1952–1954',
        location: 'Cuba, EE. UU. y Estocolmo',
        title: '“El Viejo y el Mar”, Pulitzer y Premio Nobel',
        description:
          'Publica su obra maestra sobre la resiliencia humana frente a la adversidad, obteniendo el Premio Pulitzer (1953) y el Premio Nobel de Literatura (1954).',
      },
    ],
    ctaBoxTitle: 'Escriba el Próximo Capítulo de Su Carrera en EE. UU.',
    ctaBoxDesc:
      'Así como la superación define a las grandes historias, su calificación profesional comienza con el primer paso.',
    ctaExploreTracks: 'Conocer Rutas de Formación',
    ctaAccessAva: 'Acceder al Portal del Alumno (AVA)',
    navLinkLabel: 'Ernest Hemingway',
    aboutBtnLabel: 'Conozca la historia de Ernest Hemingway',
  },
}
