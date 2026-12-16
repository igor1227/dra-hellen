export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface TrustItem {
  id: string;
  title: string;
  description: string;
  icon: 'user' | 'smile' | 'layers' | 'award' | 'shield' | 'heart';
}

export interface ConsultationStep {
  number: string;
  title: string;
  description: string;
}

export const EXPERT_INFO = {
  name: 'Hellen Passos',
  displayTitle: 'Dra. Hellen Passos',
  profession: 'Cirurgiã-dentista',
  registration: 'CRO-SE 4465',
  education: 'Pós-graduação em Prótese e Dentística',
  city: 'Aracaju/SE',
  instagramUrl: 'https://www.instagram.com/drahellenpassos/',
  instagramHandle: '@drahellenpassos',
  whatsappBaseUrl: 'https://wa.me/5579999350985',
  whatsappUrl:
    'https://wa.me/5579999350985?text=Ol%C3%A1%2C%20Dra.%20Hellen!%20Gostaria%20de%20agendar%20minha%20primeira%20consulta%20gratuita.',
  heroImage: 'https://i.imgur.com/KZl0Xbh.png',
  aboutImage: 'https://i.imgur.com/TT94EhX.png',
  aboutSecondaryImage: 'https://i.imgur.com/TT94EhX.png',
} as const;

export const NAV_LINKS = [
  {label: 'Início', href: '#inicio'},
  {label: 'Quem sou eu', href: '#quem-sou-eu'},
  {label: 'Resultados', href: '#resultados'},
  {label: 'Diferenciais', href: '#diferenciais'},
  {label: 'Como funciona', href: '#como-funciona'},
] as const;

/**
 * Galeria de resultados reais.
 * Para adicionar novas fotos depois, basta incluir um novo objeto neste array.
 */
export const GALLERY_RESULTS: GalleryItem[] = [
  {
    id: 'resultado-1',
    src: 'https://i.imgur.com/iMhfrBR.png',
    alt: 'Resultado odontológico estético — antes e depois realizado pela Dra. Hellen Passos',
    caption: 'Harmonização do sorriso com foco em naturalidade e proporção.',
  },
  {
    id: 'resultado-2',
    src: 'https://i.imgur.com/uOCO7DW.png',
    alt: 'Transformação estética do sorriso com clareamento e acabamento em resina',
    caption: 'Planejamento individualizado preservando textura e brilho naturais.',
  },
  {
    id: 'resultado-3',
    src: 'https://i.imgur.com/UfO9l5t.png',
    alt: 'Caso clínico de estética dental realizado por Hellen Passos em Aracaju/SE',
    caption: 'Equilíbrio estético e função respeitando os traços do paciente.',
  },
];

export const ABOUT_HIGHLIGHTS: string[] = [
  'Pós-graduação em Prótese e Dentística',
  'Clareamento dental individualizado para mais conforto',
  'Facetas em resina com aspecto natural e acabamento delicado',
  'Atendimento direto comigo do diagnóstico à finalização, em Aracaju/SE',
];

export const TRUST_ITEMS: TrustItem[] = [
  {
    id: 'atendimento-direto',
    title: 'Você fala diretamente comigo',
    description:
      'Da primeira conversa à execução clínica, o seu sorriso é acompanhado pessoalmente por mim, sem intermediários.',
    icon: 'user',
  },
  {
    id: 'clareamento-individual',
    title: 'Clareamento individualizado',
    description:
      'Respeito o tom natural dos seus dentes e a sua sensibilidade, ajustando cada etapa para um resultado seguro.',
    icon: 'smile',
  },
  {
    id: 'facetas-resina',
    title: 'Facetas em resina com naturalidade',
    description:
      'Trabalho formas, bordas e translucidez para que o sorriso combine com o seu rosto, sem aspecto artificial.',
    icon: 'layers',
  },
  {
    id: 'pos-graduacao',
    title: 'Formação em Prótese e Dentística',
    description:
      'Base técnica pós-graduada para unir estética, saúde gengival e função mastigatória em cada planejamento.',
    icon: 'award',
  },
  {
    id: 'transparencia',
    title: 'Planejamento claro e honesto',
    description:
      'Explico o que realmente é necessário no seu caso, sem pressa e sem indicar procedimentos desnecessários.',
    icon: 'shield',
  },
  {
    id: 'acolhimento',
    title: 'Atenção no seu ritmo',
    description:
      'Consultas em Aracaju/SE pensadas para ouvir suas inseguranças com calma e esclarecer cada dúvida.',
    icon: 'heart',
  },
];

export const CONSULTATION_STEPS: ConsultationStep[] = [
  {
    number: '01.',
    title: 'Contato rápido pelo WhatsApp',
    description:
      'Você clica no botão da página e envia uma mensagem direta para iniciarmos a conversa e tirar suas primeiras dúvidas.',
  },
  {
    number: '02.',
    title: 'Agendamento do melhor horário',
    description:
      'Escolhemos juntos o dia e horário mais confortáveis para o seu atendimento presencial em Aracaju/SE.',
  },
  {
    number: '03.',
    title: 'Avaliação gratuita e sem compromisso',
    description:
      'Avalio a saúde e a estética do seu sorriso pessoalmente e apresento as melhores opções para você decidir com segurança.',
  },
];
