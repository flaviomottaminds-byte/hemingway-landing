export type Language = 'pt' | 'en' | 'es'

export interface CourseTrack {
  id: string
  seoTitle: string
  seoDescription: string
  categoryTag: string
  title: string
  subtitle: string
  description: string
  workload: string
  modulesCount: string
  languagesLabel: string
  certificateBadge: string
  highlights: string[]
  syllabus: {
    module: string
    topics: string
  }[]
  careerImpact: string
  ctaLabel: string
  detailsLabel: string
}

export interface MethodologyPillar {
  step: string
  title: string
  description: string
  highlightTag: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface TranslationContent {
  meta: {
    title: string
    avaUrl: string
  }
  header: {
    about: string
    tracks: string
    methodology: string
    certification: string
    faq: string
    studentPortalBtn: string
    studentPortalShort: string
    languageLabel: string
  }
  hero: {
    badge: string
    headline: string
    headlineHighlight: string
    subheadline: string
    primaryCta: string
    secondaryCta: string
    trustItems: {
      languages: string
      certificate: string
      liveSupport: string
    }
    stats: {
      studentsValue: string
      studentsLabel: string
      tracksValue: string
      tracksLabel: string
      languagesValue: string
      languagesLabel: string
      satisfactionValue: string
      satisfactionLabel: string
    }
    previewCard: {
      tag: string
      title: string
      subtitle: string
      liveBadge: string
      moduleTitle: string
      moduleMeta: string
      certReadyTitle: string
      certReadySub: string
      avaAccessLabel: string
    }
  }
  about: {
    eyebrow: string
    title: string
    description: string
    heritageBadge: string
    heritageTitle: string
    heritageText: string
    missionTitle: string
    missionText: string
    visionTitle: string
    visionText: string
    valuesTitle: string
    valuesText: string
    bannerQuote: string
    bannerAuthor: string
  }
  tracksSection: {
    eyebrow: string
    title: string
    subtitle: string
    filterAll: string
    includedLabel: string
    workloadLabel: string
    availableInLabel: string
    tuitionLabel: string
    priceMain: string
    priceInstallments: string
    priceSummary: string
    checkoutCashBtn: string
    checkoutInstallmentsBtn: string
    accessLabel: string
    guaranteeLabel: string
    whatsIncludedTitle: string
    whatsIncludedItems: string[]
    viewFullTrackBtn: string
    backToTracksBtn: string
    viewSyllabusBtn: string
    enrollModalTitle: string
    enrollModalSubtitle: string
    enrollOptionAvaTitle: string
    enrollOptionAvaDesc: string
    enrollOptionAvaBtn: string
    enrollOptionContactTitle: string
    enrollOptionContactDesc: string
    enrollOptionContactBtn: string
    enrollOptionEmailBtn: string
    syllabusModalTitle: string
    careerOutcomeLabel: string
    closeBtn: string
    tracks: CourseTrack[]
  }
  methodologySection: {
    eyebrow: string
    title: string
    subtitle: string
    pillars: MethodologyPillar[]
    bottomCalloutTitle: string
    bottomCalloutDesc: string
    bottomCalloutCta: string
  }
  certificationSection: {
    eyebrow: string
    title: string
    subtitle: string
    benefits: {
      title: string
      desc: string
    }[]
    certMock: {
      header: string
      subHeader: string
      certifiesThat: string
      sampleStudent: string
      completedText: string
      sampleCourse: string
      workloadText: string
      dateLabel: string
      dateValue: string
      verifyCodeLabel: string
      verifyCodeValue: string
      directorRole: string
      sealText: string
      sampleWatermark: string
    }
    ctaPrimary: string
    ctaSecondary: string
    mustUniversityLinkLabel: string
  }
  faqSection: {
    eyebrow: string
    title: string
    subtitle: string
    stillHaveQuestions: string
    talkToAdvisorBtn: string
    emailSupportBtn: string
    items: FaqItem[]
  }
  contactWidget: {
    callLabel: string
    callAriaLabel: string
    emailLabel: string
    emailAriaLabel: string
  }
  footer: {
    description: string
    navigationTitle: string
    tracksTitle: string
    institutionalTitle: string
    termsOfUse: string
    privacyPolicy: string
    certificateValidation: string
    phoneSupport: string
    academicSupport: string
    studentPortalCardTitle: string
    studentPortalCardDesc: string
    studentPortalCardBtn: string
    companyEntity: string
    companyAddress: string
    companyDoc: string
    nonDegreeNotice: string
    copyright: string
    madeForCommunity: string
    legalModalTermsTitle: string
    legalModalTermsBody: string
    legalModalPrivacyTitle: string
    legalModalPrivacyBody: string
  }
}

export const translations: Record<Language, TranslationContent> = {
  pt: {
    meta: {
      title: 'Hemingway School | Qualificação Profissional, Liderança e Adaptação nos EUA',
      avaUrl: 'https://ava.hemingwayschool.com',
    },
    header: {
      about: 'Sobre a Escola',
      tracks: 'Trilhas de Formação',
      methodology: 'Metodologia',
      certification: 'Certificação',
      faq: 'FAQ',
      studentPortalBtn: 'Portal do Aluno (AVA)',
      studentPortalShort: 'Acessar AVA',
      languageLabel: 'Idioma',
    },
    hero: {
      badge: 'EDUCAÇÃO PROFISSIONAL ONLINE • PT | EN | ES',
      headline: 'Qualificação Profissional, Liderança e Adaptação para a ',
      headlineHighlight: 'Comunidade Imigrante nos EUA',
      subheadline:
        'Qualificação profissional online para imigrantes nos Estados Unidos — em português, inglês e espanhol, com certificado emitido em parceria com a MUST University.',
      primaryCta: 'Conhecer os Cursos',
      secondaryCta: 'Já sou Aluno — Acessar AVA',
      trustItems: {
        languages: '100% em Português, Inglês e Espanhol',
        certificate: 'Certificado Profissional Verificável',
        liveSupport: 'Plantões Ao Vivo & Secretaria Acadêmica',
      },
      stats: {
        studentsValue: '100%',
        studentsLabel: 'Focado no Mercado dos EUA',
        tracksValue: '4 Trilhas',
        tracksLabel: 'Formação Prática & Rápida',
        languagesValue: 'PT • EN • ES',
        tracksLabelAlt: '',
        languagesLabel: 'Tradução e Material Nativo',
        satisfactionValue: '24/7',
        satisfactionLabel: 'Acesso Imediato ao AVA',
      } as any,
      previewCard: {
        tag: 'AMBIENTE VIRTUAL DE APRENDIZAGEM (AVA)',
        title: 'Plataforma Oficial Hemingway School',
        subtitle: 'Vídeo-aulas HD, Apostilas em PDF e Avaliações Práticas',
        liveBadge: 'PLANTÕES AO VIVO',
        moduleTitle: 'Padrões Americanos de Excelência & Liderança',
        moduleMeta: 'Apostila PDF + Vídeo-aula + Mentoria Multilíngue',
        certReadyTitle: 'Certificado Digital Verificável',
        certReadySub: 'Emitido em parceria com a MUST University (EUA)',
        avaAccessLabel: 'ava.hemingwayschool.com',
      },
    },
    about: {
      eyebrow: 'SOBRE A HEMINGWAY SCHOOL',
      title: 'Uma Ponte Sólida Entre o Seu Talento e o Mercado Norte-Americano',
      description:
        'A Hemingway School nasceu com um propósito claro: oferecer educação profissional de excelência, acessível no idioma do aluno, para que profissionais imigrantes alcancem melhores salários, cargos de liderança e segurança jurídica e financeira nos Estados Unidos.',
      heritageBadge: 'TRADIÇÃO EDUCACIONAL • GRUPO ESTUDE MAIS',
      heritageTitle: '25 Anos de Experiência em Educação Superior no Brasil, Agora nos EUA',
      heritageText:
        'Por trás da Hemingway School (Brazilian Education LLC, registrada na Flórida) está o Grupo Estude Mais, com 25 anos de trajetória sólida na educação superior brasileira — unindo rigor acadêmico, metodologia prática e transparência institucional para servir a comunidade imigrante nos Estados Unidos.',
      missionTitle: 'Nossa Missão nos EUA',
      missionText:
        'Capacitar a comunidade imigrante com conhecimento prático, técnico e comportamental alinhado às exigências reais das empresas norte-americanas.',
      visionTitle: 'Ensino Sem Barreiras Linguísticas',
      visionText:
        'Você não precisa esperar anos até dominar o inglês fluente para se qualificar profissionalmente. Estude hoje em Português, Inglês ou Espanhol.',
      valuesTitle: 'Aplicação Imediata no Trabalho',
      valuesText:
        'Cada módulo foi desenhado por especialistas com vivência nos EUA, unindo padrões de serviço, cultura corporativa, direitos e comunicação prática.',
      bannerQuote:
        '“Na Hemingway School, transformamos o esforço do imigrante em qualificação certificada, liderança respeitada e crescimento real na América.”',
      bannerAuthor: 'Diretoria Acadêmica — Hemingway School (USA)',
    },
    tracksSection: {
      eyebrow: 'VITRINE DE TRILHAS E CURSOS',
      title: 'Trilhas de Formação Profissional',
      subtitle:
        'Escolha a sua trilha de especialização e comece a estudar hoje mesmo com acesso imediato ao Portal do Aluno (AVA), materiais em PDF e certificado incluso.',
      filterAll: 'Todas as Trilhas',
      includedLabel: 'Certificado Incluso',
      workloadLabel: 'Carga Horária',
      availableInLabel: 'Idiomas Disponíveis',
      tuitionLabel: 'Investimento',
      priceMain: 'US$ 350',
      priceInstallments: 'à vista ou 3x de US$ 116,67 mensais no cartão',
      priceSummary: 'US$ 350 à vista ou 3x de US$ 116,67 mensais no cartão',
      checkoutCashBtn: 'Matricular-se — US$ 350 à vista',
      checkoutInstallmentsBtn: 'Matricular-se — 3x de US$ 116,67/mês',
      accessLabel: '12 meses de acesso ao AVA',
      guaranteeLabel: '7 dias de garantia incondicional',
      whatsIncludedTitle: 'O que está incluído na matrícula:',
      whatsIncludedItems: [
        '12 meses de acesso integral ao Portal do Aluno (AVA)',
        'Apostilas diagramadas em PDF + Vídeo-aulas em PT, EN e ES',
        'Plantões ao vivo para dúvidas práticas nos EUA',
        'Certificado digital verificável de curso livre emitido em parceria com a MUST University',
      ],
      viewFullTrackBtn: 'Ver Página da Trilha',
      backToTracksBtn: 'Voltar para Todas as Trilhas',
      viewSyllabusBtn: 'Ver Ementa da Trilha',
      enrollModalTitle: 'Iniciar Matrícula na Hemingway School',
      enrollModalSubtitle:
        'Escolha como deseja prosseguir com sua inscrição na trilha selecionada:',
      enrollOptionAvaTitle: 'Acesso Direto ao Portal do Aluno (AVA)',
      enrollOptionAvaDesc:
        'Crie sua conta ou acesse diretamente a plataforma oficial ava.hemingwayschool.com para iniciar seus estudos imediatamente.',
      enrollOptionAvaBtn: 'Ir para o AVA Agora',
      enrollOptionContactTitle: 'Atendimento com a Secretaria Acadêmica',
      enrollOptionContactDesc:
        'Ligue ou envie SMS para +1 (786) 347-8765, ou escreva para secretaria@hemingwayschool.com (PT / EN / ES), para tirar dúvidas sobre matrícula e as 3 cobranças mensais de US$ 116,67.',
      enrollOptionContactBtn: 'Ligar: +1 (786) 347-8765',
      enrollOptionEmailBtn: 'Enviar E-mail para Secretaria',
      syllabusModalTitle: 'Estrutura Curricular da Trilha',
      careerOutcomeLabel: 'Impacto no seu Currículo nos EUA:',
      closeBtn: 'Fechar',
      tracks: [
        {
          id: 'hospitality',
          seoTitle: 'Hospitality & Excelência em Serviços nos EUA (40h) | Hemingway School',
          seoDescription:
            'Domine o padrão americano de hotelaria, gastronomia e atendimento ao cliente em 4 módulos práticos (40h). Estude em PT, EN ou ES por US$ 350 em até 3x.',
          categoryTag: 'HOTELARIA, GASTRONOMIA & ATENDIMENTO',
          title: 'Hospitality & Excelência em Serviços nos EUA',
          subtitle: 'Hotelaria, gastronomia, atendimento ao cliente e padrões americanos.',
          description:
            'Domine o padrão ouro de hospitalidade norte-americana para atuar com destaque em hotéis, resorts, restaurantes de alto padrão, eventos e serviços premium nos Estados Unidos.',
          workload: '40 Horas',
          modulesCount: '4 Módulos Práticos',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificado Incluso',
          highlights: [
            'Padrões americanos de Guest Service & Customer Experience',
            'Protocolos de hotelaria, fine dining, banqueteria e eventos',
            'Normas de segurança alimentar (Food Safety), higiene e gorjetas (Tips)',
            'Resolução de conflitos e excelência no atendimento multicultural',
          ],
          syllabus: [
            {
              module: 'Módulo 1 — Cultura de Hospitality nos EUA',
              topics: 'Mentalidade Guest-First, expectativas do cliente americano e etiqueta profissional.',
            },
            {
              module: 'Módulo 2 — Operações em Hotelaria & Resorts',
              topics: 'Front desk, concierge, housekeeping executivo e padrões de inspeção.',
            },
            {
              module: 'Módulo 3 — Excelência em Gastronomia & Food Service',
              topics: 'Sequência de serviço americano, alergênicos, segurança sanitária e maximização de gorjetas.',
            },
            {
              module: 'Módulo 4 — Comunicação e Gestão de Crises com Clientes',
              topics: 'Scripts práticos para situações delicadas, fidelização e avaliações 5 estrelas.',
            },
          ],
          careerImpact:
            'Prepara você para vagas de maior remuneração e gorjetas superiores em hotéis, restaurantes, clubes e empresas de serviços nos EUA.',
          ctaLabel: 'Matricular-se Agora',
          detailsLabel: 'Ver Conteúdo',
        },
        {
          id: 'leadership',
          seoTitle: 'Liderança, Gestão de Equipes & Negócios (45h) | Hemingway School',
          seoDescription:
            'Formação executiva em liderança multicultural e cultura corporativa americana em 4 módulos (45h). Estude em PT, EN ou ES por US$ 350 em até 3x.',
          categoryTag: 'GESTÃO, CARREIRA & NEGÓCIOS',
          title: 'Liderança, Gestão de Equipes & Negócios',
          subtitle: 'Comunicação executiva, cultura corporativa e gestão multicultural.',
          description:
            'Saia da operação básica e assuma posições de supervisão, gerência ou estruture seu próprio negócio nos EUA compreendendo a fundo a cultura corporativa americana.',
          workload: '45 Horas',
          modulesCount: '4 Módulos Executivos',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificado Incluso',
          highlights: [
            'Cultura corporativa americana: pontualidade, metas e accountability',
            'Liderança de equipes multiculturais (americanos, latinos e brasileiros)',
            'Comunicação executiva, feedbacks estruturados e condução de reuniões',
            'Fundamentos de gestão de negócios, produtividade e tomada de decisão',
          ],
          syllabus: [
            {
              module: 'Módulo 1 — O Código Corporativo Norte-Americano',
              topics: 'Como funcionam hierarquias, meritocracia, compliance e ética empresarial nos EUA.',
            },
            {
              module: 'Módulo 2 — De Operacional a Supervisor & Manager',
              topics: 'Transição de carreira, delegação eficiente e acompanhamento de indicadores (KPIs).',
            },
            {
              module: 'Módulo 3 — Comunicação Executiva & Gestão Multicultural',
              topics: 'Como alinhar expectativas, dar feedbacks construtivos e motivar times diversos.',
            },
            {
              module: 'Módulo 4 — Fundamentos de Negócios e Empreendedorismo nos EUA',
              topics: 'Planejamento operacional, relacionamento com fornecedores e visão de crescimento.',
            },
          ],
          careerImpact:
            'Essencial para profissionais que buscam promoção para Team Leader, Supervisor, Manager ou que administram equipes próprias nos EUA.',
          ctaLabel: 'Matricular-se Agora',
          detailsLabel: 'Ver Conteúdo',
        },
        {
          id: 'integration',
          seoTitle: 'Integração, Direitos & Vida Prática nos EUA (36h) | Hemingway School',
          seoDescription:
            'Documentação, Credit Score, W-2 vs 1099 e direitos trabalhistas nos EUA em 4 módulos essenciais (36h). Estude em PT, EN ou ES por US$ 350 em até 3x.',
          categoryTag: 'CIDADANIA PRÁTICA, FINANÇAS & DIREITOS',
          title: 'Integração, Direitos & Vida Prática nos EUA',
          subtitle: 'Documentação, organização financeira, impostos básicos e adaptação.',
          description:
            'Um guia completo e seguro para construir estabilidade nos Estados Unidos: entenda seus direitos trabalhistas, sistema bancário, construção de Credit Score e obrigações fiscais.',
          workload: '36 Horas',
          modulesCount: '4 Módulos Essenciais',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificado Incluso',
          highlights: [
            'Direitos trabalhistas nos EUA (FLSA, OSHA, segurança e horas extras)',
            'Diferenças práticas entre W-2 e 1099, ITIN, SSN e organização fiscal básica',
            'Construção acelerada de Credit Score, bancos, financiamentos e contratos',
            'Saúde, seguros, educação dos filhos e adaptação cultural da família',
          ],
          syllabus: [
            {
              module: 'Módulo 1 — Primeiros Passos e Documentação Essencial',
              topics: 'Organização documental, comprovantes de endereço, DMV, SSN/ITIN e registros básicos.',
            },
            {
              module: 'Módulo 2 — Sistema Financeiro & Construção de Crédito',
              topics: 'Contas bancárias, cartões secured, como atingir 750+ de Credit Score e evitar armadilhas.',
            },
            {
              module: 'Módulo 3 — Impostos Básicos & Modalidades de Trabalho (W-2 vs 1099)',
              topics: 'Educação fiscal preventiva, deduções permitidas, recibos e planejamento anual.',
            },
            {
              module: 'Módulo 4 — Direitos Trabalhistas, Moradia e Proteção Legal',
              topics: 'Normas OSHA/FLSA, contratos de aluguel (Lease), seguros e deveres cívicos nos EUA.',
            },
          ],
          careerImpact:
            'Protege seu patrimônio, evita erros caros de adaptação e garante tranquilidade para você e sua família prosperarem nos EUA.',
          ctaLabel: 'Matricular-se Agora',
          detailsLabel: 'Ver Conteúdo',
        },
        {
          id: 'english',
          seoTitle: 'Inglês Profissional Aplicado ao Trabalho (60h) | Hemingway School',
          seoDescription:
            'Vocabulário técnico, entrevistas de emprego e conversação profissional nos EUA em 4 módulos aplicados (60h). Estude por US$ 350 em até 3x.',
          categoryTag: 'COMUNICAÇÃO PROFISSIONAL & CARREIRA',
          title: 'Inglês Profissional Aplicado ao Trabalho',
          subtitle: 'Vocabulário técnico e conversação para o dia a dia profissional.',
          description:
            'Aprenda o inglês que realmente importa para o seu trabalho nos EUA: diálogos diretos para entrevistas de emprego, atendimento a clientes, reuniões, segurança e negociação salarial.',
          workload: '60 Horas',
          modulesCount: '4 Módulos Aplicados',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificado Incluso',
          highlights: [
            'Inglês instrumental focado em situações reais de trabalho nos EUA',
            'Preparação para entrevistas (Job Interviews), Resume e apresentação pessoal',
            'Vocabulário técnico para serviços, hospitalidade, logística, obras e escritórios',
            'Pronúncia clara, compreensão auditiva (Listening) e confiança ao falar',
          ],
          syllabus: [
            {
              module: 'Módulo 1 — Inglês de Sobrevivência Profissional & Rotina',
              topics: 'Cumprimentos formais, horários, instruções de trabalho e confirmação de tarefas.',
            },
            {
              module: 'Módulo 2 — Atendimento ao Cliente & Resolução de Problemas',
              topics: 'Frases-chave para acolher clientes, explicar serviços e contornar reclamações em inglês.',
            },
            {
              module: 'Módulo 3 — Inglês para Liderança, Segurança e Equipes',
              topics: 'Comunicação com supervisores, normas de segurança, relatórios rápidos e e-mails.',
            },
            {
              module: 'Módulo 4 — Job Interviews, Resume & Crescimento Salarial',
              topics: 'Simulação das perguntas mais comuns em entrevistas americanas e negociação profissional.',
            },
          ],
          careerImpact:
            'Destrava sua comunicação no ambiente de trabalho americano, abrindo portas para cargos que exigem contato direto com clientes e gestores.',
          ctaLabel: 'Matricular-se Agora',
          detailsLabel: 'Ver Conteúdo',
        },
      ],
    },
    methodologySection: {
      eyebrow: 'COMO FUNCIONA A METODOLOGIA',
      title: 'Os 4 Pilares do Ensino Hemingway School',
      subtitle:
        'Desenvolvemos uma metodologia pensada para a rotina intensa de quem vive e trabalha nos Estados Unidos: flexível, objetiva e acolhedora.',
      pillars: [
        {
          step: 'PILAR 01',
          title: 'Estude no seu Idioma',
          description:
            'Aulas e materiais independentes em Português, Inglês ou Espanhol. Você absorve 100% do conteúdo técnico sem travar no idioma.',
          highlightTag: 'PT • EN • ES Nativo',
        },
        {
          step: 'PILAR 02',
          title: 'Material Direto ao Ponto',
          description:
            'Apostilas diagramadas em PDF, vídeo-aulas objetivas e links práticos em cada módulo para você estudar pelo celular, tablet ou computador.',
          highlightTag: 'PDF + Vídeo + Prática',
        },
        {
          step: 'PILAR 03',
          title: 'Suporte Multilíngue Próximo',
          description:
            'Atendimento direto da Secretaria Acadêmica pelo telefone +1 (786) 347-8765 (ligação e SMS), e-mail secretaria@hemingwayschool.com e plantões ao vivo.',
          highlightTag: 'Telefone EUA, E-mail & Plantões',
        },
        {
          step: 'PILAR 04',
          title: 'Certificado Verificável',
          description:
            'Emissão de certificado digital verificável de curso livre em parceria com a MUST University ao concluir a trilha para impulsionar o seu currículo nos EUA.',
          highlightTag: 'Parceria MUST University',
        },
      ],
      bottomCalloutTitle: 'Pronto para acessar o Ambiente Virtual de Aprendizagem?',
      bottomCalloutDesc:
        'Nossa plataforma funciona 24 horas por dia em qualquer dispositivo. Alterne o idioma com 1 clique e acompanhe seu progresso em tempo real.',
      bottomCalloutCta: 'Acessar Portal do Aluno (AVA)',
    },
    certificationSection: {
      eyebrow: 'CERTIFICAÇÃO EM PARCERIA COM A MUST UNIVERSITY',
      title: 'Valorize o Seu Resume nos Estados Unidos com Certificação Verificável',
      subtitle:
        'Você estuda na plataforma da Hemingway School, com suporte em português pelo WhatsApp. Ao concluir sua trilha, recebe um certificado digital verificável de curso livre, emitido em parceria com a MUST University, instituição americana sediada em Deerfield Beach, Flórida.',
      benefits: [
        {
          title: 'Emissão em Inglês, Português ou Espanhol',
          desc: 'Apresente seu certificado diretamente em Inglês para empregadores e recrutadores norte-americanos.',
        },
        {
          title: 'Código Único de Autenticidade',
          desc: 'Cada certificado possui registro de curso livre, carga horária detalhada e verificação digital de conclusão.',
        },
        {
          title: 'Pronto para LinkedIn e Impressão Premium',
          desc: 'Layout em alta resolução (PDF) ideal para anexar em processos seletivos e entrevistas nos EUA.',
        },
      ],
      certMock: {
        header: 'HEMINGWAY SCHOOL',
        subHeader: 'PARTNERSHIP WITH MUST UNIVERSITY • DEERFIELD BEACH, FL',
        certifiesThat: 'Certificamos para os devidos fins profissionais que',
        sampleStudent: 'ALEXANDRE MARTINS SILVA',
        completedText: 'concluiu com aproveitamento de excelência o curso livre de qualificação profissional em',
        sampleCourse: 'Hospitality, Leadership & American Service Standards',
        workloadText: 'Carga Horária: 40 Horas • Curso Livre de Qualificação Profissional',
        dateLabel: 'Emitido em',
        dateValue: 'Stuart / Deerfield Beach, FL • USA',
        verifyCodeLabel: 'Código de Verificação',
        verifyCodeValue: 'HS-USA-2026-8941',
        directorRole: 'Hemingway School • MUST University',
        sealText: 'VERIFIED CERTIFICATE',
        sampleWatermark: 'MODELO',
      },
      ctaPrimary: 'Escolher Minha Trilha e Certificar-me',
      ctaSecondary: 'Já sou Aluno — Emitir no AVA',
      mustUniversityLinkLabel: 'Conheça a MUST University',
    },
    faqSection: {
      eyebrow: 'DÚVIDAS FREQUENTES (FAQ)',
      title: 'Perguntas Frequentes Sobre a Hemingway School',
      subtitle:
        'Tire suas principais dúvidas sobre matrícula, funcionamento do Portal do Aluno (AVA), atendimento da secretaria e emissão de certificados.',
      stillHaveQuestions: 'Ainda tem alguma dúvida específica sobre sua matrícula?',
      talkToAdvisorBtn: 'Ligar: +1 (786) 347-8765',
      emailSupportBtn: 'Enviar E-mail',
      items: [
        {
          question: '1. Como funciona a matrícula e em quanto tempo recebo acesso ao AVA?',
          answer:
            'O processo é simples e imediato! Ao escolher sua trilha e concluir sua matrícula, suas credenciais de acesso ao Portal do Aluno (https://ava.hemingwayschool.com) são liberadas instantaneamente por 12 meses. Você já pode fazer login pelo celular ou computador e assistir à primeira aula no mesmo minuto.',
        },
        {
          question: '2. Posso realmente estudar em Português ou Espanhol mesmo morando nos EUA?',
          answer:
            'Sim! Todas as nossas trilhas possuem vídeos, apostilas em PDF e avaliações independentes nos 3 idiomas (Português, Inglês e Espanhol). Dentro do próprio AVA, você pode alternar o idioma com apenas um clique sempre que desejar, facilitando tanto o aprendizado imediato quanto a transição para o inglês técnico.',
        },
        {
          question: '3. Como funcionam as apostilas em PDF, as vídeo-aulas e os plantões ao vivo?',
          answer:
            'Cada módulo conta com vídeo-aulas diretas ao ponto, apostilas diagramadas em PDF (que você pode ler na tela ou baixar) e links de apoio prático. Além disso, realizamos plantões ao vivo periódicos para resolução de dúvidas reais do dia a dia nos EUA.',
        },
        {
          question: '4. Como funciona o atendimento da Secretaria se eu tiver dúvidas?',
          answer:
            'Você nunca estuda sozinho na Hemingway School. Nossa equipe multilíngue (PT/EN/ES) atende pelo telefone oficial dos EUA +1 (786) 347-8765 (ligação e SMS) e pelo e-mail secretaria@hemingwayschool.com para auxiliar em acesso ao AVA, dúvidas acadêmicas e orientações de matrícula.',
        },
        {
          question: '5. O Certificado da Hemingway School é válido para o meu currículo (Resume) nos EUA?',
          answer:
            'Sim! Ao concluir as aulas e a avaliação da trilha no AVA, você recebe o seu certificado digital verificável de curso livre, emitido em parceria com a MUST University (sediada em Deerfield Beach, Flórida), com código de verificação e carga horária, podendo gerá-lo em Inglês para apresentar a empregadores americanos, anexar ao seu Resume ou publicar no LinkedIn.',
        },
      ],
    },
    contactWidget: {
      callLabel: '+1 (786) 347-8765',
      callAriaLabel: 'Ligar para a secretaria da Hemingway School no +1 (786) 347-8765',
      emailLabel: 'E-mail',
      emailAriaLabel: 'Enviar e-mail para secretaria@hemingwayschool.com',
    },
    footer: {
      description:
        'Instituição de qualificação profissional, liderança e adaptação prática dedicada ao sucesso da comunidade imigrante nos Estados Unidos.',
      navigationTitle: 'Navegação Rápida',
      tracksTitle: 'Trilhas de Formação',
      institutionalTitle: 'Institucional & Legal',
      termsOfUse: 'Termos de Uso',
      privacyPolicy: 'Política de Privacidade',
      certificateValidation: 'Certificação Verificável',
      phoneSupport: '+1 (786) 347-8765 (Ligação / SMS)',
      academicSupport: 'secretaria@hemingwayschool.com',
      studentPortalCardTitle: 'Já é aluno da Hemingway School?',
      studentPortalCardDesc:
        'Acesse agora o Ambiente Virtual de Aprendizagem (AVA) para continuar suas aulas, baixar apostilas e emitir seu certificado.',
      studentPortalCardBtn: 'Acessar Portal do Aluno (AVA)',
      companyEntity: 'BRAZILIAN EDUCATION LLC',
      companyAddress: '759 SW Federal Highway, Suite 304, Stuart, FL 34994, USA',
      companyDoc: 'Florida LLC • Document # L21000524316',
      nonDegreeNotice:
        'Os cursos da Hemingway School são cursos livres de qualificação profissional. O certificado é emitido em parceria com a MUST University e não equivale a diploma de graduação nem a licença profissional.',
      copyright:
        '© 2026 Hemingway School — Brazilian Education LLC (Stuart, FL, USA). Todos os direitos reservados.',
      madeForCommunity: 'Educação Profissional Multilíngue nos EUA • PT | EN | ES',
      legalModalTermsTitle: 'Termos de Uso — Hemingway School',
      legalModalTermsBody:
        'O portal institucional hemingwayschool.com e o Ambiente Virtual de Aprendizagem (ava.hemingwayschool.com) são operados pela Brazilian Education LLC (759 SW Federal Highway, Suite 304, Stuart, FL 34994, USA • Florida Document # L21000524316) e destinam-se à qualificação profissional e educacional de seus alunos matriculados. Os materiais didáticos, apostilas em PDF e vídeo-aulas possuem direitos autorais reservados à Hemingway School / Brazilian Education LLC. A emissão do Certificado de Conclusão ocorre mediante o cumprimento da trilha pedagógica e aprovação na avaliação final correspondente na plataforma.',
      legalModalPrivacyTitle: 'Política de Privacidade — Hemingway School',
      legalModalPrivacyBody:
        'A Hemingway School (Brazilian Education LLC, Stuart, FL, USA) respeita integralmente a sua privacidade e protege os dados cadastrais dos estudantes conforme as melhores práticas de segurança digital. As informações coletadas no momento da matrícula e no uso do AVA são utilizadas exclusivamente para gestão acadêmica, emissão de certificados verificáveis e suporte educacional multilíngue.',
    },
  },

  en: {
    meta: {
      title: 'Hemingway School | Professional Qualification, Leadership & U.S. Adaptation',
      avaUrl: 'https://ava.hemingwayschool.com',
    },
    header: {
      about: 'About the School',
      tracks: 'Training Tracks',
      methodology: 'Methodology',
      certification: 'Certification',
      faq: 'FAQ',
      studentPortalBtn: 'Student Portal (LMS)',
      studentPortalShort: 'Student Portal',
      languageLabel: 'Language',
    },
    hero: {
      badge: 'ONLINE PROFESSIONAL EDUCATION • PT | EN | ES',
      headline: 'Professional Qualification, Leadership, and Adaptation for the ',
      headlineHighlight: 'Immigrant Community in the U.S.',
      subheadline:
        'Online professional qualification for immigrants in the United States — in Portuguese, English and Spanish, with a certificate issued in partnership with MUST University.',
      primaryCta: 'Explore Courses',
      secondaryCta: 'Already a Student — Access LMS',
      trustItems: {
        languages: '100% in Portuguese, English & Spanish',
        certificate: 'Verifiable Professional Certificate',
        liveSupport: 'Live Sessions & Admissions Support',
      },
      stats: {
        studentsValue: '100%',
        studentsLabel: 'Focused on the U.S. Market',
        tracksValue: '4 Tracks',
        tracksLabel: 'Fast & Practical Training',
        languagesValue: 'PT • EN • ES',
        languagesLabel: 'Native Multilingual Content',
        satisfactionValue: '24/7',
        satisfactionLabel: 'Immediate LMS Access',
      },
      previewCard: {
        tag: 'VIRTUAL LEARNING ENVIRONMENT (LMS)',
        title: 'Official Hemingway School Platform',
        subtitle: 'HD Video Lessons, PDF Workbooks & Practical Assessments',
        liveBadge: 'LIVE MENTORING',
        moduleTitle: 'American Service Excellence & Leadership Standards',
        moduleMeta: 'PDF Workbook + Video Lesson + Multilingual Support',
        certReadyTitle: 'Verifiable Digital Certificate',
        certReadySub: 'Issued in partnership with MUST University (USA)',
        avaAccessLabel: 'ava.hemingwayschool.com',
      },
    },
    about: {
      eyebrow: 'ABOUT HEMINGWAY SCHOOL',
      title: 'A Solid Bridge Between Your Talent and the American Job Market',
      description:
        'Hemingway School was founded with a clear mission: to deliver high-standard professional education in the student’s own language, empowering immigrant professionals to achieve better pay, leadership roles, and financial & legal confidence in the United States.',
      heritageBadge: 'EDUCATIONAL HERITAGE • GRUPO ESTUDE MAIS',
      heritageTitle: '25 Years of Higher Education Experience in Brazil, Now in the U.S.',
      heritageText:
        'Behind Hemingway School (Brazilian Education LLC, registered in Florida) is Grupo Estude Mais, bringing 25 years of higher education leadership in Brazil—combining academic rigor, practical methodology, and institutional transparency for the immigrant community in the United States.',
      missionTitle: 'Our Mission in the U.S.',
      missionText:
        'Empower the immigrant community with practical, technical, and leadership skills aligned with the real expectations of American companies.',
      visionTitle: 'Education Without Language Barriers',
      visionText:
        'You don’t need to wait years for fluent English before upgrading your career. Study today in Portuguese, English, or Spanish.',
      valuesTitle: 'Immediate Workplace Application',
      valuesText:
        'Every module is crafted by experts with real U.S. market experience, combining service standards, corporate culture, rights, and workplace communication.',
      bannerQuote:
        '“At Hemingway School, we turn immigrant dedication into certified qualification, respected leadership, and real career growth in America.”',
      bannerAuthor: 'Academic Board — Hemingway School (USA)',
    },
    tracksSection: {
      eyebrow: 'TRAINING TRACKS & COURSES',
      title: 'Professional Training Tracks',
      subtitle:
        'Choose your specialization track and start studying today with immediate access to the Student Portal (LMS), downloadable PDF workbooks, and certificate included.',
      filterAll: 'All Tracks',
      includedLabel: 'Certificate Included',
      workloadLabel: 'Workload',
      availableInLabel: 'Available Languages',
      tuitionLabel: 'Tuition',
      priceMain: 'US$ 350',
      priceInstallments: 'one-time or 3 monthly payments of US$ 116.67',
      priceSummary: 'US$ 350 one-time or 3 monthly payments of US$ 116.67',
      checkoutCashBtn: 'Enroll — US$ 350 one-time',
      checkoutInstallmentsBtn: 'Enroll — 3x US$ 116.67/month',
      accessLabel: '12 months LMS access',
      guaranteeLabel: '7-day unconditional guarantee',
      whatsIncludedTitle: 'Included with your enrollment:',
      whatsIncludedItems: [
        '12 months full access to the Student Portal (LMS)',
        'Formatted PDF workbooks + Video lessons in PT, EN & ES',
        'Live Q&A sessions for real-world U.S. workplace questions',
        'Verifiable digital non-degree certificate issued in partnership with MUST University',
      ],
      viewFullTrackBtn: 'View Track Page',
      backToTracksBtn: 'Back to All Tracks',
      viewSyllabusBtn: 'View Track Syllabus',
      enrollModalTitle: 'Start Your Enrollment at Hemingway School',
      enrollModalSubtitle:
        'Choose how you would like to proceed with your enrollment in the selected track:',
      enrollOptionAvaTitle: 'Direct Access to the Student Portal (LMS)',
      enrollOptionAvaDesc:
        'Create your account or log in directly to the official platform ava.hemingwayschool.com to begin your studies right away.',
      enrollOptionAvaBtn: 'Go to Student Portal Now',
      enrollOptionContactTitle: 'Admissions Office Support',
      enrollOptionContactDesc:
        'Call or text +1 (786) 347-8765, or email secretaria@hemingwayschool.com (PT / EN / ES), for questions about enrollment and 3 monthly payments of US$ 116.67.',
      enrollOptionContactBtn: 'Call: +1 (786) 347-8765',
      enrollOptionEmailBtn: 'Email Admissions Office',
      syllabusModalTitle: 'Track Curriculum & Syllabus',
      careerOutcomeLabel: 'Impact on Your U.S. Resume:',
      closeBtn: 'Close',
      tracks: [
        {
          id: 'hospitality',
          seoTitle: 'Hospitality & Service Excellence in the U.S. (40h) | Hemingway School',
          seoDescription:
            'Master American hospitality, hotel operations, and dining service standards in 4 practical modules (40h). Study in PT, EN, or ES for US$ 350 in 3x.',
          categoryTag: 'HOSPITALITY, DINING & CUSTOMER CARE',
          title: 'Hospitality & Service Excellence in the U.S.',
          subtitle: 'Hotels, restaurants, customer service, and American service standards.',
          description:
            'Master the gold standard of North American hospitality to stand out in hotels, resorts, fine dining restaurants, events, and premium customer service roles across the United States.',
          workload: '40 Hours',
          modulesCount: '4 Practical Modules',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificate Included',
          highlights: [
            'American Guest Service & Customer Experience standards',
            'Hotel operations, fine dining, catering, and event protocols',
            'Food Safety regulations, hygiene standards, and maximizing tips',
            'Conflict resolution and multicultural customer service excellence',
          ],
          syllabus: [
            {
              module: 'Module 1 — U.S. Hospitality Culture',
              topics: 'Guest-First mindset, American customer expectations, and professional etiquette.',
            },
            {
              module: 'Module 2 — Hotel & Resort Operations',
              topics: 'Front desk, concierge, executive housekeeping, and quality inspection standards.',
            },
            {
              module: 'Module 3 — Fine Dining & Food Service Excellence',
              topics: 'American sequence of service, allergens, food safety compliance, and tip strategies.',
            },
            {
              module: 'Module 4 — Service Recovery & 5-Star Guest Relations',
              topics: 'Practical scripts for handling complaints, guest retention, and 5-star reviews.',
            },
          ],
          careerImpact:
            'Prepares you for higher-paying positions and superior tips in hotels, restaurants, private clubs, and hospitality businesses in the U.S.',
          ctaLabel: 'Enroll Now',
          detailsLabel: 'View Syllabus',
        },
        {
          id: 'leadership',
          seoTitle: 'Leadership, Team Management & Business (45h) | Hemingway School',
          seoDescription:
            'Executive training in multicultural leadership and U.S. corporate culture across 4 modules (45h). Study in PT, EN, or ES for US$ 350 in 3x.',
          categoryTag: 'MANAGEMENT, CAREER & BUSINESS',
          title: 'Leadership, Team Management & Business',
          subtitle: 'Executive communication, corporate culture, and multicultural management.',
          description:
            'Step up from entry-level operations into supervisory or management positions—or structure your own U.S. business—by mastering American corporate culture.',
          workload: '45 Hours',
          modulesCount: '4 Executive Modules',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificate Included',
          highlights: [
            'American corporate culture: punctuality, KPIs, and accountability',
            'Leading multicultural teams (American, Hispanic, and Brazilian professionals)',
            'Executive communication, structured feedback, and effective meetings',
            'Business management fundamentals, productivity, and decision-making',
          ],
          syllabus: [
            {
              module: 'Module 1 — The North American Corporate Code',
              topics: 'How hierarchies, meritocracy, compliance, and business ethics work in the U.S.',
            },
            {
              module: 'Module 2 — From Frontline Worker to Supervisor & Manager',
              topics: 'Career transition, effective delegation, and tracking performance indicators (KPIs).',
            },
            {
              module: 'Module 3 — Executive Communication & Multicultural Leadership',
              topics: 'Aligning expectations, delivering constructive feedback, and motivating diverse teams.',
            },
            {
              module: 'Module 4 — U.S. Business & Entrepreneurship Fundamentals',
              topics: 'Operational planning, vendor management, and sustainable growth strategies.',
            },
          ],
          careerImpact:
            'Essential for professionals aiming for promotion to Team Leader, Supervisor, or Manager, or entrepreneurs running teams in the U.S.',
          ctaLabel: 'Enroll Now',
          detailsLabel: 'View Syllabus',
        },
        {
          id: 'integration',
          seoTitle: 'Integration, Rights & Practical Life in the U.S. (36h) | Hemingway School',
          seoDescription:
            'Documentation, Credit Score building, W-2 vs 1099, and workplace rights in the U.S. across 4 essential modules (36h). US$ 350 in 3x.',
          categoryTag: 'PRACTICAL LIFE, FINANCE & RIGHTS',
          title: 'Integration, Rights & Practical Life in the U.S.',
          subtitle: 'Documentation, financial organization, basic taxes, and adaptation.',
          description:
            'A comprehensive and reliable guide to building stability in the United States: understand your workplace rights, banking system, Credit Score building, and tax basics.',
          workload: '36 Hours',
          modulesCount: '4 Essential Modules',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificate Included',
          highlights: [
            'U.S. workplace rights (FLSA, OSHA safety standards, and overtime rules)',
            'Practical differences between W-2 and 1099, ITIN, SSN, and basic tax organization',
            'Fast-track Credit Score building, banking, financing, and contracts',
            'Healthcare, insurance, school enrollment, and family cultural adaptation',
          ],
          syllabus: [
            {
              module: 'Module 1 — First Steps & Essential Documentation',
              topics: 'Document organization, proof of address, DMV, SSN/ITIN, and core registrations.',
            },
            {
              module: 'Module 2 — U.S. Financial System & Building Credit',
              topics: 'Bank accounts, secured cards, reaching a 750+ Credit Score, and avoiding financial traps.',
            },
            {
              module: 'Module 3 — Basic Taxes & Work Classifications (W-2 vs. 1099)',
              topics: 'Preventive tax education, eligible deductions, receipts, and annual planning.',
            },
            {
              module: 'Module 4 — Workplace Rights, Housing & Legal Protection',
              topics: 'OSHA/FLSA standards, residential lease agreements, insurance, and civic duties.',
            },
          ],
          careerImpact:
            'Protects your hard-earned income, prevents costly adaptation mistakes, and provides peace of mind for you and your family in the U.S.',
          ctaLabel: 'Enroll Now',
          detailsLabel: 'View Syllabus',
        },
        {
          id: 'english',
          seoTitle: 'Professional English Applied to Work (60h) | Hemingway School',
          seoDescription:
            'Workplace vocabulary, U.S. job interviews, and professional conversation across 4 applied modules (60h). US$ 350 in 3x.',
          categoryTag: 'WORKPLACE COMMUNICATION & CAREER',
          title: 'Professional English Applied to Work',
          subtitle: 'Technical vocabulary and conversation for everyday professional life.',
          description:
            'Learn the English that truly matters on the job in the U.S.: practical dialogues for job interviews, customer service, team meetings, workplace safety, and salary negotiation.',
          workload: '60 Hours',
          modulesCount: '4 Applied Modules',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificate Included',
          highlights: [
            'Practical English focused on real U.S. workplace scenarios',
            'Job Interview preparation, American Resume building, and self-introduction',
            'Technical vocabulary for hospitality, services, logistics, construction, and offices',
            'Clear pronunciation, active listening, and confidence when speaking',
          ],
          syllabus: [
            {
              module: 'Module 1 — Workplace Survival English & Daily Routines',
              topics: 'Professional greetings, schedules, work instructions, and confirming tasks.',
            },
            {
              module: 'Module 2 — Customer Service & Problem Solving in English',
              topics: 'Key phrases to welcome clients, explain services, and handle complaints politely.',
            },
            {
              module: 'Module 3 — English for Leadership, Safety & Teams',
              topics: 'Communicating with supervisors, OSHA safety terms, quick reports, and emails.',
            },
            {
              module: 'Module 4 — Job Interviews, Resume & Salary Growth',
              topics: 'Practice with common American interview questions and professional negotiation.',
            },
          ],
          careerImpact:
            'Unlocks your workplace communication in the U.S., opening doors to positions that require direct interaction with clients and managers.',
          ctaLabel: 'Enroll Now',
          detailsLabel: 'View Syllabus',
        },
      ],
    },
    methodologySection: {
      eyebrow: 'HOW OUR METHODOLOGY WORKS',
      title: 'The 4 Pillars of Hemingway School Education',
      subtitle:
        'We designed a methodology tailored to the busy routine of those living and working in the United States: flexible, direct, and supportive.',
      pillars: [
        {
          step: 'PILLAR 01',
          title: 'Study in Your Language',
          description:
            'Independent lessons and materials in Portuguese, English, or Spanish. Absorb 100% of the professional content without language barriers.',
          highlightTag: 'Native PT • EN • ES',
        },
        {
          step: 'PILLAR 02',
          title: 'Straight-to-the-Point Material',
          description:
            'Designed PDF workbooks, focused video lessons, and practical links in every module so you can study on your phone, tablet, or computer.',
          highlightTag: 'PDF + Video + Practice',
        },
        {
          step: 'PILLAR 03',
          title: 'Close Multilingual Support',
          description:
            'Direct assistance from our Admissions Office at +1 (786) 347-8765 (call & SMS), email secretaria@hemingwayschool.com, and live Q&A sessions.',
          highlightTag: 'U.S. Phone, Email & Live Q&A',
        },
        {
          step: 'PILLAR 04',
          title: 'Verifiable Certificate',
          description:
            'Verifiable digital non-degree certificate issued in partnership with MUST University upon track completion to boost your American Resume.',
          highlightTag: 'MUST University Partnership',
        },
      ],
      bottomCalloutTitle: 'Ready to enter the Virtual Learning Environment?',
      bottomCalloutDesc:
        'Our platform is available 24/7 on any device. Switch languages with 1 click and track your progress in real time.',
      bottomCalloutCta: 'Access Student Portal (LMS)',
    },
    certificationSection: {
      eyebrow: 'CERTIFICATION IN PARTNERSHIP WITH MUST UNIVERSITY',
      title: 'Strengthen Your U.S. Resume with Verifiable Certification',
      subtitle:
        'You study on the Hemingway School platform, with support in your language via WhatsApp. When you complete your track, you receive a verifiable digital certificate for a non-degree professional course, issued in partnership with MUST University, an American institution based in Deerfield Beach, Florida.',
      benefits: [
        {
          title: 'Issued in English, Portuguese, or Spanish',
          desc: 'Present your certificate directly in English to American employers, managers, and recruiters.',
        },
        {
          title: 'Unique Authenticity Code',
          desc: 'Every non-degree certificate features detailed credit hours and digital completion verification.',
        },
        {
          title: 'Ready for LinkedIn & High-Resolution Print',
          desc: 'Executive layout in PDF format, ideal for attaching to job applications and interviews across the U.S.',
        },
      ],
      certMock: {
        header: 'HEMINGWAY SCHOOL',
        subHeader: 'PARTNERSHIP WITH MUST UNIVERSITY • DEERFIELD BEACH, FL',
        certifiesThat: 'This is to certify for professional purposes that',
        sampleStudent: 'ALEXANDRE MARTINS SILVA',
        completedText: 'has successfully completed with excellence the non-degree Professional Qualification course in',
        sampleCourse: 'Hospitality, Leadership & American Service Standards',
        workloadText: 'Workload: 40 Hours • Non-Degree Continuing Education',
        dateLabel: 'Issued in',
        dateValue: 'Stuart / Deerfield Beach, FL • USA',
        verifyCodeLabel: 'Verification Code',
        verifyCodeValue: 'HS-USA-2026-8941',
        directorRole: 'Hemingway School • MUST University',
        sealText: 'VERIFIED CERTIFICATE',
        sampleWatermark: 'SAMPLE',
      },
      ctaPrimary: 'Choose My Track & Get Certified',
      ctaSecondary: 'Already a Student — Issue in LMS',
      mustUniversityLinkLabel: 'Meet MUST University',
    },
    faqSection: {
      eyebrow: 'FREQUENTLY ASKED QUESTIONS (FAQ)',
      title: 'Common Questions About Hemingway School',
      subtitle:
        'Find clear answers about enrollment, immediate access to the Student Portal (LMS), Admissions Office support, and professional certificates.',
      stillHaveQuestions: 'Still have a specific question about your enrollment?',
      talkToAdvisorBtn: 'Call: +1 (786) 347-8765',
      emailSupportBtn: 'Send Email',
      items: [
        {
          question: '1. How does enrollment work and how soon do I get access to the LMS?',
          answer:
            'The process is simple and immediate! Once you select your track and complete your registration, your login credentials for the Student Portal (https://ava.hemingwayschool.com) are activated right away for 12 months. You can log in on your phone or computer and start your first lesson within minutes.',
        },
        {
          question: '2. Can I really study in Portuguese or Spanish while living in the U.S.?',
          answer:
            'Yes! All of our tracks feature independent video lessons, PDF workbooks, and assessments in all 3 languages (Portuguese, English, and Spanish). Inside the LMS, you can switch languages with a single click at any time—helping you master the content immediately while building your technical English.',
        },
        {
          question: '3. How do the PDF workbooks, video lessons, and live sessions work?',
          answer:
            'Every module includes concise video lessons, professionally formatted PDF workbooks (which you can read online or download), and practical resource links. We also host periodic live sessions to answer real-world questions about working and living in the U.S.',
        },
        {
          question: '4. How does Admissions Office support work if I need help?',
          answer:
            'You never study alone at Hemingway School. Our multilingual team (PT/EN/ES) is available on our official U.S. phone line +1 (786) 347-8765 (call & SMS) and by email at secretaria@hemingwayschool.com to assist with LMS access, academic questions, and enrollment guidance.',
        },
        {
          question: '5. Is the Hemingway School Certificate valid for my U.S. Resume?',
          answer:
            'Yes! As soon as you complete the lessons and final assessment in the LMS, you receive your verifiable digital non-degree certificate, issued in partnership with MUST University (based in Deerfield Beach, Florida), with a verification code and credit hours. You can issue it directly in English to showcase to U.S. employers, attach to your Resume, or share on LinkedIn.',
        },
      ],
    },
    contactWidget: {
      callLabel: '+1 (786) 347-8765',
      callAriaLabel: 'Call Hemingway School Admissions Office at +1 (786) 347-8765',
      emailLabel: 'Email',
      emailAriaLabel: 'Send email to secretaria@hemingwayschool.com',
    },
    footer: {
      description:
        'Professional qualification, leadership, and practical adaptation institute dedicated to the success of the immigrant community in the United States.',
      navigationTitle: 'Quick Navigation',
      tracksTitle: 'Training Tracks',
      institutionalTitle: 'Institutional & Legal',
      termsOfUse: 'Terms of Use',
      privacyPolicy: 'Privacy Policy',
      certificateValidation: 'Verifiable Certification',
      phoneSupport: '+1 (786) 347-8765 (Call / SMS)',
      academicSupport: 'secretaria@hemingwayschool.com',
      studentPortalCardTitle: 'Already a Hemingway School student?',
      studentPortalCardDesc:
        'Access the Virtual Learning Environment (LMS) now to continue your lessons, download PDF workbooks, and issue your certificate.',
      studentPortalCardBtn: 'Access Student Portal (LMS)',
      companyEntity: 'BRAZILIAN EDUCATION LLC',
      companyAddress: '759 SW Federal Highway, Suite 304, Stuart, FL 34994, USA',
      companyDoc: 'Florida LLC • Document # L21000524316',
      nonDegreeNotice:
        'Hemingway School courses are non-degree professional qualification courses. The certificate is issued in partnership with MUST University and is not equivalent to a college degree or a professional license.',
      copyright:
        '© 2026 Hemingway School — Brazilian Education LLC (Stuart, FL, USA). All rights reserved.',
      madeForCommunity: 'Multilingual Professional Education in the U.S. • PT | EN | ES',
      legalModalTermsTitle: 'Terms of Use — Hemingway School',
      legalModalTermsBody:
        'The official website hemingwayschool.com and the Virtual Learning Environment (ava.hemingwayschool.com) are operated by Brazilian Education LLC (759 SW Federal Highway, Suite 304, Stuart, FL 34994, USA • Florida Document # L21000524316) and are intended for the professional and educational qualification of enrolled students. All educational materials, PDF workbooks, and video lessons are copyrighted by Hemingway School / Brazilian Education LLC. Certificates of Completion are issued upon completing the curriculum and passing the final assessment on the platform.',
      legalModalPrivacyTitle: 'Privacy Policy — Hemingway School',
      legalModalPrivacyBody:
        'Hemingway School (Brazilian Education LLC, Stuart, FL, USA) fully respects your privacy and protects student registration data in accordance with digital security best practices. Information collected during enrollment and LMS usage is used exclusively for academic management, verifiable certificate issuance, and multilingual student support.',
    },
  },

  es: {
    meta: {
      title: 'Hemingway School | Calificación Profesional, Liderazgo y Adaptación en EE. UU.',
      avaUrl: 'https://ava.hemingwayschool.com',
    },
    header: {
      about: 'Sobre la Escuela',
      tracks: 'Rutas de Formación',
      methodology: 'Metodología',
      certification: 'Certificación',
      faq: 'FAQ',
      studentPortalBtn: 'Portal del Alumno (AVA)',
      studentPortalShort: 'Acceder al AVA',
      languageLabel: 'Idioma',
    },
    hero: {
      badge: 'EDUCACIÓN PROFESIONAL EN LÍNEA • PT | EN | ES',
      headline: 'Calificación Profesional, Liderazgo y Adaptación para la ',
      headlineHighlight: 'Comunidad Inmigrante en EE. UU.',
      subheadline:
        'Calificación profesional en línea para inmigrantes en Estados Unidos — en portugués, inglés y español, con certificado emitido en alianza con MUST University.',
      primaryCta: 'Conocer los Cursos',
      secondaryCta: 'Ya soy Alumno — Acceder al AVA',
      trustItems: {
        languages: '100% en Portugués, Inglés y Español',
        certificate: 'Certificado Profesional Verificable',
        liveSupport: 'Sesiones en Vivo y Secretaría Académica',
      },
      stats: {
        studentsValue: '100%',
        studentsLabel: 'Enfocado en el Mercado de EE. UU.',
        tracksValue: '4 Rutas',
        tracksLabel: 'Formación Práctica y Rápida',
        languagesValue: 'PT • EN • ES',
        languagesLabel: 'Material Nativo Multilingüe',
        satisfactionValue: '24/7',
        satisfactionLabel: 'Acceso Inmediato al AVA',
      },
      previewCard: {
        tag: 'AMBIENTE VIRTUAL DE APRENDIZAJE (AVA)',
        title: 'Plataforma Oficial Hemingway School',
        subtitle: 'Videoclases HD, Manuales en PDF y Evaluaciones Prácticas',
        liveBadge: 'SESIONES EN VIVO',
        moduleTitle: 'Estándares Americanos de Excelencia y Liderazgo',
        moduleMeta: 'Manual PDF + Videoclase + Mentoría Multilingüe',
        certReadyTitle: 'Certificado Digital Verificable',
        certReadySub: 'Emitido en alianza con MUST University (EE. UU.)',
        avaAccessLabel: 'ava.hemingwayschool.com',
      },
    },
    about: {
      eyebrow: 'SOBRE HEMINGWAY SCHOOL',
      title: 'Un Puente Sólido Entre Su Talento y el Mercado Norteamericano',
      description:
        'Hemingway School nació con un propósito claro: ofrecer educación profesional de excelencia, accesible en el propio idioma del estudiante, para que los profesionales inmigrantes alcancen mejores ingresos, cargos de liderazgo y seguridad jurídica y financiera en los Estados Unidos.',
      heritageBadge: 'TRADICIÓN EDUCATIVA • GRUPO ESTUDE MAIS',
      heritageTitle: '25 Años de Experiencia en Educación Superior en Brasil, Ahora en EE. UU.',
      heritageText:
        'Detrás de Hemingway School (Brazilian Education LLC, registrada en Florida) está el Grupo Estude Mais, con 25 años de sólida trayectoria en la educación superior brasileña, uniendo rigor académico, metodología práctica y transparencia institucional para servir a la comunidad inmigrante en Estados Unidos.',
      missionTitle: 'Nuestra Misión en EE. UU.',
      missionText:
        'Capacitar a la comunidad inmigrante con conocimientos prácticos, técnicos y de liderazgo alineados con las exigencias reales de las empresas estadounidenses.',
      visionTitle: 'Enseñanza Sin Barreras Idiomáticas',
      visionText:
        'No necesita esperar años hasta dominar el inglés fluido para calificarse profesionalmente. Estudie hoy en Portugués, Inglés o Español.',
      valuesTitle: 'Aplicación Inmediata en el Trabajo',
      valuesText:
        'Cada módulo fue diseñado por especialistas con experiencia real en EE. UU., uniendo estándares de servicio, cultura corporativa, derechos y comunicación práctica.',
      bannerQuote:
        '“En Hemingway School, transformamos el esfuerzo del inmigrante en calificación certificada, liderazgo respetado y crecimiento real en los Estados Unidos.”',
      bannerAuthor: 'Dirección Académica — Hemingway School (USA)',
    },
    tracksSection: {
      eyebrow: 'VITRINA DE RUTAS Y CURSOS',
      title: 'Rutas de Formación Profesional',
      subtitle:
        'Elija su ruta de especialización y comience a estudiar hoy mismo con acceso inmediato al Portal del Alumno (AVA), manuales en PDF y certificado incluido.',
      filterAll: 'Todas las Rutas',
      includedLabel: 'Certificado Incluido',
      workloadLabel: 'Carga Horaria',
      availableInLabel: 'Idiomas Disponibles',
      tuitionLabel: 'Inversión',
      priceMain: 'US$ 350',
      priceInstallments: 'al contado o 3 pagos mensuales de US$ 116,67',
      priceSummary: 'US$ 350 al contado o 3 pagos mensuales de US$ 116,67',
      checkoutCashBtn: 'Matricularse — US$ 350 al contado',
      checkoutInstallmentsBtn: 'Matricularse — 3x de US$ 116,67/mes',
      accessLabel: '12 meses de acceso al AVA',
      guaranteeLabel: '7 días de garantía incondicional',
      whatsIncludedTitle: 'Qué incluye su matrícula:',
      whatsIncludedItems: [
        '12 meses de acceso total al Portal del Alumno (AVA)',
        'Manuales diagramados en PDF + Videoclases en PT, EN y ES',
        'Sesiones en vivo para dudas prácticas en EE. UU.',
        'Certificado digital verificable de curso libre emitido en alianza con MUST University',
      ],
      viewFullTrackBtn: 'Ver Página de la Ruta',
      backToTracksBtn: 'Volver a Todas las Rutas',
      viewSyllabusBtn: 'Ver Plan de Estudios',
      enrollModalTitle: 'Iniciar Matrícula en Hemingway School',
      enrollModalSubtitle:
        'Elija cómo desea continuar con su inscripción en la ruta seleccionada:',
      enrollOptionAvaTitle: 'Acceso Directo al Portal del Alumno (AVA)',
      enrollOptionAvaDesc:
        'Cree su cuenta o ingrese directamente a la plataforma oficial ava.hemingwayschool.com para comenzar sus estudios de inmediato.',
      enrollOptionAvaBtn: 'Ir al AVA Ahora',
      enrollOptionContactTitle: 'Atención de la Secretaría Académica',
      enrollOptionContactDesc:
        'Llame o envíe SMS al +1 (786) 347-8765, o escriba a secretaria@hemingwayschool.com (PT / EN / ES), para resolver dudas sobre matrícula y los 3 pagos mensuales de US$ 116,67.',
      enrollOptionContactBtn: 'Llamar: +1 (786) 347-8765',
      enrollOptionEmailBtn: 'Enviar Correo a Secretaría',
      syllabusModalTitle: 'Estructura Curricular de la Ruta',
      careerOutcomeLabel: 'Impacto en su Currículum (Resume) en EE. UU.:',
      closeBtn: 'Cerrar',
      tracks: [
        {
          id: 'hospitality',
          seoTitle: 'Hospitality y Excelencia en Servicios en EE. UU. (40h) | Hemingway School',
          seoDescription:
            'Domine los estándares americanos de hotelería, gastronomía y atención al cliente en 4 módulos prácticos (40h). Estudie en PT, EN o ES por US$ 350 en 3x.',
          categoryTag: 'HOTELERÍA, GASTRONOMÍA Y ATENCIÓN AL CLIENTE',
          title: 'Hospitality y Excelencia en Servicios en EE. UU.',
          subtitle: 'Hotelería, gastronomía, atención al cliente y estándares americanos.',
          description:
            'Domine el estándar de oro de la hospitalidad norteamericana para destacarse en hoteles, resorts, restaurantes de alto nivel, eventos y servicios premium en los Estados Unidos.',
          workload: '40 Horas',
          modulesCount: '4 Módulos Prácticos',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificado Incluido',
          highlights: [
            'Estándares americanos de Guest Service y Customer Experience',
            'Protocolos de hotelería, fine dining, banquetes y eventos',
            'Normas de seguridad alimentaria (Food Safety), higiene y propinas (Tips)',
            'Resolución de conflictos y excelencia en la atención multicultural',
          ],
          syllabus: [
            {
              module: 'Módulo 1 — Cultura de Hospitality en EE. UU.',
              topics: 'Mentalidad Guest-First, expectativas del cliente estadounidense y etiqueta profesional.',
            },
            {
              module: 'Módulo 2 — Operaciones en Hotelería y Resorts',
              topics: 'Recepción (Front Desk), concierge, housekeeping ejecutivo y estándares de inspección.',
            },
            {
              module: 'Módulo 3 — Excelencia en Gastronomía y Food Service',
              topics: 'Secuencia de servicio americano, alérgenos, seguridad sanitaria y maximización de propinas.',
            },
            {
              module: 'Módulo 4 — Comunicación y Gestión de Crisis con Clientes',
              topics: 'Guiones prácticos para situaciones delicadas, fidelización y reseñas de 5 estrellas.',
            },
          ],
          careerImpact:
            'Lo prepara para puestos mejor remunerados y propinas superiores en hoteles, restaurantes, clubes y empresas de servicios en EE. UU.',
          ctaLabel: 'Matricularse Ahora',
          detailsLabel: 'Ver Contenido',
        },
        {
          id: 'leadership',
          seoTitle: 'Liderazgo, Gestión de Equipos y Negocios (45h) | Hemingway School',
          seoDescription:
            'Formación ejecutiva en liderazgo multicultural y cultura corporativa americana en 4 módulos (45h). Estudie en PT, EN o ES por US$ 350 en 3x.',
          categoryTag: 'GESTIÓN, CARRERA Y NEGOCIOS',
          title: 'Liderazgo, Gestión de Equipos y Negocios',
          subtitle: 'Comunicación ejecutiva, cultura corporativa y gestión multicultural.',
          description:
            'Salga de la operación básica y asuma posiciones de supervisión, gerencia o estructure su propio negocio en EE. UU. comprendiendo a fondo la cultura corporativa estadounidense.',
          workload: '45 Horas',
          modulesCount: '4 Módulos Ejecutivos',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificado Incluido',
          highlights: [
            'Cultura corporativa americana: puntualidad, metas y accountability',
            'Liderazgo de equipos multiculturales (estadounidenses, latinos y brasileños)',
            'Comunicación ejecutiva, feedback estructurado y conducción de reuniones',
            'Fundamentos de gestión de negocios, productividad y toma de decisiones',
          ],
          syllabus: [
            {
              module: 'Módulo 1 — El Código Corporativo Norteamericano',
              topics: 'Cómo funcionan las jerarquías, la meritocracia, el compliance y la ética empresarial en EE. UU.',
            },
            {
              module: 'Módulo 2 — De Operativo a Supervisor y Manager',
              topics: 'Transición de carrera, delegación eficiente y seguimiento de indicadores (KPIs).',
            },
            {
              module: 'Módulo 3 — Comunicación Ejecutiva y Gestión Multicultural',
              topics: 'Cómo alinear expectativas, dar feedback constructivo y motivar equipos diversos.',
            },
            {
              module: 'Módulo 4 — Fundamentos de Negocios y Emprendimiento en EE. UU.',
              topics: 'Planificación operativa, relación con proveedores y visión de crecimiento.',
            },
          ],
          careerImpact:
            'Esencial para profesionales que buscan ascender a Team Leader, Supervisor o Manager, o que administran sus propios equipos en EE. UU.',
          ctaLabel: 'Matricularse Ahora',
          detailsLabel: 'Ver Contenido',
        },
        {
          id: 'integration',
          seoTitle: 'Integración, Derechos y Vida Práctica en EE. UU. (36h) | Hemingway School',
          seoDescription:
            'Documentación, Credit Score, W-2 vs 1099 y derechos laborales en EE. UU. en 4 módulos esenciales (36h). Estudie en PT, EN o ES por US$ 350 en 3x.',
          categoryTag: 'VIDA PRÁCTICA, FINANZAS Y DERECHOS',
          title: 'Integración, Derechos y Vida Práctica en EE. UU.',
          subtitle: 'Documentación, organización financiera, impuestos básicos y adaptación.',
          description:
            'Una guía completa y segura para construir estabilidad en los Estados Unidos: comprenda sus derechos laborales, sistema bancario, construcción de Credit Score y obligaciones fiscales.',
          workload: '36 Horas',
          modulesCount: '4 Módulos Esenciales',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificado Incluido',
          highlights: [
            'Derechos laborales en EE. UU. (FLSA, OSHA, seguridad y horas extras)',
            'Diferencias prácticas entre W-2 y 1099, ITIN, SSN y organización fiscal básica',
            'Construcción acelerada de Credit Score, bancos, financiamientos y contratos',
            'Salud, seguros, educación de los hijos y adaptación cultural familiar',
          ],
          syllabus: [
            {
              module: 'Módulo 1 — Primeros Pasos y Documentación Esencial',
              topics: 'Organización documental, comprobantes de domicilio, DMV, SSN/ITIN y registros básicos.',
            },
            {
              module: 'Módulo 2 — Sistema Financiero y Construcción de Crédito',
              topics: 'Cuentas bancarias, tarjetas aseguradas, cómo alcanzar 750+ de Credit Score y evitar trampas.',
            },
            {
              module: 'Módulo 3 — Impuestos Básicos y Modalidades de Trabajo (W-2 vs 1099)',
              topics: 'Educación fiscal preventiva, deducciones permitidas, recibos y planificación anual.',
            },
            {
              module: 'Módulo 4 — Derechos Laborales, Vivienda y Protección Legal',
              topics: 'Normas OSHA/FLSA, contratos de alquiler (Lease), seguros y deberes cívicos en EE. UU.',
            },
          ],
          careerImpact:
            'Protege su patrimonio, evita errores costosos de adaptación y brinda tranquilidad para que usted y su familia prosperen en EE. UU.',
          ctaLabel: 'Matricularse Ahora',
          detailsLabel: 'Ver Contenido',
        },
        {
          id: 'english',
          seoTitle: 'Inglés Profesional Aplicado al Trabajo (60h) | Hemingway School',
          seoDescription:
            'Vocabulario técnico, entrevistas laborales y conversación profesional en EE. UU. en 4 módulos aplicados (60h). US$ 350 en 3x.',
          categoryTag: 'COMUNICACIÓN PROFESIONAL Y CARRERA',
          title: 'Inglés Profesional Aplicado al Trabajo',
          subtitle: 'Vocabulario técnico y conversación para el día a día profesional.',
          description:
            'Aprenda el inglés que realmente importa para su trabajo en EE. UU.: diálogos directos para entrevistas laborales, atención al cliente, reuniones, seguridad y negociación salarial.',
          workload: '60 Horas',
          modulesCount: '4 Módulos Aplicados',
          languagesLabel: 'PT / EN / ES',
          certificateBadge: 'Certificado Incluido',
          highlights: [
            'Inglés instrumental enfocado en situaciones reales de trabajo en EE. UU.',
            'Preparación para entrevistas (Job Interviews), Resume y presentación personal',
            'Vocabulario técnico para servicios, hotelería, logística, construcción y oficinas',
            'Pronunciación clara, comprensión auditiva (Listening) y confianza al hablar',
          ],
          syllabus: [
            {
              module: 'Módulo 1 — Inglés de Supervivencia Profesional y Rutina',
              topics: 'Saludos formales, horarios, instrucciones de trabajo y confirmación de tareas.',
            },
            {
              module: 'Módulo 2 — Atención al Cliente y Resolución de Problemas',
              topics: 'Frases clave para recibir clientes, explicar servicios y gestionar reclamos en inglés.',
            },
            {
              module: 'Módulo 3 — Inglés para Liderazgo, Seguridad y Equipos',
              topics: 'Comunicación con supervisores, normas de seguridad, reportes rápidos y correos.',
            },
            {
              module: 'Módulo 4 — Job Interviews, Resume y Crecimiento Salarial',
              topics: 'Simulación de las preguntas más comunes en entrevistas americanas y negociación profesional.',
            },
          ],
          careerImpact:
            'Destraba su comunicación en el entorno laboral estadounidense, abriendo puertas a cargos que requieren trato directo con clientes y gerentes.',
          ctaLabel: 'Matricularse Ahora',
          detailsLabel: 'Ver Contenido',
        },
      ],
    },
    methodologySection: {
      eyebrow: 'CÓMO FUNCIONA LA METODOLOGÍA',
      title: 'Los 4 Pilares de la Enseñanza Hemingway School',
      subtitle:
        'Desarrollamos una metodología pensada para la rutina intensa de quienes viven y trabajan en los Estados Unidos: flexible, directa y cercana.',
      pillars: [
        {
          step: 'PILAR 01',
          title: 'Estudie en su Idioma',
          description:
            'Clases y materiales independientes en Portugués, Inglés o Español. Usted absorbe el 100% del contenido técnico sin frenarse por el idioma.',
          highlightTag: 'PT • EN • ES Nativo',
        },
        {
          step: 'PILAR 02',
          title: 'Material Directo al Grano',
          description:
            'Manuales diagramados en PDF, videoclases objetivas y enlaces prácticos en cada módulo para estudiar desde su celular, tablet o computadora.',
          highlightTag: 'PDF + Video + Práctica',
        },
        {
          step: 'PILAR 03',
          title: 'Soporte Multilingüe Cercano',
          description:
            'Atención directa de la Secretaría Académica en el teléfono +1 (786) 347-8765 (llamada y SMS), correo secretaria@hemingwayschool.com y sesiones en vivo.',
          highlightTag: 'Teléfono EE. UU., Correo y Tutorías',
        },
        {
          step: 'PILAR 04',
          title: 'Certificado Verificable',
          description:
            'Emisión de certificado digital verificable de curso libre en alianza con MUST University al concluir la ruta para impulsar su currículum (Resume) en EE. UU.',
          highlightTag: 'Alianza MUST University',
        },
      ],
      bottomCalloutTitle: '¿Listo para acceder al Ambiente Virtual de Aprendizaje?',
      bottomCalloutDesc:
        'Nuestra plataforma funciona las 24 horas en cualquier dispositivo. Cambie de idioma con 1 clic y siga su progreso en tiempo real.',
      bottomCalloutCta: 'Acceder al Portal del Alumno (AVA)',
    },
    certificationSection: {
      eyebrow: 'CERTIFICACIÓN EN ALIANZA CON MUST UNIVERSITY',
      title: 'Valorice Su Resume en Estados Unidos con Certificación Verificable',
      subtitle:
        'Estudias en la plataforma de Hemingway School, con soporte en tu idioma por WhatsApp. Al completar tu ruta, recibes un certificado digital verificable de curso libre, emitido en alianza con MUST University, institución estadounidense con sede en Deerfield Beach, Florida.',
      benefits: [
        {
          title: 'Emisión en Inglés, Portugués o Español',
          desc: 'Presente su certificado directamente en Inglés ante empleadores y reclutadores norteamericanos.',
        },
        {
          title: 'Código Único de Autenticidad',
          desc: 'Cada certificado de curso libre cuenta con carga horaria detallada y verificación digital de finalización.',
        },
        {
          title: 'Listo para LinkedIn e Impresión Premium',
          desc: 'Diseño en alta resolución (PDF) ideal para adjuntar en procesos de selección y entrevistas en EE. UU.',
        },
      ],
      certMock: {
        header: 'HEMINGWAY SCHOOL',
        subHeader: 'PARTNERSHIP WITH MUST UNIVERSITY • DEERFIELD BEACH, FL',
        certifiesThat: 'Certificamos para los fines profesionales correspondientes que',
        sampleStudent: 'ALEXANDRE MARTINS SILVA',
        completedText: 'concluyó con excelencia el curso libre de calificación profesional en',
        sampleCourse: 'Hospitality, Leadership & American Service Standards',
        workloadText: 'Carga Horaria: 40 Horas • Curso Libre de Calificación Profesional',
        dateLabel: 'Emitido en',
        dateValue: 'Stuart / Deerfield Beach, FL • USA',
        verifyCodeLabel: 'Código de Verificación',
        verifyCodeValue: 'HS-USA-2026-8941',
        directorRole: 'Hemingway School • MUST University',
        sealText: 'VERIFIED CERTIFICATE',
        sampleWatermark: 'MODELO',
      },
      ctaPrimary: 'Elegir Mi Ruta y Certificarme',
      ctaSecondary: 'Ya soy Alumno — Emitir en el AVA',
      mustUniversityLinkLabel: 'Conoce MUST University',
    },
    faqSection: {
      eyebrow: 'PREGUNTAS FRECUENTES (FAQ)',
      title: 'Preguntas Frecuentes Sobre Hemingway School',
      subtitle:
        'Resuelva sus principales dudas sobre matrícula, acceso inmediato al Portal del Alumno (AVA), atención de la secretaría y certificados.',
      stillHaveQuestions: '¿Todavía tiene alguna pregunta específica sobre su matrícula?',
      talkToAdvisorBtn: 'Llamar: +1 (786) 347-8765',
      emailSupportBtn: 'Enviar Correo',
      items: [
        {
          question: '1. ¿Cómo funciona la matrícula y en cuánto tiempo recibo acceso al AVA?',
          answer:
            '¡El proceso es simple e inmediato! Al elegir su ruta y completar su inscripción, sus credenciales de acceso al Portal del Alumno (https://ava.hemingwayschool.com) se liberan al instante por 12 meses. Puede iniciar sesión desde su celular o computadora y ver la primera clase en el mismo minuto.',
        },
        {
          question: '2. ¿Realmente puedo estudiar en Portugués o Español viviendo en EE. UU.?',
          answer:
            '¡Sí! Todas nuestras rutas cuentan con videos, manuales en PDF y evaluaciones independientes en los 3 idiomas (Portugués, Inglés y Español). Dentro del propio AVA, puede cambiar de idioma con un solo clic cuando lo desee, facilitando tanto el aprendizaje inmediato como la transición al inglés técnico.',
        },
        {
          question: '3. ¿Cómo funcionan los manuales en PDF, las videoclases y las sesiones en vivo?',
          answer:
            'Cada módulo incluye videoclases directas al grano, manuales diagramados en PDF (que puede leer en pantalla o descargar) y enlaces de apoyo práctico. Además, realizamos sesiones en vivo periódicas para resolver dudas reales del día a día en EE. UU.',
        },
        {
          question: '4. ¿Cómo funciona la atención de la Secretaría si tengo dudas?',
          answer:
            'En Hemingway School usted nunca estudia solo. Nuestro equipo multilingüe (PT/EN/ES) atiende en nuestra línea oficial en EE. UU. +1 (786) 347-8765 (llamada y SMS) y por correo en secretaria@hemingwayschool.com para ayudarle con acceso al AVA, dudas académicas y matrícula.',
        },
        {
          question: '5. ¿El Certificado de Hemingway School es válido para mi currículum (Resume) en EE. UU.?',
          answer:
            '¡Sí! Al concluir las clases y la evaluación de la ruta en el AVA, usted recibe su certificado digital verificable de curso libre, emitido en alianza con MUST University (con sede en Deerfield Beach, Florida), con código de verificación y carga horaria, pudiendo generarlo en Inglés para presentarlo a empleadores estadounidenses, adjuntarlo a su Resume o publicarlo en LinkedIn.',
        },
      ],
    },
    contactWidget: {
      callLabel: '+1 (786) 347-8765',
      callAriaLabel: 'Llamar a la secretaría de Hemingway School al +1 (786) 347-8765',
      emailLabel: 'Correo',
      emailAriaLabel: 'Enviar correo a secretaria@hemingwayschool.com',
    },
    footer: {
      description:
        'Institución de calificación profesional, liderazgo y adaptación práctica dedicada al éxito de la comunidad inmigrante en los Estados Unidos.',
      navigationTitle: 'Navegación Rápida',
      tracksTitle: 'Rutas de Formación',
      institutionalTitle: 'Institucional y Legal',
      termsOfUse: 'Términos de Uso',
      privacyPolicy: 'Política de Privacidad',
      certificateValidation: 'Certificación Verificable',
      phoneSupport: '+1 (786) 347-8765 (Llamada / SMS)',
      academicSupport: 'secretaria@hemingwayschool.com',
      studentPortalCardTitle: '¿Ya es alumno de Hemingway School?',
      studentPortalCardDesc:
        'Acceda ahora al Ambiente Virtual de Aprendizaje (AVA) para continuar sus clases, descargar manuales en PDF y emitir su certificado.',
      studentPortalCardBtn: 'Acceder al Portal del Alumno (AVA)',
      companyEntity: 'BRAZILIAN EDUCATION LLC',
      companyAddress: '759 SW Federal Highway, Suite 304, Stuart, FL 34994, USA',
      companyDoc: 'Florida LLC • Document # L21000524316',
      nonDegreeNotice:
        'Los cursos de Hemingway School son cursos libres de calificación profesional. El certificado se emite en alianza con MUST University y no equivale a un título universitario ni a una licencia profesional.',
      copyright:
        '© 2026 Hemingway School — Brazilian Education LLC (Stuart, FL, USA). Todos los derechos reservados.',
      madeForCommunity: 'Educación Profesional Multilingüe en EE. UU. • PT | EN | ES',
      legalModalTermsTitle: 'Términos de Uso — Hemingway School',
      legalModalTermsBody:
        'El portal institucional hemingwayschool.com y el Ambiente Virtual de Aprendizaje (ava.hemingwayschool.com) son operados por Brazilian Education LLC (759 SW Federal Highway, Suite 304, Stuart, FL 34994, USA • Florida Document # L21000524316) y están destinados a la calificación profesional y educativa de sus alumnos matriculados. Los materiales didácticos, manuales en PDF y videoclases tienen derechos de autor reservados a Hemingway School / Brazilian Education LLC. La emisión del Certificado de Finalización ocurre mediante el cumplimiento de la ruta pedagógica y la aprobación de la evaluación final en la plataforma.',
      legalModalPrivacyTitle: 'Política de Privacidad — Hemingway School',
      legalModalPrivacyBody:
        'Hemingway School (Brazilian Education LLC, Stuart, FL, USA) respeta íntegramente su privacidad y protege los datos de registro de los estudiantes conforme a las mejores prácticas de seguridad digital. La información recopilada en el momento de la matrícula y en el uso del AVA se utiliza exclusivamente para la gestión académica, emisión de certificados verificables y soporte educativo multilingüe.',
    },
  },
}
