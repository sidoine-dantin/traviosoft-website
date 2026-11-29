import type { SiteContent } from '../types';
import { PRICES } from '../prices';

export const home: SiteContent['home'] = {
  metaTitle: 'Traviosoft · Software de gestão para agências de viagens à medida e DMC',
  metaDescription:
    `Pedidos, orçamentos com as suas margens, reservas, itinerários, pagamentos e faturas num só lugar, para agências de viagens à medida e DMC.`,
  title: 'Software de gestão para agências de viagens à medida e DMC',
  sub: 'Pedidos, orçamentos, reservas, pagamentos e faturas, num só lugar.',
  proposal: {
    "agency": "A sua agência",
    "kind": "Proposta de viagem",
    "trip": "Andaluzia, 8 dias",
    "meta": [
      "2 viajantes",
      "8 dias",
      "de 3 a 10 de maio de 2027"
    ],
    "days": [
      {
        "t": "Dia 1 · Sevilha",
        "s": "Receção no aeroporto e transfer para o hotel no centro histórico, por 3 noites."
      },
      {
        "t": "Dia 2 · Córdova",
        "s": "Visita guiada à Mesquita-Catedral e regresso a Sevilha ao fim do dia."
      },
      {
        "t": "Dia 4 · A caminho de Ronda",
        "s": "Levantamento do carro de aluguer, 2 noites junto ao desfiladeiro."
      }
    ],
    "total": "Total a pagar",
    "vatIncl": "IVA incluído",
    "stops": [
      {
        "day": "Dia 1 · Segunda, 3 de maio",
        "k": "Transfer",
        "t": "Transfer aeroporto de Sevilha",
        "s": "Ponto de encontro: saída das chegadas"
      },
      {
        "k": "Alojamento",
        "t": "Hotel no centro histórico de Sevilha",
        "s": "Check-out 6 de maio",
        "link": "Abrir no Maps"
      },
      {
        "day": "Dia 2 · Terça, 4 de maio",
        "k": "Atividade",
        "t": "Mesquita-Catedral de Córdova",
        "s": "A sua guia: Valentina"
      }
    ]
  },
  tripTitle: "O percurso de uma viagem no Traviosoft",
  moments: [
    {"rec": "Andaluzia · 2 viajantes", "title": "O pedido", "body": "Chega à lista de pedidos, com o tempo que já esperou e o passo seguinte.", "go": "Ver os pedidos", "job": "sell#requests"},
    {"rec": "Margem {margin} EUR", "title": "O orçamento", "body": "Cada linha parte do custo do fornecedor. Vê a sua margem na viagem antes de enviar o orçamento.", "go": "Ver os orçamentos", "job": "sell#quotes"},
    {"rec": "Hotel em Sevilha: confirmado", "title": "As reservas", "body": "Quando o cliente aceita, cada fornecedor recebe o seu pedido de reserva, e a resposta fica guardada com a viagem.", "go": "Ver as reservas", "job": "book#order"},
    {"rec": "Adiantamento {deposit} EUR: pago", "title": "Os pagamentos", "body": "As prestações vêm do orçamento aceite. O cliente paga a partir da ligação no e-mail.", "go": "Ver os pagamentos", "job": "get-paid#schedule"},
    {"rec": "Fatura final: {total} EUR", "title": "A fatura", "body": "Parte do orçamento aceite, com os mesmos valores.", "go": "Ver as faturas", "job": "get-paid#invoices"}
  ],
  sitTitle: "Conforme a sua forma de trabalhar",
  situations: [
    {
      "t": "Vendo a agências, não ao viajante",
      "s": "Comissões, tarifas net e a agência que traz o cliente em cada orçamento.",
      "job": "sell#partners"
    },
    {
      "t": "Trabalho com grupos",
      "s": "Lista de viajantes, rooming list e um formulário que cada viajante preenche.",
      "job": "book#groups"
    },
    {
      "t": "Os meus fornecedores faturam em dólares ou dirhams",
      "s": "Custos na moeda deles, preços na sua. Cada orçamento mantém a sua taxa de câmbio.",
      "job": "setup#currencies"
    },
    {
      "t": "Trabalho com guias e motoristas",
      "s": "O guia recebe os detalhes do dia por e-mail, e o que lhe deve fica com a viagem.",
      "job": "book#suppliers"
    },
    {
      "t": "Os meus clientes pagam em prestações",
      "s": "Prestações definidas no orçamento, lembretes e pagamento online.",
      "job": "get-paid#schedule"
    },
    {
      "t": "Faturo no regime da margem",
      "s": "O IVA é calculado sobre a sua margem, com a menção do regime na fatura.",
      "job": "setup#country"
    },
    {
      "t": "As minhas tarifas mudam com a época",
      "s": "Preços por época, idade ou dia, e o orçamento usa o preço das datas da viagem.",
      "job": "sell#catalogue"
    },
    {
      "t": "Temos várias marcas ou empresas",
      "s": "Cada uma tem o seu logótipo, os seus documentos e os seus números de fatura.",
      "job": "setup#brands"
    }
  ],
  baTitle: 'Antes e depois',
  beforeTitle: 'Hoje',
  beforeScraps: [
    { i: 'sheet', t: 'Tarifas_2026_FINAL_v3.xlsx' },
    { i: 'doc', t: 'Orçamento Silva.docx' },
    { i: 'chat', t: 'WhatsApp: «o hotel já confirmou?»' },
    { i: 'bank', t: 'Adiantamento? ver no banco' },
    { i: 'book', t: 'Números de fatura num caderno' },
    { i: 'mail', t: '42 emails por ler' },
    { i: 'sheet', t: 'Rooming_list_Müller (2).xlsx' },
    { i: 'phone', t: 'Ligar de volta ao guia' },
    { i: 'note', t: 'Quem enviou o orçamento?' },
    { i: 'pdf', t: 'Voucher_final_FINAL.pdf' },
    { i: 'calc', t: 'Margem: voltar a calcular' },
    { i: 'mail', t: 'RE: RE: RE: disponibilidade' }
  ],
  afterTitle: 'Com o Traviosoft',
  afterBody:
    'O pedido, o orçamento, as reservas, os pagamentos e as faturas estão na mesma viagem, e toda a equipa vê o mesmo.',
  setupLine: 'Configuramos tudo consigo e formamos a sua equipa por videochamada.',
  priceTitle: 'Preços',
  priceBody: 'Configuração e acompanhamento',
  priceImport: 'e importação das suas folhas de cálculo',
  priceFree: 'gratuitos*',
  priceFreeNote: '* Com faturação anual. Oferta por tempo limitado.',
  extraUserLine: `Utilizador adicional: ${PRICES.extraUser.classic.yearly} EUR (Classic) ou ${PRICES.extraUser.premium.yearly} EUR (Premium) por mês*`,
  coin1: 'EUR/mês* · Classic',
  coin2: 'EUR/mês* · Premium',
  coinUsers: `${PRICES.usersIncluded} utilizadores`,
  priceNote: '* Por mês, faturação anual, sem IVA. Todos os detalhes na página Preços.',
  priceLink: 'Comparar os planos',
  facts: [
    { k: 'Preço', v: `Desde ${PRICES.classic.yearly} EUR por mês, ${PRICES.usersIncluded} utilizadores incluídos` },
    { k: 'Para', v: 'Agências à medida e DMC' },
    { k: 'Dados', v: 'Um espaço privado por agência, alojado na UE' },
    { k: 'Línguas', v: 'Documentos em espanhol, catalão, inglês, francês e italiano' }
  ],
  fan: {
      "title": "Propostas de viagem com as cores de cada marca",
      "lead": "Cada viagem pertence a uma das suas marcas, e a sua proposta tem o logótipo e as cores dessa marca.",
      "aria": "Cinco propostas de viagem de uma agência, cada uma com as cores da sua marca",
      "cards": [
          {
              "brand": "Expedições",
              "trip": "Patagónia, 14 dias",
              "who": "Família Ellis",
              "dates": "De 6 a 19 de dezembro de 2027",
              "total": 14200
          },
          {
              "brand": "Famílias",
              "trip": "Marraquexe e o Atlas, 6 dias",
              "who": "Família Olabarri",
              "dates": "De 12 a 17 de abril de 2027",
              "total": 4380
          },
          {
              "brand": "",
              "trip": "Andaluzia, 8 dias",
              "who": "Iris e Noah",
              "dates": "De 3 a 10 de maio de 2027",
              "total": 2660
          },
          {
              "brand": "Luas de mel",
              "trip": "Costa Amalfitana, 7 dias",
              "who": "Clara e James",
              "dates": "De 5 a 11 de junho de 2027",
              "total": 5940
          },
          {
              "brand": "Grupos",
              "trip": "Quioto e Tóquio, 12 dias",
              "who": "Grupo Müller, 14 viajantes",
              "dates": "De 2 a 13 de outubro de 2027",
              "total": 38600
          }
      ]
  }
};
