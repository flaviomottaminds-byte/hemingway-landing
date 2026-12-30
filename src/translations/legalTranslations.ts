import type { Language } from './translations'

export interface LegalSectionItem {
  title: string
  body: string
}

export interface LegalPageTranslations {
  backToHome: string
  supportEmail: string
  terms: {
    linkLabel: string
    metaTitle: string
    metaDescription: string
    eyebrow: string
    title: string
    subtitle: string
    clauses: LegalSectionItem[]
    summaryTitle: string
    summaryBody: string
    switchToPrivacyLabel: string
  }
  privacy: {
    linkLabel: string
    metaTitle: string
    metaDescription: string
    eyebrow: string
    title: string
    subtitle: string
    paragraphs: string[]
    contactLabel: string
    switchToTermsLabel: string
  }
}

export const legalTranslations: Record<Language, LegalPageTranslations> = {
  pt: {
    backToHome: 'Voltar para a Página Inicial',
    supportEmail: 'suporte@hemingwayschool.com',
    terms: {
      linkLabel: 'Termos',
      metaTitle: 'Termos de Contratação | Hemingway School',
      metaDescription:
        'Termos de Contratação da Hemingway School: acesso de 12 meses ao AVA, garantia de 7 dias corridos, certificação em parceria com a MUST University e suporte oficial.',
      eyebrow: 'DOCUMENTO LEGAL • HEMINGWAY SCHOOL',
      title: 'Termos de Contratação',
      subtitle:
        'Leia atentamente as condições aplicáveis à matrícula nos cursos livres da Hemingway School (Brazilian Education LLC).',
      clauses: [
        {
          title: '1. O que você está contratando',
          body: 'A Hemingway School oferece trilhas de qualificação profissional online, em português, inglês e espanhol, com acesso à plataforma de aprendizagem (AVA) 24 horas por dia, sessões ao vivo e suporte pelo WhatsApp. São cursos livres de qualificação profissional.',
        },
        {
          title: '2. Certificação',
          body: 'Ao concluir a trilha e cumprir os requisitos de avaliação, você recebe um certificado digital verificável de curso livre, emitido em parceria com a MUST University, instituição americana sediada em Deerfield Beach, Flórida. O certificado não equivale a diploma de graduação ou pós-graduação, nem a licença profissional, e não garante emprego, visto ou autorização de trabalho.',
        },
        {
          title: '3. Preço e pagamento',
          body: 'O investimento é de US$ 350 à vista ou 3 parcelas mensais de US$ 116,67 no cartão, conforme a opção escolhida na matrícula. O acesso é liberado após a confirmação do pagamento.',
        },
        {
          title: '4. Prazo de acesso',
          body: 'Você tem 12 meses de acesso à plataforma a partir da matrícula, para concluir a trilha no seu ritmo.',
        },
        {
          title: '5. Garantia de 7 dias',
          body: 'Se nos primeiros 7 dias corridos após a matrícula você decidir não continuar, devolvemos 100% do valor pago, sem perguntas. Basta pedir pelo WhatsApp oficial ou pelo e-mail suporte@hemingwayschool.com. Após esse prazo, não há reembolso, e as parcelas restantes continuam devidas.',
        },
        {
          title: '6. Suas responsabilidades',
          body: 'O acesso é pessoal e intransferível. Você se compromete a fornecer dados verdadeiros na matrícula e a não compartilhar login e senha. O compartilhamento pode suspender o acesso sem reembolso.',
        },
        {
          title: '7. Conteúdo',
          body: 'Todo o conteúdo das trilhas é protegido por direitos autorais e destina-se ao seu uso pessoal de aprendizagem. É proibido copiar, gravar, revender ou redistribuir o material.',
        },
        {
          title: '8. Suporte',
          body: 'O suporte é prestado pelo WhatsApp oficial da Hemingway School e pelo e-mail suporte@hemingwayschool.com, em português, inglês e espanhol, em horário comercial.',
        },
        {
          title: '9. Alterações',
          body: 'Podemos atualizar estes termos; a versão vigente é a publicada nesta página. Alterações não afetam matrículas já realizadas quanto a preço, prazo de acesso e garantia.',
        },
      ],
      summaryTitle: 'Contrato do aluno (resumo)',
      summaryBody:
        'Ao concluir a matrícula e o pagamento, você aceita estes Termos de Contratação e a Política de Privacidade. O contrato é formado pela sua matrícula, estes termos e a confirmação de pagamento enviada a você.',
      switchToPrivacyLabel: 'Ler Política de Privacidade',
    },
    privacy: {
      linkLabel: 'Privacidade',
      metaTitle: 'Privacidade | Hemingway School',
      metaDescription:
        'Política de Privacidade da Hemingway School: coleta mínima de dados para matrícula, acesso ao AVA, certificado e suporte via suporte@hemingwayschool.com.',
      eyebrow: 'PROTEÇÃO DE DADOS • HEMINGWAY SCHOOL',
      title: 'Política de Privacidade',
      subtitle:
        'Transparência sobre como tratamos seus dados pessoais na Hemingway School (Brazilian Education LLC).',
      paragraphs: [
        'Coletamos apenas os dados necessários para a matrícula, o acesso à plataforma, a emissão do certificado e o suporte: nome, e-mail, telefone/WhatsApp e dados de pagamento processados pelo provedor de pagamentos (não armazenamos dados de cartão).',
        'Usamos seus dados para operar o curso e nos comunicarmos com você sobre sua matrícula. Não vendemos seus dados.',
        'Você pode pedir acesso, correção ou exclusão dos seus dados pelo e-mail suporte@hemingwayschool.com, ressalvadas as obrigações legais de guarda.',
        'Usamos cookies e o pixel da Meta para medir visitas e melhorar nossos anúncios; você pode gerenciar isso nas configurações do seu navegador e das plataformas.',
      ],
      contactLabel: 'Canal oficial de privacidade e suporte:',
      switchToTermsLabel: 'Ler Termos de Contratação',
    },
  },

  en: {
    backToHome: 'Back to Home Page',
    supportEmail: 'suporte@hemingwayschool.com',
    terms: {
      linkLabel: 'Terms',
      metaTitle: 'Terms of Enrollment | Hemingway School',
      metaDescription:
        'Hemingway School Terms of Enrollment: 12-month platform access, 7-day 100% refund guarantee, MUST University partnership certificate, and official support.',
      eyebrow: 'LEGAL DOCUMENT • HEMINGWAY SCHOOL',
      title: 'Terms of Enrollment',
      subtitle:
        'Please read carefully the terms applicable to enrolling in Hemingway School non-degree courses (Brazilian Education LLC).',
      clauses: [
        {
          title: '1. What you are enrolling in',
          body: 'Hemingway School offers online professional qualification tracks in Portuguese, English and Spanish, with 24/7 access to the learning platform, live sessions and WhatsApp support. These are non-degree professional qualification courses.',
        },
        {
          title: '2. Certification',
          body: 'When you complete the track and meet the assessment requirements, you receive a verifiable digital certificate for a non-degree course, issued in partnership with MUST University, an American institution based in Deerfield Beach, Florida. The certificate is not equivalent to a college or graduate degree or a professional license, and does not guarantee employment, a visa or work authorization.',
        },
        {
          title: '3. Price and payment',
          body: 'Tuition is US$ 350 upfront or 3 monthly installments of US$ 116.67 by card, as chosen at enrollment. Access is released after payment confirmation.',
        },
        {
          title: '4. Access period',
          body: 'You have 12 months of platform access from enrollment, to complete the track at your own pace.',
        },
        {
          title: '5. 7-day guarantee',
          body: 'If within the first 7 calendar days after enrollment you decide not to continue, we refund 100% of what you paid, no questions asked. Just request it via our official WhatsApp or suporte@hemingwayschool.com. After that period, there is no refund and remaining installments remain due.',
        },
        {
          title: '6. Your responsibilities',
          body: 'Access is personal and non-transferable. You agree to provide truthful information at enrollment and not to share your login and password. Sharing may suspend access without refund.',
        },
        {
          title: '7. Content',
          body: 'All track content is copyrighted and intended for your personal learning use. Copying, recording, reselling or redistributing the material is prohibited.',
        },
        {
          title: '8. Support',
          body: "Support is provided via Hemingway School's official WhatsApp and suporte@hemingwayschool.com, in Portuguese, English and Spanish, during business hours.",
        },
        {
          title: '9. Changes',
          body: 'We may update these terms; the current version is the one published on this page. Changes do not affect existing enrollments regarding price, access period and guarantee.',
        },
      ],
      summaryTitle: 'Student agreement (summary)',
      summaryBody:
        'By completing enrollment and payment, you accept these Terms of Enrollment and the Privacy Policy. The agreement consists of your enrollment, these terms and the payment confirmation sent to you.',
      switchToPrivacyLabel: 'Read Privacy Policy',
    },
    privacy: {
      linkLabel: 'Privacy',
      metaTitle: 'Privacy Policy | Hemingway School',
      metaDescription:
        'Hemingway School Privacy Policy: minimal data collection for enrollment, LMS access, certificate issuance, and support via suporte@hemingwayschool.com.',
      eyebrow: 'DATA PROTECTION • HEMINGWAY SCHOOL',
      title: 'Privacy Policy',
      subtitle:
        'Transparency on how we handle your personal data at Hemingway School (Brazilian Education LLC).',
      paragraphs: [
        'We collect only the data needed for enrollment, platform access, certificate issuance and support: name, email, phone/WhatsApp, and payment data processed by the payment provider (we do not store card data).',
        'We use your data to operate the course and communicate with you about your enrollment. We do not sell your data.',
        'You may request access to, correction or deletion of your data via suporte@hemingwayschool.com, subject to legal retention obligations.',
        'We use cookies and the Meta pixel to measure visits and improve our ads; you can manage this in your browser and platform settings.',
      ],
      contactLabel: 'Official privacy and support contact:',
      switchToTermsLabel: 'Read Terms of Enrollment',
    },
  },

  es: {
    backToHome: 'Volver a la Página Principal',
    supportEmail: 'suporte@hemingwayschool.com',
    terms: {
      linkLabel: 'Términos',
      metaTitle: 'Términos de Matrícula | Hemingway School',
      metaDescription:
        'Términos de Matrícula de Hemingway School: acceso de 12 meses, garantía de 7 días corridos, certificación en alianza con MUST University y soporte oficial.',
      eyebrow: 'DOCUMENTO LEGAL • HEMINGWAY SCHOOL',
      title: 'Términos de Matrícula',
      subtitle:
        'Lea atentamente las condiciones aplicables a la matrícula en los cursos libres de Hemingway School (Brazilian Education LLC).',
      clauses: [
        {
          title: '1. Qué estás contratando',
          body: 'Hemingway School ofrece rutas de calificación profesional en línea, en portugués, inglés y español, con acceso a la plataforma de aprendizaje las 24 horas, sesiones en vivo y soporte por WhatsApp. Son cursos libres de calificación profesional.',
        },
        {
          title: '2. Certificación',
          body: 'Al completar la ruta y cumplir los requisitos de evaluación, recibes un certificado digital verificable de curso libre, emitido en alianza con MUST University, institución estadounidense con sede en Deerfield Beach, Florida. El certificado no equivale a un título universitario ni de posgrado, ni a una licencia profesional, y no garantiza empleo, visa ni autorización de trabajo.',
        },
        {
          title: '3. Precio y pago',
          body: 'La inversión es de US$ 350 al contado o 3 cuotas mensuales de US$ 116,67 con tarjeta, según la opción elegida en la matrícula. El acceso se libera tras la confirmación del pago.',
        },
        {
          title: '4. Plazo de acceso',
          body: 'Tienes 12 meses de acceso a la plataforma desde la matrícula, para completar la ruta a tu ritmo.',
        },
        {
          title: '5. Garantía de 7 días',
          body: 'Si en los primeros 7 días corridos tras la matrícula decides no continuar, devolvemos el 100% de lo pagado, sin preguntas. Solo pídelo por el WhatsApp oficial o el correo suporte@hemingwayschool.com. Después de ese plazo no hay reembolso y las cuotas restantes siguen siendo debidas.',
        },
        {
          title: '6. Tus responsabilidades',
          body: 'El acceso es personal e intransferible. Te comprometes a proporcionar datos verdaderos en la matrícula y a no compartir tu usuario y contraseña. Compartirlos puede suspender el acceso sin reembolso.',
        },
        {
          title: '7. Contenido',
          body: 'Todo el contenido de las rutas está protegido por derechos de autor y es para tu uso personal de aprendizaje. Está prohibido copiar, grabar, revender o redistribuir el material.',
        },
        {
          title: '8. Soporte',
          body: 'El soporte se brinda por el WhatsApp oficial de Hemingway School y el correo suporte@hemingwayschool.com, en portugués, inglés y español, en horario comercial.',
        },
        {
          title: '9. Cambios',
          body: 'Podemos actualizar estos términos; la versión vigente es la publicada en esta página. Los cambios no afectan matrículas ya realizadas en cuanto a precio, plazo de acceso y garantía.',
        },
      ],
      summaryTitle: 'Contrato del alumno (resumen)',
      summaryBody:
        'Al completar la matrícula y el pago, aceptas estos Términos de Matrícula y la Política de Privacidad. El contrato está formado por tu matrícula, estos términos y la confirmación de pago que te enviamos.',
      switchToPrivacyLabel: 'Leer Política de Privacidad',
    },
    privacy: {
      linkLabel: 'Privacidad',
      metaTitle: 'Privacidad | Hemingway School',
      metaDescription:
        'Política de Privacidad de Hemingway School: recopilación mínima de datos para matrícula, acceso a la plataforma, certificado y soporte vía suporte@hemingwayschool.com.',
      eyebrow: 'PROTECCIÓN DE DATOS • HEMINGWAY SCHOOL',
      title: 'Política de Privacidad',
      subtitle:
        'Transparencia sobre cómo tratamos sus datos personales en Hemingway School (Brazilian Education LLC).',
      paragraphs: [
        'Recopilamos solo los datos necesarios para la matrícula, el acceso a la plataforma, la emisión del certificado y el soporte: nombre, correo, teléfono/WhatsApp y datos de pago procesados por el proveedor de pagos (no almacenamos datos de tarjeta).',
        'Usamos tus datos para operar el curso y comunicarnos contigo sobre tu matrícula. No vendemos tus datos.',
        'Puedes pedir acceso, corrección o eliminación de tus datos por el correo suporte@hemingwayschool.com, salvo obligaciones legales de conservación.',
        'Usamos cookies y el píxel de Meta para medir visitas y mejorar nuestros anuncios; puedes gestionarlo en la configuración de tu navegador y de las plataformas.',
      ],
      contactLabel: 'Canal oficial de privacidad y soporte:',
      switchToTermsLabel: 'Leer Términos de Matrícula',
    },
  },
}
