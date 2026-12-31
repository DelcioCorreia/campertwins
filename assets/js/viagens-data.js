/* Dados estruturados das "Viagens que nos marcaram"
 * Suporta tanto destinos únicos (coords) como percursos/road trips por várias cidades ou países (route + stops).
 */
window.CT_VIAGENS_HOME = {
  title: 'Óbidos',
  subtitle: 'A nossa casa e ponto de partida',
  coords: [39.3606, -9.1567]
};

window.CT_VIAGENS = [
  {
    id: '2012-sevilha-merida',
    title: 'Sevilha e Mérida (2012)',
    country: 'Portugal · Espanha · 2012 · De carro',
    coords: [37.3891, -5.9845],
    route: [
      [39.3606, -9.1567],
      [37.3891, -5.9845],
      [38.9161, -6.3437],
      [39.3606, -9.1567]
    ],
    stops: ['Óbidos', 'Sevilha', 'Mérida', 'Óbidos'],
    summary: 'O verdadeiro início das nossas viagens: em 2012, ainda sem autocaravana e de carro, saímos de Óbidos rumo a Sevilha e Mérida.',
    story: [
      'Foi aqui que tudo começou. Em 2012, ainda muito longe de sonhar com a nossa autocaravana, pegámos no carro em Óbidos e fizemo-nos à estrada os dois, com destino direto a Sevilha. Era o início de uma paixão pelas viagens de estrada que nunca mais nos largou.',
      'Chegámos a Sevilha em tempo fresco, de casacos quentes e gorro na cabeça, mas com a vontade enorme de descobrir cada canto da cidade. Ficámos rendidos à grandiosidade da Praça de Espanha, subimos para ver a cidade do alto da Catedral e perdemos a conta às gargalhadas enquanto pedalávamos pelo Parque de María Luisa num carrinho de pedais.',
      'Pelas ruelas estreitas do centro, entre lojas típicas, chapéus vermelhos e guitarras espanholas, fomos guardando aquela leveza única de quem viaja sem pressas e aproveita cada momento a dois.',
      'No regresso a casa ainda fizemos uma paragem obrigatória em Mérida, para passear pela história romana da cidade antes de voltar a Óbidos. Regressámos de carro cheio de boas memórias e com a certeza de que esta tinha sido apenas a primeira de muitas aventuras pela estrada fora.'
    ],
    placesTitle: 'Zonas e locais a visitar em Sevilha e Mérida',
    places: [
      'Sevilha · Praça de Espanha e Parque de María Luisa',
      'Sevilha · Catedral de Sevilha e torre da Giralda',
      'Sevilha · Bairro de Santa Cruz e ruelas do centro histórico',
      'Sevilha · Real Alcázar e margem do rio Guadalquivir',
      'Mérida · Teatro Romano e Anfiteatro Romano',
      'Mérida · Ponte Romana, Templo de Diana e centro histórico'
    ],
    images: [
      {
        src: '../assets/img/viagens/2012-sevilha-merida/01-praca-espanha.webp',
        thumb: '../assets/img/viagens/2012-sevilha-merida/01-praca-espanha-480.webp',
        alt: 'Praça de Espanha em Sevilha em 2012',
        caption: 'Praça de Espanha em Sevilha, um dos momentos altos da nossa primeira viagem de estrada.'
      },
      {
        src: '../assets/img/viagens/2012-sevilha-merida/02-parque-maria-luisa.webp',
        thumb: '../assets/img/viagens/2012-sevilha-merida/02-parque-maria-luisa-480.webp',
        alt: 'A Miriam e o Délcio num carrinho de pedais no Parque de María Luisa em Sevilha',
        caption: 'Gargalhadas no Parque de María Luisa a pedalar pelo parque em 2012.'
      },
      {
        src: '../assets/img/viagens/2012-sevilha-merida/03-praca-espanha-fonte.webp',
        thumb: '../assets/img/viagens/2012-sevilha-merida/03-praca-espanha-fonte-480.webp',
        alt: 'Fonte e carruagem na Praça de Espanha em Sevilha',
        caption: 'A fonte central e as carruagens na Praça de Espanha.'
      },
      {
        src: '../assets/img/viagens/2012-sevilha-merida/04-vista-giralda.webp',
        thumb: '../assets/img/viagens/2012-sevilha-merida/04-vista-giralda-480.webp',
        alt: 'Vista panorâmica sobre Sevilha do alto da Catedral',
        caption: 'Sevilha vista lá do alto, com os telhados e a praça de touros ao fundo.'
      },
      {
        src: '../assets/img/viagens/2012-sevilha-merida/05-chapeu-sevilha.webp',
        thumb: '../assets/img/viagens/2012-sevilha-merida/05-chapeu-sevilha-480.webp',
        alt: 'O Délcio com um chapéu vermelho numa loja de Sevilha',
        caption: 'A entrar no espírito andaluz pelas lojas do centro de Sevilha.'
      },
      {
        src: '../assets/img/viagens/2012-sevilha-merida/06-guitarra-santa-cruz.webp',
        thumb: '../assets/img/viagens/2012-sevilha-merida/06-guitarra-santa-cruz-480.webp',
        alt: 'O Délcio a brincar com uma pequena guitarra numa ruela de Sevilha',
        caption: 'Momento musical improvisado numa ruela típica de Sevilha.'
      }
    ]
  }
];
