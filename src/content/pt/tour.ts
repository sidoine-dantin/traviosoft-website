import type { TourText } from '../types';

export const tour: TourText = {
  metaTitle: 'Vídeo de apresentação do Traviosoft',
  metaDescription: 'Um vídeo de 3 minutos: uma viagem por medida no Traviosoft, do primeiro pedido à fatura final.',
  title: 'Veja a apresentação em 3 minutos',
  lead: 'Uma viagem por medida no Traviosoft, do primeiro pedido do cliente à fatura final.',
  showsTitle: 'No vídeo',
  shows: [
    'O pedido chega e passa a orçamento',
    'Serviços do catálogo, com a margem em cada linha',
    'A proposta que o seu cliente abre no telemóvel',
    'O sinal, as reservas e o itinerário dia a dia',
    'As faturas e o painel'
  ],
  formTitle: 'Diga-nos quem é e o vídeo começa logo',
  firstName: 'Nome',
  lastName: 'Apelido',
  email: 'Email profissional',
  workEmailError: 'Use o endereço de email da sua agência, por favor.',
  jobTitle: 'Cargo',
  company: 'Nome da empresa',
  companyType: 'Tipo de empresa',
  choose: 'Escolher',
  types: [
    { v: 'tailor-made', label: 'Viagens por medida para particulares (FIT)' },
    { v: 'dmc', label: 'DMC ou agência recetiva' },
    { v: 'mice', label: 'MICE e eventos' },
    { v: 'groups', label: 'Grupos' },
    { v: 'tour-operator', label: 'Operador turístico' },
    { v: 'other', label: 'Outro' }
  ],
  phone: 'Telefone',
  optional: 'opcional',
  phoneHint: 'Com o indicativo do país, por exemplo +351',
  monthly: 'Enviem-me um email por mês com as novidades do Traviosoft',
  privacyLine: 'Usamos estes dados para lhe responder e, se marcar a caixa, para o email mensal. Consulte a nossa {privacy}.',
  privacyLink: 'política de privacidade',
  submit: 'Ver a apresentação',
  sending: 'A enviar',
  requiredError: 'Preencha este campo, por favor.',
  sendError: 'Não foi possível enviar o formulário. Tente de novo ou escreva para contact@traviosoft.com.',
  doneTitle: 'Aqui está a sua apresentação',
  doneBody: 'Quer vê-la com as suas próprias viagens? Uma demo de 30 minutos responde às suas perguntas.',
  demoCta: 'Marcar uma demo',
  videoLabel: 'Vídeo de apresentação do Traviosoft'
};
