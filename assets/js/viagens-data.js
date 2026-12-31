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
    id: 'sevilha-merida',
    title: 'Sevilha e Mérida',
    country: 'Portugal · Espanha',
    coords: [37.3891, -5.9845],
    route: [
      [39.3606, -9.1567],
      [37.3891, -5.9845],
      [38.9161, -6.3437],
      [39.3606, -9.1567]
    ],
    stops: ['Óbidos', 'Sevilha', 'Mérida', 'Óbidos'],
    summary: 'Saímos de casa com destino a Sevilha para uns dias de passeio sem pressas, com paragem em Mérida no regresso a Óbidos.',
    story: [
      'Saímos de casa com destino a Sevilha sem grandes planos, só com vontade de passear e aproveitar uns dias fora. Apanhámos tempo fresco, de casacos quentes e gorro na cabeça, mas isso não nos tirou a vontade de andar a pé por todo o lado e descobrir a cidade ao nosso ritmo.',
      'A Praça de Espanha foi logo daqueles sítios onde ficámos parados a olhar, a passear pelos arcos, pelas escadarias e pelas pontes de azulejos sobre o canal. Logo ali ao lado, no Parque de María Luisa, fartámo-nos de rir a pedalar num carrinho de pedais pelos jardins e a ver as pombas brancas à nossa volta.',
      'Passámos também pela Catedral e pela Giralda, entre laranjeiras e carruagens de cavalos, e andámos sem pressas pelas ruelas do centro histórico. Entre lojas típicas, ainda houve tempo para experimentar um chapéu vermelho e pegar numa guitarrinha espanhola só para a brincadeira.',
      'No regresso para casa fizemos ainda uma paragem em Mérida. Caminhámos junto à Ponte Romana sobre o rio Guadiana e entrámos no Anfiteatro Romano, a explorar a arena e as galerias de pedra antes de seguir viagem de volta a Óbidos, cansados de tanto andar mas felizes por mais um grande passeio.'
    ],
    placesTitle: 'Zonas e locais a visitar em Sevilha e Mérida',
    places: [
      'Sevilha · Praça de Espanha e pontes sobre o canal',
      'Sevilha · Parque de María Luisa e Praça de América',
      'Sevilha · Catedral de Sevilha e torre da Giralda',
      'Sevilha · Bairro de Santa Cruz e ruelas do centro histórico',
      'Mérida · Anfiteatro Romano e Teatro Romano',
      'Mérida · Ponte Romana sobre o rio Guadiana e centro histórico'
    ],
    images: [
      {
        src: '../assets/img/viagens/sevilha-merida/01-sevilha-ponte-praca-espanha.webp',
        thumb: '../assets/img/viagens/sevilha-merida/01-sevilha-ponte-praca-espanha-480.webp',
        alt: 'Ponte de azulejos sobre o canal na Praça de Espanha em Sevilha',
        caption: 'Sevilha · Uma das pontes de azulejos da Praça de Espanha sobre o canal.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/02-sevilha-miriam-praca-espanha.webp',
        alt: 'A Miriam sentada nas escadas da Praça de Espanha em Sevilha',
        caption: 'Sevilha · A Miriam nas escadarias da Praça de Espanha.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/03-sevilha-panoramica-praca-espanha.webp',
        alt: 'Vista panorâmica da Praça de Espanha com canal, fonte e torre',
        caption: 'Sevilha · Vista do piso superior sobre o canal e a fonte da Praça de Espanha.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/04-sevilha-arcos-praca-espanha.webp',
        alt: 'Arcos e galerias da Praça de Espanha em Sevilha',
        caption: 'Sevilha · Os arcos e as torres da Praça de Espanha.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/05-sevilha-parque-maria-luisa-pedais.webp',
        alt: 'A Miriam e o Délcio num carrinho de pedais no Parque de María Luisa',
        caption: 'Sevilha · A rir no Parque de María Luisa enquanto pedalávamos pelo parque.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/06-sevilha-pombas-parque-maria-luisa.webp',
        alt: 'A Miriam rodeada de pombas brancas no Parque de María Luisa',
        caption: 'Sevilha · Entre pombas brancas nos jardins do Parque de María Luisa.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/07-sevilha-catedral-giralda.webp',
        alt: 'Catedral de Sevilha, Giralda, laranjeiras e carruagens',
        caption: 'Sevilha · Junto à Catedral e à Giralda, entre laranjeiras e carruagens.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/08-sevilha-carruagens-catedral.webp',
        alt: 'Carruagens de cavalos na praça junto à Catedral de Sevilha',
        caption: 'Sevilha · As carruagens de cavalos no centro histórico.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/09-sevilha-chapeu-vermelho.webp',
        alt: 'O Délcio com um chapéu vermelho numa loja de Sevilha',
        caption: 'Sevilha · Na brincadeira com um chapéu vermelho numa loja do centro.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/10-sevilha-guitarra-ruela.webp',
        alt: 'O Délcio a brincar com uma pequena guitarra numa ruela de Sevilha',
        caption: 'Sevilha · Momento de guitarra improvisada numa ruela do centro.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/11-merida-ponte-romana.webp',
        alt: 'Ponte Romana de Mérida refletida no rio Guadiana',
        caption: 'Mérida · A Ponte Romana sobre o rio Guadiana.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/12-merida-anfiteatro-romano.webp',
        alt: 'Bancadas e arena do Anfiteatro Romano de Mérida',
        caption: 'Mérida · As bancadas de pedra do Anfiteatro Romano.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/13-merida-anfiteatro-arena.webp',
        alt: 'Fossa central na arena do Anfiteatro Romano de Mérida',
        caption: 'Mérida · Os pilares antigos no centro da arena do Anfiteatro Romano.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/14-merida-anfiteatro-entrada.webp',
        alt: 'Entrada em pedra do Anfiteatro Romano de Mérida com ciprestes ao fundo',
        caption: 'Mérida · Entrada de pedra no recinto do Anfiteatro Romano.'
      },
      {
        src: '../assets/img/viagens/sevilha-merida/15-merida-anfiteatro-galeria.webp',
        alt: 'Galeria abobadada interior do Anfiteatro Romano de Mérida',
        caption: 'Mérida · Pelas galerias interiores de pedra do Anfiteatro.'
      }
    ]
  }
];
