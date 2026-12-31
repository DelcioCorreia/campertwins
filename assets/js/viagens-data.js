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
      'A Praça de Espanha foi logo daqueles sítios onde ficámos parados a olhar, a passear pelos arcos, pelas escadarias e pelas pontes de azulejos sobre o canal. Logo ali ao lado, no Parque de María Luisa, fartámo-nos de rir a pedalar num carrinho de pedais pelos jardins.',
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
        src: '../assets/img/viagens/sevilha-merida/06-sevilha-carruagem-cavalo-branco.webp',
        alt: 'Cavalo branco e carruagem tradicional na Plaza del Triunfo junto à Catedral de Sevilha',
        caption: 'Sevilha · Cavalo branco e carruagem tradicional junto à Catedral.'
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
  },
  {
    id: 'norte-portugal-galiza',
    title: 'Norte de Portugal e Galiza',
    country: 'Portugal · Espanha',
    coords: [42.8805, -8.5457],
    route: [
      [39.3606, -9.1567],
      [41.6932, -8.8329],
      [42.0282, -8.6440],
      [42.1190, -8.8498],
      [42.2406, -8.7207],
      [42.2886, -8.7115],
      [42.4310, -8.6444],
      [42.4002, -8.8069],
      [42.8805, -8.5457],
      [42.3358, -7.8639],
      [41.3006, -7.7441],
      [40.6566, -7.9125],
      [39.3606, -9.1567]
    ],
    stops: [
      'Óbidos',
      'Viana do Castelo',
      'Valença',
      'Baiona',
      'Vigo',
      'Meira',
      'Pontevedra',
      'Sanxenxo',
      'Santiago de Compostela',
      'Ourense',
      'Vila Real',
      'Viseu',
      'Óbidos'
    ],
    summary: 'Saímos de casa rumo a norte pelo Minho e pelas Rias Baixas até Santiago de Compostela, com regresso pelo interior por Ourense, Vila Real e Viseu.',
    story: [
      'Saímos de casa rumo a norte com a autocaravana pronta para um passeio grande pelo Minho e pela Galiza. A primeira paragem foi em Viana do Castelo, entre a subida ao Santuário de Santa Luzia e os passeios à noite pela Praça da República e pelas ruas cheias de luzes de Natal.',
      'Seguimos depois até Valença para atravessar a fronteira sobre o rio Minho, depois de uma volta pelas muralhas da fortaleza. Já na Galiza, fomos subindo pela costa por Baiona e chegámos a Vigo, onde nos perdemos no meio das luzes de Natal da Porta do Sol e nas paragens divertidas com os miúdos, sempre com o nosso cantinho quente à espera dentro da autocaravana.',
      'Continuámos junto à Ria de Vigo por Meira, passámos por Pontevedra e Sanxenxo e aproveitámos o melhor das Rias Baixas, com direito a um arroz de lavagante que soube a ouro depois de tanto passeio. Em Santiago de Compostela caminhámos pela Praça do Obradoiro e pela Praça das Praterias, tanto de dia como ao cair da noite, com a Catedral ali mesmo à nossa frente.',
      'Para fechar a volta, descemos pelo interior com paragens em Ourense, Vila Real e Viseu até regressar a Óbidos. Foi um daqueles percursos longos e cheios de contrastes, entre mar, rias, cidades históricas e muitas horas boas em família na estrada.'
    ],
    placesTitle: 'Zonas e locais a visitar no Norte de Portugal e na Galiza',
    places: [
      'Viana do Castelo · Santuário de Santa Luzia e Praça da República',
      'Valença · Fortaleza de Valença e vista sobre o rio Minho',
      'Baiona e Vigo · Costa galega, Porta do Sol e centro iluminado',
      'Meira, Pontevedra e Sanxenxo · Ria de Vigo e Rias Baixas',
      'Santiago de Compostela · Catedral, Praça do Obradoiro e Praça das Praterias',
      'Ourense, Vila Real e Viseu · Regresso pelo interior entre termas e centros históricos'
    ],
    images: [
      {
        src: '../assets/img/viagens/norte-portugal-galiza/01-viana-santa-luzia.webp',
        thumb: '../assets/img/viagens/norte-portugal-galiza/01-viana-santa-luzia-480.webp',
        alt: 'Santuário de Santa Luzia em Viana do Castelo',
        caption: 'Viana do Castelo · O Santuário de Santa Luzia no alto do monte.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/02-viana-praca-republica-natal.webp',
        alt: 'Praça da República em Viana do Castelo iluminada à noite',
        caption: 'Viana do Castelo · Passeio à noite pela Praça da República iluminada.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/03-viana-luzes-natal.webp',
        alt: 'Avenida iluminada com decorações de Natal em Viana do Castelo',
        caption: 'Viana do Castelo · As luzes de Natal no centro da cidade.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/04-valenca-fortaleza-rio-minho.webp',
        alt: 'Vista das muralhas da Fortaleza de Valença sobre o rio Minho e a ponte para Tui',
        caption: 'Valença · Vista das muralhas da fortaleza sobre o rio Minho e a ponte internacional.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/05-autocaravana-gemeos.webp',
        alt: 'O Ravi e a Ariana aconchegados na cama da autocaravana',
        caption: 'Na estrada · O nosso cantinho quente dentro da autocaravana entre paragens.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/06-vigo-porta-do-sol-natal.webp',
        alt: 'Porta do Sol em Vigo com as luzes de Natal',
        caption: 'Vigo · Passeio à noite pela Porta do Sol iluminada de Natal.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/07-vigo-miriam-ariana-botas-natal.webp',
        alt: 'A Miriam com a Ariana ao colo nas botas gigantes do Pai Natal em Vigo',
        caption: 'Vigo · A Miriam e a Ariana nas botas gigantes do Pai Natal.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/08-meira-ria-de-vigo.webp',
        alt: 'Margem de Meira junto à Ria de Vigo',
        caption: 'Meira · Paragem tranquila junto às águas da Ria de Vigo.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/09-ria-vigo-ponte-rande.webp',
        alt: 'Ria de Vigo com a Ponte de Rande ao fundo',
        caption: 'Ria de Vigo · A ria serena com a Ponte de Rande lá ao fundo.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/10-rias-baixas-costa.webp',
        alt: 'Paisagem costeira das Rias Baixas na Galiza',
        caption: 'Rias Baixas · A calma da costa galega entre Pontevedra e Sanxenxo.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/11-galiza-arroz-lavagante.webp',
        alt: 'Tacho de arroz de lavagante servido à mesa na Galiza',
        caption: 'Galiza à mesa · Um arroz de lavagante que soube a ouro.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/12-santiago-catedral-obradoiro.webp',
        alt: 'Catedral de Santiago de Compostela vista da Praça do Obradoiro',
        caption: 'Santiago de Compostela · A imponente Catedral na Praça do Obradoiro.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/13-santiago-praca-praterias.webp',
        alt: 'Praça das Praterias e Torre do Relógio em Santiago de Compostela',
        caption: 'Santiago de Compostela · A Praça das Praterias e a Torre do Relógio.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/14-santiago-palacio-raxoi.webp',
        alt: 'Palácio de Raxoi na Praça do Obradoiro em Santiago de Compostela',
        caption: 'Santiago de Compostela · O Palácio de Raxoi na Praça do Obradoiro.'
      },
      {
        src: '../assets/img/viagens/norte-portugal-galiza/15-santiago-obradoiro-noite.webp',
        alt: 'Praça do Obradoiro iluminada à noite em Santiago de Compostela',
        caption: 'Santiago de Compostela · A tranquilidade da Praça do Obradoiro ao cair da noite.'
      }
    ]
  }
];
