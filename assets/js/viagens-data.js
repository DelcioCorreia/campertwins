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
  },
  {
    id: 'sul-de-espanha',
    title: 'Sul de Espanha',
    country: 'Portugal · Espanha',
    coords: [36.7585, -3.8755],
    route: [
      [39.3606, -9.1567],
      [37.1273, -7.6486],
      [37.2614, -6.9447],
      [36.5939, -6.2330],
      [36.5271, -6.2886],
      [36.3022, -6.1408],
      [36.2772, -6.0884],
      [36.0143, -5.6044],
      [36.4276, -5.1459],
      [36.5100, -4.8824],
      [36.5396, -4.6247],
      [36.7213, -4.4214],
      [36.7412, -4.0956],
      [36.7585, -3.8755],
      [36.7554, -3.8454],
      [36.7347, -3.7385],
      [36.7339, -3.6907],
      [36.7434, -3.5880],
      [36.7458, -3.5179],
      [36.7642, -2.6148],
      [36.8340, -2.4637],
      [36.7219, -2.1927],
      [37.1406, -1.8508],
      [37.4063, -1.5829],
      [37.3016, -3.1364],
      [37.1773, -3.5986],
      [37.3891, -5.9845],
      [39.3606, -9.1567]
    ],
    stops: [
      'Óbidos',
      'Tavira',
      'Huelva',
      'El Puerto de Santa María',
      'Cádis',
      'Roche',
      'Conil de la Frontera',
      'Tarifa',
      'Estepona',
      'Marbella',
      'Fuengirola',
      'Málaga',
      'Torre del Mar',
      'Nerja',
      'Maro',
      'La Herradura',
      'Almuñécar',
      'Salobreña',
      'Motril',
      'Roquetas de Mar',
      'Almería',
      'Cabo de Gata',
      'Mojácar',
      'Águilas',
      'Guadix',
      'Granada',
      'Sevilha',
      'Óbidos'
    ],
    summary: 'Saímos de casa para uma grande volta pelo sul de Espanha: da Costa da Luz e Costa del Sol até Cabo de Gata e Águilas, regressando por Granada e Sevilha.',
    story: [
      'Saímos de casa rumo a sul com a carrinha pronta para uma grande volta pela Andaluzia e pela costa de Múrcia. Depois de passar por Huelva, começámos a entrar no ritmo do sul em Cádis e nas Calas de Roche, onde descemos pelos trilhos de areia até à água azul no meio das falésias.',
      'Seguimos pela costa por Estepona até Marbella, onde nos perdemos pelas ruas brancas cheias de vasos azuis, flores e esplanadas animadas. Em Málaga passeámos pelo porto junto às palmeiras com o Castelo de Gibralfaro lá em cima, demos um salto à praia de La Malagueta e caminhámos pela Calle Larios.',
      'A partir de Nerja e Maro a estrada junto ao mar ficou ainda mais bonita, com vistas lá de cima sobre águas cristalinas e falésias. Passámos por La Herradura, Almuñécar e Salobreña, onde ficámos até cair a noite junto ao castelo iluminado no alto do rochedo, antes de continuar por Roquetas de Mar até Cabo de Gata e Águilas.',
      'Foram dias de liberdade pura, a estacionar em calas selvagens mesmo em frente ao mar, a pôr a mesa lá fora ao fim da tarde e a aproveitar o sol sem pressas. No regresso para Óbidos ainda subimos até Granada e fechámos a volta à noite em Sevilha, entre tapas, boa disposição e a Giralda iluminada sobre o centro.'
    ],
    placesTitle: 'Zonas e locais a visitar no Sul de Espanha',
    places: [
      'Tavira, Cádis e Roche · Centro histórico de Cádis, Calas de Roche, Conil de la Frontera e Tarifa',
      'Estepona e Marbella · Casco Antiguo, ruas floridas e passeio marítimo',
      'Málaga · Muelle Uno, Castelo de Gibralfaro, Calle Larios e La Malagueta',
      'Nerja, Maro e Salobreña · Balcón de Europa, falésias de Maro e castelo de Salobreña',
      'Almería, Cabo de Gata, Mojácar e Águilas · Praias selvagens, falésias vulcânicas e calas tranquilas',
      'Granada e Sevilha · Regresso pelo interior com paragem à noite no centro histórico'
    ],
    images: [
      {
        src: '../assets/img/viagens/sul-de-espanha/01-estrada-costeira-sul-espanha.webp',
        thumb: '../assets/img/viagens/sul-de-espanha/01-estrada-costeira-sul-espanha-480.webp',
        alt: 'A carrinha campervan numa curva panorâmica da estrada costeira do sul de Espanha',
        caption: 'Na estrada · A percorrer as curvas panorâmicas do sul de Espanha.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/02-campervan-noite-estrada.webp',
        alt: 'A carrinha estacionada à noite com a porta aberta e luz interior acesa',
        caption: 'Na estrada · Paragem de noite com a nossa casa sobre rodas pronta para descansar.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/03-cadis-centro-historico.webp',
        alt: 'Rua pedonal animada no centro histórico de Cádis',
        caption: 'Cádis · Passeio pelas ruas cheias de vida do centro histórico.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/04-roche-caminho-praia.webp',
        alt: 'O Délcio e a Miriam a caminhar pelo trilho de areia rumo às Calas de Roche',
        caption: 'Roche · A caminho da praia pelos trilhos de areia.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/05-calas-de-roche.webp',
        alt: 'Vista das falésias avermelhadas e água azul das Calas de Roche',
        caption: 'Calas de Roche · Água azul e falésias avermelhadas junto ao Atlântico.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/06-marbella-vasos-azuis.webp',
        alt: 'Rua branca com vasos azuis de flores no centro histórico de Marbella',
        caption: 'Marbella · As ruas brancas e os vasos azuis do centro histórico.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/07-marbella-centro-flores.webp',
        alt: 'Esplanadas e varandas floridas no Casco Antiguo de Marbella',
        caption: 'Marbella · Esplanadas animadas e flores por todo o lado.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/08-malaga-palmeral-gibralfaro.webp',
        alt: 'El Palmeral de las Sorpresas em Málaga com o Castelo de Gibralfaro ao fundo',
        caption: 'Málaga · Passeio junto às palmeiras do porto com o Castelo de Gibralfaro no alto.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/09-malaga-praia-malagueta.webp',
        alt: 'Praia de La Malagueta em Málaga com chapéus de palha',
        caption: 'Málaga · Um salto à praia de La Malagueta.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/10-malaga-calle-larios.webp',
        alt: 'Calle Marqués de Larios no centro de Málaga',
        caption: 'Málaga · A caminhar pela famosa Calle Larios.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/11-nerja-balcon-europa.webp',
        alt: 'Água turquesa da Playa de Calahonda vista do Balcón de Europa em Nerja',
        caption: 'Nerja · Vista sobre o mar azul turquesa a partir do Balcón de Europa.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/12-maro-falesias-agua-turquesa.webp',
        alt: 'Praia e falésias de Maro vistas de cima com água transparente',
        caption: 'Maro · Falésias e praias de água cristalina vistas lá de cima.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/13-salobrena-castelo-entardecer.webp',
        alt: 'Castelo de Salobreña e casas brancas iluminadas ao entardecer',
        caption: 'Salobreña · O castelo no alto do rochedo com a luz do fim de tarde.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/14-salobrena-miriam-noite.webp',
        alt: 'A Miriam a sorrir à noite na praia junto ao Peñón de Salobreña',
        caption: 'Salobreña · Passeio à noite na praia junto ao rochedo iluminado.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/15-costa-tropical-baia.webp',
        alt: 'Vista panorâmica sobre a baía azul na Costa Tropical rumo a Roquetas de Mar',
        caption: 'Costa Tropical · Vista panorâmica sobre a baía a caminho de Roquetas de Mar.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/16-cala-selvagem-campervan.webp',
        alt: 'A carrinha campervan estacionada mesmo junto à água numa cala selvagem',
        caption: 'Cabo de Gata e Águilas · Estacionados em cima do mar numa cala tranquila.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/17-jantar-beira-mar.webp',
        alt: 'Mesa posta à beira-mar com pão, petiscos e cerveja fresca ao entardecer',
        caption: 'À beira-mar · O melhor restaurante do mundo, com mesa posta mesmo em frente às ondas.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/18-cabo-de-gata-praia.webp',
        alt: 'A Miriam relaxada na cadeira de praia em Cabo de Gata com os montes vulcânicos ao fundo',
        caption: 'Cabo de Gata · Dias calmos de sol, mar azul e paisagem selvagem.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/19-cabo-de-gata-panoramica.webp',
        alt: 'Vista panorâmica das colinas e baía selvagem no Parque Natural de Cabo de Gata',
        caption: 'Cabo de Gata · Natureza intacta até onde a vista alcança.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/20-miriam-margarita.webp',
        alt: 'A Miriam a rir à gargalhada com uma margarita de manga',
        caption: 'À mesa · Boa disposição e gargalhadas ao fim do dia.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/21-nachos-mesa.webp',
        alt: 'Prato de nachos com guacamole, jalapeños e feijão com queijo gratinado',
        caption: 'À mesa · Nachos bem servidos para repor energias.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/22-sevilha-avenida-catedral-noite.webp',
        alt: 'Avenida de la Constitución em Sevilha ao anoitecer com a Catedral iluminada',
        caption: 'Sevilha · Regresso à noite pela Avenida de la Constitución com a Catedral ao fundo.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/23-sevilha-huevos-rotos.webp',
        alt: 'Prato de huevos rotos com presunto ibérico e pimentos padron',
        caption: 'Sevilha à mesa · Huevos rotos com presunto ibérico para fechar a noite.'
      },
      {
        src: '../assets/img/viagens/sul-de-espanha/24-sevilha-giralda-noite.webp',
        alt: 'Torre da Giralda iluminada a dourado à noite em Sevilha',
        caption: 'Sevilha · A Giralda iluminada a dourado a despedir-se de nós.'
      }
    ]
  },
  {
    id: 'de-obidos-ate-a-bretanha',
    title: 'De Óbidos até à Bretanha',
    country: 'Portugal · Espanha · França',
    coords: [48.6361, -1.5115],
    route: [
      [39.3606, -9.1567],
      [40.9701, -5.6635],
      [42.3440, -3.6969],
      [43.3183, -1.9812],
      [43.4832, -1.5586],
      [43.4929, -1.4748],
      [44.8378, -0.5792],
      [46.1603, -1.1511],
      [47.2184, -1.5536],
      [48.1173, -1.6778],
      [48.1232, -1.2116],
      [48.3526, -1.2007],
      [48.6869, -1.3621],
      [48.6361, -1.5115],
      [48.6493, -2.0257],
      [48.4557, -2.0496],
      [48.3904, -4.4861],
      [47.9975, -4.0979],
      [47.6582, -2.7608],
      [41.9794, 2.8214],
      [41.6999, 2.8457],
      [41.3874, 2.1686],
      [41.1189, 1.2445],
      [41.6488, -0.8891],
      [39.4699, -0.3763],
      [38.8408, 0.1057],
      [38.5411, -0.1225],
      [37.9922, -1.1307],
      [39.8628, -4.0273],
      [40.0305, -6.0884],
      [39.4753, -6.3724],
      [38.5714, -7.9135],
      [39.3606, -9.1567]
    ],
    stops: [
      'Óbidos',
      'Salamanca',
      'Burgos',
      'San Sebastián',
      'Biarritz',
      'Baiona',
      'Bordéus',
      'La Rochelle',
      'Nantes',
      'Rennes',
      'Vitré',
      'Fougères',
      'Avranches',
      'Monte Saint-Michel',
      'Saint-Malo',
      'Dinan',
      'Brest',
      'Quimper',
      'Vannes',
      'Girona',
      'Lloret de Mar',
      'Barcelona',
      'Tarragona',
      'Saragoça',
      'Valência',
      'Dénia',
      'Benidorm',
      'Múrcia',
      'Toledo',
      'Plasencia',
      'Cáceres',
      'Évora',
      'Óbidos'
    ],
    summary: 'Uma grande volta em família por Portugal, Espanha e França: subimos até à Bretanha e ao Monte Saint-Michel e regressámos pelo Mediterrâneo até casa.',
    story: [
      'Saímos de casa de autocaravana rumo a norte com uma grande aventura pela frente: subir por Espanha até à Bretanha e voltar pelo Mediterrâneo. Atravessámos a fronteira para Salamanca e Burgos, onde o Ravi e a Ariana estrearam os parques pelo caminho e passearam connosco pelo Arco de Santa María e pela Catedral, sempre cheios de energia.',
      'Seguimos depois pela costa basca por San Sebastián, Biarritz e Baiona, entre almoços debaixo do toldo da autocaravana, passeios de bicicleta ao pôr do sol junto à praia e ruas cheias de cor. Subimos por Bordéus, La Rochelle e Nantes até entrarmos na Bretanha por Rennes, onde a paisagem começou a parecer saída de um livro de histórias.',
      'Vitré e Fougères deixaram-nos de boca aberta com os seus castelos enormes e casas medievais, antes de chegarmos a Avranches e ao momento mais esperado da viagem: ver o Monte Saint-Michel erguer-se no meio da baía ao amanhecer e subir pelas ruelas até à abadia. Continuámos depois pelas muralhas de Saint-Malo, pelas ruas antigas de Dinan e pelo seu viaduto iluminado à noite, seguindo ainda por Brest, Quimper e Vannes.',
      'Na volta para casa trocámos o norte pelo calor do Mediterrâneo, descendo por Girona, Lloret de Mar, Barcelona, Tarragona, Saragoça, Valência, Dénia, Benidorm e Múrcia, com muitos mergulhos na piscina e no mar para os miúdos. Fechámos a volta pelo interior por Toledo, Plasencia, Cáceres e Évora até chegar de novo a Óbidos, de coração cheio depois de milhares de quilómetros os quatro juntos.'
    ],
    placesTitle: 'Zonas e locais a visitar de Óbidos até à Bretanha',
    places: [
      'Salamanca e Burgos · Arco de Santa María, Catedral de Burgos e centro histórico',
      'San Sebastián, Biarritz e Baiona · Praias bascas, Catedral e ruas típicas de Bayonne',
      'La Rochelle, Nantes e Rennes · Torres do porto de La Rochelle e praças históricas',
      'Vitré e Fougères · Castelos medievais e casas tradicionais bretãs',
      'Monte Saint-Michel, Saint-Malo e Dinan · A baía ao amanhecer, muralhas corsárias e viaduto de Dinan',
      'Brest, Quimper e Vannes · Costa atlântica, muralhas e jardins da Bretanha',
      'Costa Mediterrânica e regresso · De Girona e Barcelona até Valência, Toledo, Cáceres e Évora'
    ],
    images: [
      {
        src: '../assets/img/viagens/bretanha/01-monte-saint-michel-drone.webp',
        thumb: '../assets/img/viagens/bretanha/01-monte-saint-michel-drone-480.webp',
        alt: 'Vista aérea de drone do Monte Saint-Michel ao amanhecer',
        caption: 'Monte Saint-Michel · A vista mágica da baía ao amanhecer.'
      },
      {
        src: '../assets/img/viagens/bretanha/02-entrada-espanha-hymer.webp',
        alt: 'Entrada em Espanha na autoestrada e os gémeos a brincar na cama da autocaravana',
        caption: 'A caminho · Fronteira para Espanha e o Ravi e a Ariana já instalados na nossa casa sobre rodas.'
      },
      {
        src: '../assets/img/viagens/bretanha/03-burgos-arco-catedral.webp',
        alt: 'Arco de Santa María em Burgos e os gémeos nas escadas da Catedral com t-shirts CamperTwins',
        caption: 'Burgos · Arco de Santa María e o Ravi e a Ariana a aprovar a Catedral com as t-shirts CamperTwins.'
      },
      {
        src: '../assets/img/viagens/bretanha/04-burgos-claustro-parque.webp',
        alt: 'Claustro gótico da Catedral de Burgos e os gémeos no baloiço do parque',
        caption: 'Burgos · Entre o claustro da Catedral e a pausa obrigatória no parque.'
      },
      {
        src: '../assets/img/viagens/bretanha/05-costa-basca-almoco-bikes.webp',
        alt: 'Almoço em família debaixo do toldo e os gémeos de bicicleta junto à praia ao pôr do sol',
        caption: 'Costa Basca · Almoço à sombra do toldo e bicicletas ao pôr do sol junto ao mar.'
      },
      {
        src: '../assets/img/viagens/bretanha/06-baiona-catedral-ruas.webp',
        alt: 'Catedral de Bayonne e rua pedonal animada no centro histórico',
        caption: 'Baiona (Bayonne) · A Catedral gótica e as ruas coloridas do País Basco francês.'
      },
      {
        src: '../assets/img/viagens/bretanha/07-la-rochelle-torre.webp',
        alt: 'Tour de la Lanterne junto à muralha em La Rochelle',
        caption: 'La Rochelle · Passeio junto às muralhas e à antiga torre do porto.'
      },
      {
        src: '../assets/img/viagens/bretanha/08-rennes-praca.webp',
        alt: 'Place de la Mairie em Rennes ao cair da tarde',
        caption: 'Rennes · Final de tarde tranquilo na praça do centro histórico.'
      },
      {
        src: '../assets/img/viagens/bretanha/09-vitre-castelo-drone.webp',
        alt: 'Vista aérea de drone do Castelo de Vitré na Bretanha',
        caption: 'Vitré · O Castelo medieval de Vitré visto lá de cima.'
      },
      {
        src: '../assets/img/viagens/bretanha/10-vitre-casas-medievais.webp',
        alt: 'Casa medieval enxaimel Au Vieux Vitré e telhados históricos de Vitré',
        caption: 'Vitré · Casas de madeira centenárias e telhados de ardósia.'
      },
      {
        src: '../assets/img/viagens/bretanha/11-fougeres-castelo-drone.webp',
        alt: 'Vista aérea de drone da fortaleza medieval de Fougères',
        caption: 'Fougères · Uma das maiores fortalezas medievais da Europa vista de drone.'
      },
      {
        src: '../assets/img/viagens/bretanha/12-fougeres-muralhas.webp',
        alt: 'Muralhas e torres do Castelo de Fougères junto ao fosso de água',
        caption: 'Fougères · De perto, as torres e o fosso impressionam ainda mais.'
      },
      {
        src: '../assets/img/viagens/bretanha/13-monte-saint-michel-passadico.webp',
        alt: 'Caminhada pelo passadiço sobre a água em direção ao Monte Saint-Michel',
        caption: 'Monte Saint-Michel · A caminhar pelo passadiço com a abadia cada vez mais perto.'
      },
      {
        src: '../assets/img/viagens/bretanha/14-monte-saint-michel-ruelas-abadia.webp',
        alt: 'Ruela medieval e escadaria de subida à Abadia do Monte Saint-Michel',
        caption: 'Monte Saint-Michel · Pelas ruelas de pedra até ao topo da abadia.'
      },
      {
        src: '../assets/img/viagens/bretanha/15-monte-saint-michel-interior.webp',
        alt: 'Salão gótico abobadado no interior da Abadia do Monte Saint-Michel',
        caption: 'Monte Saint-Michel · As colunas e abóbadas impressionantes lá dentro.'
      },
      {
        src: '../assets/img/viagens/bretanha/16-saint-malo-muralhas.webp',
        alt: 'Muralhas de pedra da cidade corsária de Saint-Malo',
        caption: 'Saint-Malo · As muralhas históricas da cidade corsária junto ao mar.'
      },
      {
        src: '../assets/img/viagens/bretanha/17-dinan-casas-abraco.webp',
        alt: 'Casas medievais de Dinan e o Ravi a abraçar a Ariana numa ruela de pedra',
        caption: 'Dinan · Casas medievais e um abraço apertado entre irmãos.'
      },
      {
        src: '../assets/img/viagens/bretanha/18-dinan-viaduto-noite-drone.webp',
        alt: 'Vista aérea noturna do viaduto iluminado e porto de Dinan',
        caption: 'Dinan à noite · O viaduto iluminado e o porto vistos de drone.'
      },
      {
        src: '../assets/img/viagens/bretanha/19-vannes-muralhas.webp',
        alt: 'Jardins e muralhas medievais de Vannes na Bretanha',
        caption: 'Vannes · Os jardins floridos junto às muralhas da cidade antiga.'
      },
      {
        src: '../assets/img/viagens/bretanha/20-mediterraneo-praia.webp',
        alt: 'Praia soalheira na costa mediterrânica espanhola no regresso',
        caption: 'Regresso pelo Mediterrâneo · Sol, mar azul e tempo de abrandar.'
      },
      {
        src: '../assets/img/viagens/bretanha/21-regresso-piscina-mar.webp',
        alt: 'Saltos para a piscina e a Ariana a correr na água do mar',
        caption: 'Regresso · Dias cheios de mergulhos na piscina e no mar.'
      },
      {
        src: '../assets/img/viagens/bretanha/22-familia-mesa-regresso.webp',
        alt: 'O Délcio, a Miriam, o Ravi e a Ariana a sorrir juntos à mesa à noite',
        caption: 'Os quatro · Sorrisos de coração cheio depois de milhares de quilómetros juntos.'
      }
    ]
  },
  {
    id: 'sardenha-volta-a-ilha',
    title: 'Sardenha: Volta à ilha',
    country: 'Itália',
    coords: [40.25, 9.10],
    route: [
      [39.2238, 9.1217],
      [38.8981, 8.8856],
      [39.0665, 8.4547],
      [39.3736, 8.3806],
      [39.4576, 8.7336],
      [39.7059, 8.9905],
      [39.8736, 8.4408],
      [40.0917, 8.4914],
      [40.2989, 8.4986],
      [40.5580, 8.3193],
      [40.5973, 8.2846],
      [40.9355, 8.2275],
      [40.9684, 8.2088],
      [40.8357, 8.4021],
      [40.7259, 8.5557],
      [40.9145, 8.7131],
      [41.2422, 9.1462],
      [41.2421, 9.1886],
      [41.1806, 9.3845],
      [41.2165, 9.4063],
      [41.1355, 9.5356],
      [41.0282, 9.5439],
      [40.9963, 9.6152],
      [40.9395, 9.5673],
      [40.9236, 9.4964],
      [39.9277, 9.6562],
      [39.1422, 9.5206],
      [39.1369, 9.4316],
      [39.2238, 9.1217]
    ],
    stops: [
      'Cagliari',
      'Chia',
      'Sant\'Antioco',
      'Cala Domestica',
      'Villacidro',
      'Su Nuraxi de Barumini',
      'Tharros',
      'S\'Archittu',
      'Bosa',
      'Alghero',
      'Fertilia',
      'Stintino',
      'La Pelosa',
      'Porto Torres',
      'Sássari',
      'Castelsardo',
      'Capo Testa',
      'Santa Teresa Gallura',
      'Palau',
      'La Maddalena',
      'Porto Cervo',
      'Porto Rotondo',
      'Golfo Aranci',
      'Pittulongu',
      'Olbia',
      'Tortolì',
      'Villasimius',
      'Solanas',
      'Cagliari'
    ],
    summary: 'Volta completa à ilha da Sardenha: de Cagliari e Chia até La Pelosa, Santa Teresa Gallura, Palau, Golfo Aranci e Tortolì.',
    story: [
      'Chegámos à Sardenha com o sonho de dar a volta completa à ilha e descobri-la sem pressas. Começámos por Cagliari e descemos logo até Chia, Sant\'Antioco e Cala Domestica, onde nos rendemos às primeiras praias de areia clara, passadiços de madeira e calas escondidas entre rochas.',
      'Pelo caminho entrámos no interior por Villacidro e parámos em Su Nuraxi de Barumini, antes de subir pela costa oeste entre as torres antigas de Tharros, o arco natural de S\'Archittu, Bosa e fins de tarde com um Aperol Spritz a olhar o horizonte. Em Alghero e Fertilia aproveitámos o ritmo descontraído junto ao mar até chegar a Stintino e a La Pelosa, onde a água transparente parece mesmo saída de um postal.',
      'Seguimos por Porto Torres, Sássari e Castelsardo rumo ao norte, até Capo Testa, Santa Teresa Gallura e Palau. Ali o granito esculpido pelo vento encontra o mar azul-turquesa em cada curva, e ainda apanhámos um barco para explorar as enseadas de areia branca à volta do arquipélago de La Maddalena.',
      'A descida pela costa leste levou-nos por Porto Cervo, Porto Rotondo, Golfo Aranci, Pittulongu e Olbia, sempre com a silhueta da Ilha de Tavolara no horizonte, seguindo depois por Tortolì, Villasimius e Solanas até fechar o círculo em Cagliari. Pelo meio houve muita comida boa, marinas iluminadas à noite e aquela sensação de liberdade que só uma ilha assim nos dá.'
    ],
    placesTitle: 'Zonas e locais a visitar na Sardenha',
    places: [
      'Cagliari, Chia, Sant\'Antioco e Cala Domestica · Centro histórico de Cagliari, praias de Chia e calas do sudoeste',
      'Villacidro e Su Nuraxi de Barumini · Interior montanhoso e o complexo nurágico Património Mundial',
      'Tharros, S\'Archittu, Bosa e Alghero · Torres costeiras, arco natural, vila colorida de Bosa e muralhas de Alghero',
      'Stintino, La Pelosa e Castelsardo · Água cristalina em La Pelosa e a vila sobranceira ao mar em Castelsardo',
      'Capo Testa, Santa Teresa Gallura e Palau · Praia de Rena Bianca e passeio de barco a La Maddalena',
      'Porto Cervo, Porto Rotondo, Golfo Aranci e Pittulongu · Costa Esmeralda e vista para a Ilha de Tavolara',
      'Olbia, Tortolì, Villasimius e Solanas · Regresso pela costa leste e sul até Cagliari'
    ],
    images: [
      {
        src: '../assets/img/viagens/sardenha/01-capo-testa-turquesa.webp',
        thumb: '../assets/img/viagens/sardenha/01-capo-testa-turquesa-480.webp',
        alt: 'Enseada de água azul-turquesa entre rochas de granito em Capo Testa, Santa Teresa Gallura',
        caption: 'Santa Teresa Gallura · Água turquesa e rochas de granito em Capo Testa.'
      },
      {
        src: '../assets/img/viagens/sardenha/02-cagliari-muralhas.webp',
        alt: 'Muralhas e edifícios coloridos no centro histórico de Cagliari',
        caption: 'Cagliari · Ponto de partida da nossa volta completa à ilha.'
      },
      {
        src: '../assets/img/viagens/sardenha/03-chia-praias.webp',
        alt: 'Praias de areia clara e mar azul na zona de Chia, sul da Sardenha',
        caption: 'Chia · As primeiras praias de água transparente no sul da ilha.'
      },
      {
        src: '../assets/img/viagens/sardenha/04-costa-sudoeste-calas.webp',
        alt: 'Passadiço de madeira junto às dunas e enseada escondida entre falésias na costa sudoeste',
        caption: 'Costa sudoeste · Passadiços até ao mar e calas escondidas entre rochas.'
      },
      {
        src: '../assets/img/viagens/sardenha/05-baia-costa-oeste.webp',
        alt: 'Vista panorâmica sobre uma longa baía de areia dourada na costa oeste da Sardenha',
        caption: 'Costa oeste · Baías enormes a perder de vista entre o verde e o azul.'
      },
      {
        src: '../assets/img/viagens/sardenha/06-villacidro-telhados.webp',
        alt: 'Vista panorâmica sobre Villacidro no interior e telhados tradicionais junto ao mar',
        caption: 'Do interior à costa · Vista sobre Villacidro e vilas típicas da ilha.'
      },
      {
        src: '../assets/img/viagens/sardenha/07-peninsula-torre-costeira.webp',
        alt: 'Península estreita com antiga torre costeira rodeada de mar azul',
        caption: 'Costa oeste · Penínsulas e torres antigas a vigiar o Mediterrâneo.'
      },
      {
        src: '../assets/img/viagens/sardenha/08-sarchittu-aperol.webp',
        alt: 'A Miriam em frente ao arco natural de S\'Archittu e um Aperol Spritz com vista para o mar',
        caption: 'S\'Archittu · O arco natural no mar e um Aperol Spritz ao fim da tarde.'
      },
      {
        src: '../assets/img/viagens/sardenha/09-la-pelosa-stintino.webp',
        alt: 'Água azul-turquesa transparente na praia de La Pelosa em Stintino',
        caption: 'Stintino · A chegada a La Pelosa, com tons de azul difíceis de acreditar.'
      },
      {
        src: '../assets/img/viagens/sardenha/10-la-pelosa-baia.webp',
        alt: 'Praia de La Pelosa com mar raso e cristalino e ilha ao fundo',
        caption: 'La Pelosa · Mar raso, calmo e transparente até perder de vista.'
      },
      {
        src: '../assets/img/viagens/sardenha/11-santa-teresa-rena-bianca.webp',
        alt: 'Praia de Rena Bianca em Santa Teresa Gallura com a torre no topo da falésia',
        caption: 'Santa Teresa Gallura · Praia de Rena Bianca mesmo junto à vila.'
      },
      {
        src: '../assets/img/viagens/sardenha/12-santa-teresa-entardecer-ruas.webp',
        alt: 'Luz dourada ao entardecer na praia e esquina colorida no norte da Sardenha',
        caption: 'Santa Teresa Gallura · Luz dourada ao fim do dia e ruas cheias de cor.'
      },
      {
        src: '../assets/img/viagens/sardenha/13-palau-arquipelago.webp',
        alt: 'Vista panorâmica sobre Palau e as ilhas do arquipélago de La Maddalena',
        caption: 'Palau · Vista lá de cima sobre a vila e o arquipélago de La Maddalena.'
      },
      {
        src: '../assets/img/viagens/sardenha/14-maddalena-granito-turquesa.webp',
        alt: 'Rochas de granito esculpidas pelo vento sobre água turquesa no norte da Sardenha',
        caption: 'La Maddalena · Rochas de granito moldadas pelo vento sobre água cristalina.'
      },
      {
        src: '../assets/img/viagens/sardenha/15-barco-norte-sardenha.webp',
        alt: 'Passeio de barco pelo norte da Sardenha e costa rochosa vista do mar',
        caption: 'De barco · A explorar enseadas que só se veem bem a partir do mar.'
      },
      {
        src: '../assets/img/viagens/sardenha/16-enseada-areia-branca.webp',
        alt: 'Enseada de areia branca e água límpida com barcos fundeados',
        caption: 'Norte da Sardenha · Paragem numa enseada de areia branca e mar calmo.'
      },
      {
        src: '../assets/img/viagens/sardenha/17-golfo-aranci-figarolo.webp',
        alt: 'Vista sobre a baía de Golfo Aranci e o ilhéu de Figarolo no mar azul',
        caption: 'Golfo Aranci · A baía vista de cima e a silhueta do ilhéu de Figarolo.'
      },
      {
        src: '../assets/img/viagens/sardenha/18-pittulongu-tavolara.webp',
        alt: 'Praia de Pittulongu com a Ilha de Tavolara a erguer-se no horizonte',
        caption: 'Pittulongu · Um mergulho com a Ilha de Tavolara mesmo em frente.'
      },
      {
        src: '../assets/img/viagens/sardenha/19-noite-marina-golfo-aranci.webp',
        alt: 'Marina iluminada ao cair da noite e sinal de rua curioso em Golfo Aranci',
        caption: 'À noite · Marinas iluminadas e pequenos detalhes divertidos em Golfo Aranci.'
      },
      {
        src: '../assets/img/viagens/sardenha/20-sabores-sardenha.webp',
        alt: 'Calzone acabado de sair do forno com manjericão fresco e salada de marisco mediterrânica',
        caption: 'À mesa · Sabores da Sardenha entre calzones frescos e saladas de marisco.'
      }
    ]
  },
  {
    id: 'malta',
    title: 'Malta',
    country: 'Malta',
    coords: [35.8989, 14.5146],
    route: [
      [35.8575, 14.4775],
      [35.8419, 14.5431],
      [35.8622, 14.5670],
      [35.8989, 14.5146],
      [35.9122, 14.5042],
      [35.9184, 14.4898],
      [35.9097, 14.4261],
      [35.9506, 14.4156],
      [35.9564, 14.3622],
      [36.0136, 14.3242],
      [36.0269, 14.2850],
      [36.0378, 14.2942],
      [36.0615, 14.2839],
      [36.0444, 14.2397],
      [36.0531, 14.1886],
      [35.9608, 14.3413],
      [35.9397, 14.3547],
      [35.9061, 14.3961],
      [35.8815, 14.3987],
      [35.8858, 14.4031],
      [35.8719, 14.4411],
      [35.8556, 14.4364],
      [35.8214, 14.4566],
      [35.8347, 14.4583],
      [35.8575, 14.4775]
    ],
    stops: [
      'Luqa',
      'Marsaxlokk',
      'Marsaskala',
      'Valeta',
      'Sliema',
      'St. Julian\'s',
      'Mosta',
      'St. Paul\'s Bay',
      'Mellieħa',
      'Blue Lagoon',
      'Għajnsielem',
      'Nadur',
      'Ramla Bay',
      'Għawdex (Gozo)',
      'Dwejra (Janela Azul)',
      'Popeye Village',
      'Il-Manikata',
      'Wildlife Park',
      'Rabat',
      'Mdina',
      'Żebbuġ',
      'Siġġiewi',
      'Blue Grotto',
      'Qrendi',
      'Luqa'
    ],
    summary: 'Uma volta completa por Malta, Comino e Gozo: dos barcos coloridos de Marsaxlokk e das ruas de Valeta até Popeye Village, Blue Lagoon, Gozo e Mdina.',
    story: [
      'Aterrámos em Luqa prontos para descobrir Malta de ponta a ponta. Começámos logo pelo sul, em Marsaxlokk, onde os barcos tradicionais pintados de cores vivas enchem a baía de vida, seguindo depois por Marsaskala até à capital, Valeta. Entre varandas de madeira coloridas, bandeiras ao vento e passeios ao fim da tarde junto à água em St. Julian\'s e St. Paul\'s Bay, a ilha conquistou-nos logo nos primeiros dias.',
      'Subimos até Mellieħa e apanhámos o mar rumo à Blue Lagoon, em Comino, e depois à ilha vizinha de Gozo (Għawdex), passando por Għajnsielem e Nadur. Em Gozo tivemos a sorte de ver ao vivo a famosa Janela Azul sobre o mar e de aproveitar a areia dourada de Ramla Bay antes de regressar à ilha principal.',
      'Um dos dias mais divertidos foi sem dúvida em Popeye Village, em Anchor Bay. Passeámos pelas casas tortas de madeira, explorámos todos os recantos da aldeia e ainda demos uma volta de barco naquela baía de água verde-esmeralda, sempre com muitas gargalhadas pelo meio.',
      'Antes de fechar a volta em Luqa ainda passámos por Il-Manikata e pelo Wildlife Park, perdendo-nos depois pelas ruelas de pedra dourada de Mdina, a Cidade Silenciosa, com uma vista panorâmica incrível sobre toda a ilha. Regressámos por Żebbuġ, Siġġiewi e Qrendi com a sensação de que uma ilha tão pequena consegue guardar mundos inteiros.'
    ],
    placesTitle: 'Zonas e locais a visitar em Malta',
    places: [
      'Marsaxlokk e Marsaskala · Porto piscatório dos barcos tradicionais luzzu e passeio junto ao mar',
      'Valeta, Sliema, St. Julian\'s e Mosta · Republic Street, varandas maltesas, baía ao entardecer e Rotunda de Mosta',
      'Mellieħa e Popeye Village · Mellieħa Bay, aldeia de madeira e passeio de barco em Anchor Bay',
      'Blue Lagoon e Gozo (Għawdex) · Águas cristalinas de Comino, Ramla Bay e Dwejra (Janela Azul)',
      'Mdina e Rabat · Ruelas medievais da Cidade Silenciosa e miradouro panorâmico sobre a ilha',
      'Il-Manikata, Żebbuġ, Siġġiewi, Blue Grotto e Qrendi · Aldeias tradicionais e grutas marinhas da costa sul'
    ],
    images: [
      {
        src: '../assets/img/viagens/malta/01-marsaxlokk-luzzu.webp',
        thumb: '../assets/img/viagens/malta/01-marsaxlokk-luzzu-480.webp',
        alt: 'Barcos tradicionais luzzu pintados de azul, amarelo e vermelho na baía de Marsaxlokk em Malta',
        caption: 'Marsaxlokk · Os icónicos barcos coloridos luzzu na baía piscatória.'
      },
      {
        src: '../assets/img/viagens/malta/02-chegada-malta.webp',
        alt: 'O Délcio e a Miriam a sorrir à chegada a Malta junto ao avião',
        caption: 'Chegada a Malta · Aterrámos em Luqa prontos para descobrir a ilha.'
      },
      {
        src: '../assets/img/viagens/malta/02b-mellieha-bay.webp',
        alt: 'Vista panorâmica da praia e baía de Mellieħa Bay em Malta',
        caption: 'Mellieħa Bay · Sol, mar azul e chapéus de sol até perder de vista.'
      },
      {
        src: '../assets/img/viagens/malta/03-rotunda-noite.webp',
        alt: 'Igreja maltesa monumental iluminada a dourado à noite',
        caption: 'Malta à noite · Igrejas monumentais iluminadas a dourado em cada vila.'
      },
      {
        src: '../assets/img/viagens/malta/04-valeta-ruas-varandas.webp',
        alt: 'Rua animada no centro de Valeta com varandas maltesas e bandeiras',
        caption: 'Valeta · Ruas cheias de vida, bandeiras e varandas tradicionais.'
      },
      {
        src: '../assets/img/viagens/malta/05-valeta-centro-guarda.webp',
        alt: 'Passeio pelo centro histórico de Valeta e guarda junto ao palácio',
        caption: 'Valeta · A descobrir a capital a pé entre palácios, pedra dourada e história.'
      },
      {
        src: '../assets/img/viagens/malta/06-valeta-entardecer-baia.webp',
        alt: 'O Délcio e a Miriam junto à baía ao entardecer com barcos e luzes de Valeta ao fundo',
        caption: 'Valeta e St. Julian\'s · Fim de tarde tranquilo junto à água.'
      },
      {
        src: '../assets/img/viagens/malta/07-popeye-village-vista.webp',
        alt: 'Vista geral da aldeia de madeira Popeye Village sobre a baía azul de Anchor Bay',
        caption: 'Popeye Village · A aldeia de madeira encaixada na falésia sobre Anchor Bay.'
      },
      {
        src: '../assets/img/viagens/malta/08-popeye-village-nos-dois.webp',
        alt: 'O Délcio e a Miriam a sorrir no miradouro sobre Popeye Village',
        caption: 'Popeye Village · Paragem obrigatória no miradouro antes de descer à aldeia.'
      },
      {
        src: '../assets/img/viagens/malta/09-popeye-village-ruas.webp',
        alt: 'Casas coloridas de madeira ao longo da rua principal de Popeye Village',
        caption: 'Popeye Village · Casas coloridas e cheias de detalhes em cada esquina.'
      },
      {
        src: '../assets/img/viagens/malta/10-popeye-village-anchor-bay.webp',
        alt: 'Casa de madeira sobre estacas com a água verde-esmeralda de Anchor Bay ao fundo',
        caption: 'Anchor Bay · A água cristalina mesmo aos pés da aldeia.'
      },
      {
        src: '../assets/img/viagens/malta/11-popeye-village-detalhes.webp',
        alt: 'Cenário de boxe e a Miriam a brincar com um peixe de adereço dentro de Popeye Village',
        caption: 'Popeye Village · Boa disposição e cenários divertidos lá dentro.'
      },
      {
        src: '../assets/img/viagens/malta/12-popeye-village-barco.webp',
        alt: 'O Délcio e a Miriam de colete salva-vidas no passeio de barco em Anchor Bay',
        caption: 'Anchor Bay · Passeio de barco na baía com muitas gargalhadas.'
      },
      {
        src: '../assets/img/viagens/malta/13-gozo-azure-window.webp',
        alt: 'O arco natural da Janela Azul (Azure Window) sobre o mar em Gozo',
        caption: 'Gozo (Għawdex) · A inesquecível Janela Azul sobre o Mediterrâneo.'
      },
      {
        src: '../assets/img/viagens/malta/14-gozo-janela-azul-ramla.webp',
        alt: 'A Miriam junto à Janela Azul em Gozo e a praia de areia dourada de Ramla Bay',
        caption: 'Gozo · Entre a costa rochosa da Janela Azul e a areia dourada de Ramla Bay.'
      },
      {
        src: '../assets/img/viagens/malta/15-mdina-ruelas-pedra.webp',
        alt: 'Ruelas estreitas e silenciosas em pedra calcária dourada em Mdina',
        caption: 'Mdina · A perdermo-nos nas ruelas calmas da Cidade Silenciosa.'
      },
      {
        src: '../assets/img/viagens/malta/16-mdina-vista-ilha.webp',
        alt: 'Vista panorâmica desde as muralhas de Mdina sobre os campos de Malta até ao mar',
        caption: 'Mdina · Vista aberta lá de cima sobre metade da ilha.'
      }
    ]
  },
  {
    id: 'menorca',
    title: 'Menorca',
    country: 'Espanha',
    coords: [39.95, 4.05],
    route: [
      [39.8885, 4.2658],
      [39.8240, 4.2300],
      [39.8529, 4.1674],
      [39.8712, 4.1325],
      [39.9341, 4.1404],
      [39.9016, 4.0725],
      [39.9144, 4.0419],
      [39.9343, 3.9722],
      [39.9830, 4.0112],
      [39.9369, 3.9329],
      [39.9277, 3.9032],
      [39.9261, 3.8902],
      [39.9227, 3.8245],
      [40.0011, 3.8414],
      [39.9977, 3.8124],
      [40.0085, 3.7959],
      [40.0504, 3.8229],
      [40.0537, 3.8825],
      [40.0487, 3.9794],
      [40.0548, 4.0415],
      [40.0889, 4.0922],
      [40.0558, 4.1319],
      [39.9154, 4.2869],
      [39.8885, 4.2658]
    ],
    stops: [
      'Maó',
      'Binibéquer Nou',
      'Es Canutells',
      'Cala en Porter',
      'Alaior',
      'Son Bou',
      'Sant Tomàs',
      'Cala Mitjana',
      'Ferreries',
      'Cala Macarelleta',
      'Cala des Talaier',
      'Platja de Son Saura',
      'Far d\'Artrutx',
      'Ciutadella',
      'Cala en Blanes',
      'Pont d\'en Gil',
      'Far de Punta Nati',
      'Cala Morell',
      'Cala del Pilar',
      'Cala Pregonda',
      'Far de Cavalleria',
      'Fornells',
      'Sa Mesquida',
      'Maó'
    ],
    summary: 'Volta completa a Menorca de cala em cala e de farol em farol: de Maó e Binibéquer Nou até Cala Mitjana, Macarelleta, Ciutadella, Cala Pregonda e Fornells.',
    story: [
      'Começámos a volta a Menorca por Maó e seguimos logo pela costa sul, passando por Binibéquer Nou, Es Canutells e Cala en Porter. Entre aldeias brancas sossegadas, miradouros sobre o mar e estradas estreitas rodeadas de muros de pedra seca, percebemos logo porque é que esta ilha tem um encanto tão próprio.',
      'Continuámos por Alaior, Son Bou e Sant Tomàs até às calas mais bonitas do sul. Caminhar pelos trilhos de pinheiros até dar de caras com Cala Mitjana, passar por Ferreries e descer a Cala Macarelleta, Cala des Talaier e Platja de Son Saura foi daquelas coisas que ficam gravadas na memória: água azul-turquesa transparente, areia branca e silêncio.',
      'Seguimos depois pelo Far d\'Artrutx até Ciutadella, onde adorámos passear à noite junto ao porto e pela praça iluminada. A partir daí a ilha muda completamente de cenário na costa norte, com falésias dramáticas e vento do mar em Cala en Blanes, Pont d\'en Gil e no Far de Punta Nati.',
      'Descobrimos ainda Cala Morell, com as suas rochas avermelhadas e casas brancas, e seguimos pelas praias selvagens de Cala del Pilar e Cala Pregonda até ao Far de Cavalleria e a Fornells, onde não faltou a tradicional caldereta de lagosta à mesa. Fechámos a volta por Sa Mesquida de regresso a Maó, apaixonados pela paz e pelas cores de Menorca.'
    ],
    placesTitle: 'Zonas e locais a visitar em Menorca',
    places: [
      'Maó, Binibéquer Nou e Cala en Porter · Porto natural de Maó, casas brancas de Binibéquer e falésias do sul',
      'Cala Mitjana e Cala Macarelleta · Trilhos entre pinheiros e as águas mais azul-turquesa da ilha',
      'Cala des Talaier e Platja de Son Saura · Enseadas virgens e areia fina no sudoeste',
      'Ciutadella e Far d\'Artrutx · Centro histórico e porto iluminado à noite',
      'Pont d\'en Gil, Far de Punta Nati e Cala Morell · Costa norte rochosa e pôr do sol sobre as falésias',
      'Cala del Pilar, Cala Pregonda, Far de Cavalleria e Fornells · Praias avermelhadas selvagens e caldereta de lagosta'
    ],
    images: [
      {
        src: '../assets/img/viagens/menorca/01-cala-mitjana-turquesa.webp',
        thumb: '../assets/img/viagens/menorca/01-cala-mitjana-turquesa-480.webp',
        alt: 'Vista elevada sobre a água azul-turquesa de Cala Mitjana rodeada de pinheiros e falésias brancas em Menorca',
        caption: 'Cala Mitjana · O azul-turquesa que torna Menorca inesquecível.'
      },
      {
        src: '../assets/img/viagens/menorca/02-ciutadella-noite.webp',
        alt: 'Porto de Ciutadella iluminado à noite e fachada da Câmara Municipal em Plaça des Born',
        caption: 'Ciutadella à noite · Passeio tranquilo pelo porto e pelo centro iluminado.'
      },
      {
        src: '../assets/img/viagens/menorca/03-cala-talaier.webp',
        alt: 'Enseada serena de água azul-clara rodeada de pinheiros na costa sul de Menorca',
        caption: 'Cala des Talaier · Pinheiros quase a tocar na água e calma absoluta.'
      },
      {
        src: '../assets/img/viagens/menorca/04-macarella-miradouro.webp',
        alt: 'Vista do trilho nas falésias sobre a água azul-turquesa de Cala Macarella e Macarelleta',
        caption: 'Cala Macarelleta · A vista lá de cima pelo trilho das falésias.'
      },
      {
        src: '../assets/img/viagens/menorca/05-miriam-macarelleta.webp',
        alt: 'A Miriam a sorrir no miradouro sobre Cala Macarelleta e água cristalina entre rochas',
        caption: 'Cala Macarelleta · Paragem obrigatória no miradouro antes de descer à areia.'
      },
      {
        src: '../assets/img/viagens/menorca/06-macarelleta-areia.webp',
        alt: 'Areal branco e mar azul-turquesa transparente em Cala Macarelleta',
        caption: 'Cala Macarelleta · Areia branca, falésias e água cristalina.'
      },
      {
        src: '../assets/img/viagens/menorca/07-macarelleta-agua.webp',
        alt: 'Cala Macarelleta vista da areia e transparência da água mesmo dentro do mar',
        caption: 'Cala Macarelleta · Dentro de água parece uma piscina natural.'
      },
      {
        src: '../assets/img/viagens/menorca/08-costa-sul-baia.webp',
        alt: 'Vista panorâmica sobre uma baía em meia-lua rodeada de pinhais na costa sul de Menorca',
        caption: 'Costa sul · Baías em meia-lua cercadas de pinheiros até ao mar.'
      },
      {
        src: '../assets/img/viagens/menorca/09-son-saura.webp',
        alt: 'Areal extenso e mar azul transparente em Platja de Son Saura',
        caption: 'Platja de Son Saura · Areia fina e água clara sem multidões.'
      },
      {
        src: '../assets/img/viagens/menorca/10-cala-mitjana-trilho.webp',
        alt: 'Cala Mitjana espreitada entre os pinheiros do trilho de acesso',
        caption: 'Cala Mitjana · Aquele momento em que o azul aparece entre os pinheiros.'
      },
      {
        src: '../assets/img/viagens/menorca/11-cala-mitjana-praia.webp',
        alt: 'Praia de areia clara de Cala Mitjana com falésias e pinheiros ao fundo',
        caption: 'Cala Mitjana · Tempo para estender a toalha e aproveitar sem pressas.'
      },
      {
        src: '../assets/img/viagens/menorca/12-cala-mitjana-mar.webp',
        alt: 'Saída da enseada de Cala Mitjana para o mar aberto sob céu azul',
        caption: 'Cala Mitjana · A enseada a abrir-se para o Mediterrâneo.'
      },
      {
        src: '../assets/img/viagens/menorca/13-cala-morell-norte.webp',
        alt: 'Casas brancas sobre as falésias avermelhadas da costa norte em Cala Morell',
        caption: 'Cala Morell · O contraste da costa norte entre a pedra avermelhada e o casario branco.'
      },
      {
        src: '../assets/img/viagens/menorca/14-caldereta-lagosta.webp',
        alt: 'Prato tradicional de caldereta de lagosta menorquina servido à mesa',
        caption: 'À mesa · A famosa caldereta de lagosta, um sabor obrigatório em Menorca.'
      }
    ]
  },
  {
    id: 'paris-e-disney',
    title: 'Paris e Disney',
    country: 'França',
    coords: [48.8584, 2.2945],
    route: [
      [48.8584, 2.2945],
      [48.8674, 2.7836]
    ],
    stops: [
      'Paris',
      'Disneyland Paris'
    ],
    summary: 'Dias cheios de passos por Paris, de Montmartre e do Louvre até à Torre Eiffel e Notre-Dame, fechando com um dia inteiro de magia na Disneyland Paris.',
    story: [
      'Começámos a descobrir Paris pelas escadarias de Montmartre até à Basílica de Sacré-Cœur, com a cidade inteira estendida lá em baixo. Seguimos a pé até ao Moulin Rouge, entrámos pelas passagens cobertas cheias de charme e chegámos ao pátio do Museu do Louvre mesmo a tempo de ver a luz do fim de tarde refletir na Pirâmide, antes de atravessar a Pont des Arts sobre o Sena ao anoitecer.',
      'No dia seguinte foi tempo de palmilhar os grandes clássicos da cidade: caminhámos pelo Champ de Mars até ficar mesmo debaixo da Torre Eiffel, subimos até ao Arco do Triunfo, atravessámos a Ponte Alexandre III e fizemos uma pausa tranquila junto à Fonte Médici nos Jardins do Luxemburgo.',
      'Passámos ainda pela Catedral de Notre-Dame, tanto por fora como lá dentro, e deixámos a noite cair entre as fontes iluminadas da Place de la Concorde e a Avenida dos Campos Elísios, com aquela energia única que Paris ganha quando as luzes se acendem.',
      'Guardámos o último dia para voltar a ser crianças na Disneyland Paris e no Walt Disney Studios. Entrámos pela Main Street com o Castelo da Bela Adormecida lá ao fundo, atravessámos pontes suspensas em Adventureland, perdemos a noção das horas entre Fantasyland e Discoveryland, andámos no carrossel e nos carrinhos de Autopia e ainda assistimos ao espetáculo de acrobacias no Walt Disney Studios, fechando a viagem com um sorriso de orelha a orelha.'
    ],
    placesTitle: 'Zonas e locais a visitar em Paris e na Disney',
    places: [
      'Montmartre, Sacré-Cœur e Moulin Rouge · Escadarias, vista panorâmica de Paris e passagens cobertas',
      'Museu do Louvre e Pont des Arts · A Pirâmide ao entardecer e passeio junto ao Rio Sena',
      'Torre Eiffel, Champ de Mars e Ponte Alexandre III · Os postais clássicos da cidade',
      'Arco do Triunfo, Place de la Concorde e Campos Elísios · Avenidas icónicas, ainda mais bonitas à noite',
      'Jardins do Luxemburgo e Catedral de Notre-Dame · Fonte Médici e coração histórico de Paris',
      'Disneyland Paris e Walt Disney Studios · Main Street, Castelo, Fantasyland, Discoveryland e Tower of Terror'
    ],
    images: [
      {
        src: '../assets/img/viagens/paris-disney/01-torre-eiffel-champ-de-mars.webp',
        thumb: '../assets/img/viagens/paris-disney/01-torre-eiffel-champ-de-mars-480.webp',
        alt: 'A Torre Eiffel vista desde os jardins do Champ de Mars sob céu azul em Paris',
        caption: 'Torre Eiffel · O clássico que nunca deixa de impressionar visto do Champ de Mars.'
      },
      {
        src: '../assets/img/viagens/paris-disney/02-sacre-coeur-montmartre.webp',
        alt: 'Basílica de Sacré-Cœur no topo da colina de Montmartre em Paris',
        caption: 'Montmartre · A Basílica de Sacré-Cœur lá no alto da colina.'
      },
      {
        src: '../assets/img/viagens/paris-disney/03-sacre-coeur-nos-dois.webp',
        alt: 'O Délcio e a Miriam a sorrir nas escadarias de Montmartre com Sacré-Cœur atrás',
        caption: 'Montmartre · A subir as escadarias com a basílica atrás de nós.'
      },
      {
        src: '../assets/img/viagens/paris-disney/04-moulin-rouge.webp',
        alt: 'O Délcio e a Miriam em frente ao famoso moinho vermelho do Moulin Rouge',
        caption: 'Moulin Rouge · Paragem obrigatória em frente ao moinho mais famoso de Paris.'
      },
      {
        src: '../assets/img/viagens/paris-disney/05-passagens-cobertas.webp',
        alt: 'Galerias e passagens cobertas históricas de Paris com teto de vidro',
        caption: 'Passagens cobertas · Pequenos recantos cheios de charme fora das avenidas principais.'
      },
      {
        src: '../assets/img/viagens/paris-disney/06-louvre-piramide.webp',
        alt: 'Pirâmide de vidro no pátio do Museu do Louvre ao cair da tarde',
        caption: 'Museu do Louvre · A Pirâmide e o pátio com a luz do fim de tarde.'
      },
      {
        src: '../assets/img/viagens/paris-disney/07-louvre-nos-dois.webp',
        alt: 'O Délcio e a Miriam no pátio do Louvre com a Pirâmide de vidro ao fundo',
        caption: 'Museu do Louvre · Boa disposição no pátio do museu.'
      },
      {
        src: '../assets/img/viagens/paris-disney/08-pont-des-arts-sena.webp',
        alt: 'Pont des Arts sobre o Rio Sena ao anoitecer com as luzes acesas',
        caption: 'Rio Sena · Atravessar a Pont des Arts ao cair da noite.'
      },
      {
        src: '../assets/img/viagens/paris-disney/09-torre-eiffel-estrutura.webp',
        alt: 'Vista de baixo para cima da estrutura metálica da Torre Eiffel',
        caption: 'Torre Eiffel · Vista lá para cima mesmo por baixo da estrutura de ferro.'
      },
      {
        src: '../assets/img/viagens/paris-disney/10-arco-triunfo-sena.webp',
        alt: 'Arco do Triunfo e vista da Ponte Alexandre III sobre o Rio Sena com a Torre Eiffel ao fundo',
        caption: 'Arco do Triunfo e Ponte Alexandre III · A percorrer os grandes ícones de Paris a pé.'
      },
      {
        src: '../assets/img/viagens/paris-disney/11-jardins-luxemburgo.webp',
        alt: 'O Délcio e a Miriam junto à Fonte Médici nos Jardins do Luxemburgo',
        caption: 'Jardins do Luxemburgo · Pausa tranquila junto à Fonte Médici.'
      },
      {
        src: '../assets/img/viagens/paris-disney/12-notre-dame.webp',
        alt: 'Fachada e nave interior gótica da Catedral de Notre-Dame de Paris',
        caption: 'Notre-Dame · A fachada histórica e a grandeza lá dentro.'
      },
      {
        src: '../assets/img/viagens/paris-disney/13-paris-a-noite.webp',
        alt: 'Fonte iluminada da Place de la Concorde e Avenida dos Campos Elísios à noite',
        caption: 'Paris à noite · Place de la Concorde e Campos Elísios iluminados.'
      },
      {
        src: '../assets/img/viagens/paris-disney/14-disneyland-entrada.webp',
        alt: 'O Délcio e a Miriam a sorrir à entrada da Disneyland Paris em frente ao Disneyland Hotel',
        caption: 'Disneyland Paris · Chegada ao parque prontos para um dia inteiro de magia.'
      },
      {
        src: '../assets/img/viagens/paris-disney/15-disneyland-main-street.webp',
        alt: 'Main Street USA na Disneyland Paris com o Castelo da Bela Adormecida ao fundo',
        caption: 'Disneyland Paris · Main Street com o castelo lá ao fundo.'
      },
      {
        src: '../assets/img/viagens/paris-disney/16-disneyland-adventureland.webp',
        alt: 'A Miriam na ponte suspensa e o Galeão dos Piratas em Adventureland na Disneyland Paris',
        caption: 'Disneyland Paris · Pontes suspensas e aventuras de piratas em Adventureland.'
      },
      {
        src: '../assets/img/viagens/paris-disney/17-disneyland-fantasyland.webp',
        alt: 'A Miriam a brincar nas cartas e no chapéu do Chapeleiro Louco no labirinto de Alice em Fantasyland',
        caption: 'Fantasyland · Diversão garantida no labirinto de Alice no País das Maravilhas.'
      },
      {
        src: '../assets/img/viagens/paris-disney/18-disneyland-castelo-carrossel.webp',
        alt: 'Vista da varanda do Castelo da Bela Adormecida sobre Fantasyland e a Miriam no carrossel',
        caption: 'Fantasyland · A vista lá de cima do castelo e uma volta obrigatória no carrossel.'
      },
      {
        src: '../assets/img/viagens/paris-disney/19-disneyland-autopia.webp',
        alt: 'O Délcio e a Miriam a conduzir um carro colorido na atração Autopia em Discoveryland',
        caption: 'Discoveryland · Ao volante no Autopia a rir o caminho todo.'
      },
      {
        src: '../assets/img/viagens/paris-disney/20-walt-disney-studios.webp',
        alt: 'Hollywood Tower Hotel e o Faísca McQueen no espetáculo de acrobacias do Walt Disney Studios',
        caption: 'Walt Disney Studios · A Tower of Terror e o Faísca McQueen em ação.'
      }
    ]
  },
  {
    id: 'tunisia-rumo-a-dakar',
    title: 'Tunísia rumo a Dakar',
    country: 'Tunísia · Argélia',
    coords: [33.85, 8.15],
    route: [
      [36.8065, 10.1815],
      [36.4000, 10.6167],
      [35.8256, 10.6369],
      [35.2964, 10.7069],
      [34.7406, 10.7603],
      [33.8815, 10.0982],
      [33.5444, 9.9714],
      [33.4663, 9.0203],
      [33.7000, 8.4333],
      [33.9197, 8.1335],
      [33.9936, 7.8428],
      [33.8731, 7.8777],
      [33.7333, 7.6000],
      [33.7192, 7.5308],
      [33.5167, 6.9500],
      [33.3683, 6.8674],
      [33.4912, 6.7967],
      [33.1944, 6.0914],
      [33.1053, 6.0580],
      [33.0167, 6.0167],
      [32.9481, 5.9789],
      [32.6134, 5.5125],
      [32.1400, 5.3081],
      [31.9493, 5.3250],
      [31.6804, 6.0729]
    ],
    stops: [
      'Túnis',
      'Hammamet',
      'Sousse',
      'El Jem',
      'Sfax',
      'Gabès',
      'Matmata',
      'Douz',
      'Chott el Djerid',
      'Tozeur',
      'Ong Jemel',
      'Nefta',
      'Hazoua',
      'Taleb Larbi',
      'Debila',
      'El Oued',
      'Guemar',
      'Megarine',
      'Touggourt',
      'Témacine',
      'Blidet Amor',
      'El Hadjira',
      'Ngoussa',
      'Ouargla',
      'Hassi Messaoud'
    ],
    summary: 'Uma aventura com um objetivo grande: ligar a Tunísia a Dakar pelo Sara. Por motivos pessoais ficou a meio caminho, mas a promessa mantém-se de pé para um dia a concluir.',
    story: [
      'Partimos de Túnis com um sonho ambicioso pela frente: atravessar o norte de África com destino a Dakar. Descemos primeiro pela costa por Hammamet, Sousse, El Jem, Sfax e Gabès, onde ainda trocámos a areia da praia, os barcos e os dromedários à beira-mar pelas primeiras estradas áridas do sul tunisino.',
      'Em Matmata entrámos no universo das aldeias berberes e das casas trogloditas escavadas na própria rocha, como o Hotel Les Berbères. Seguimos depois para Douz, a porta do Sara, onde vestimos o turbante vermelho para enfrentar o sol e o vento entre dromedários e dunas de areia fina.',
      'Atravessámos a planície infinita de sal de Chott el Djerid ao nascer do sol, passeámos de charrete pelos palmeirais cheios de tâmaras de Tozeur e lançámo-nos em 4x4 pelas pistas de Ong Jemel até aos antigos cenários de Star Wars no meio das dunas. Depois de Nefta cruzámos para a Argélia por Hazoua e Taleb Larbi, descendo por El Oued, Touggourt e Ouargla até à zona de Hassi Messaoud.',
      'Por motivos pessoais não conseguimos levar esta viagem até ao fim, até Dakar. Ainda assim, cada quilómetro feito deixou marca para a vida e uma certeza que guardamos connosco: esta é uma história em aberto que um dia vamos voltar para terminar.'
    ],
    placesTitle: 'Zonas e locais a visitar neste percurso',
    places: [
      'Túnis, Hammamet e Sousse · Costa mediterrânica, praias e barcos tradicionais antes de rumar a sul',
      'Matmata · Casas trogloditas berberes escavadas na rocha e Hotel Les Berbères',
      'Douz · A porta do Sara, dunas douradas e passeios entre dromedários',
      'Chott el Djerid · O grande lago salgado ao nascer do sol e o icónico barco no meio do sal',
      'Tozeur, Ong Jemel e Nefta · Oásis de palmeiras, pistas em 4x4 e antigos cenários de Star Wars',
      'El Oued, Touggourt, Ouargla e Hassi Messaoud · A entrada profunda no Sara argelino'
    ],
    images: [
      {
        src: '../assets/img/viagens/tunisia-dakar/01-chott-el-djerid-barco.webp',
        thumb: '../assets/img/viagens/tunisia-dakar/01-chott-el-djerid-barco-480.webp',
        alt: 'Barco de madeira com a bandeira da Tunísia no meio do lago salgado ao amanhecer',
        caption: 'No lago salgado · O barco com a bandeira da Tunísia ao nascer do sol.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/02-praia-dromedarios-barco.webp',
        alt: 'Dromedários na praia de areia branca e barco tradicional na costa da Tunísia',
        caption: 'Costa tunisina · Antes de entrar no deserto, o contraste do mar e dos dromedários na praia.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/03-estrada-4x4-vilas.webp',
        alt: 'Jipe 4x4 na estrada e rua movimentada numa vila pelo caminho',
        caption: 'Na estrada · O 4x4 pronto para os quilómetros e a vida animada das vilas.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/04-oasis-palmeiras-charrete.webp',
        alt: 'Passeio de charrete sob um arco num oásis e cacho de tâmaras nas palmeiras',
        caption: 'Oásis · Sombra das palmeiras, passeio de charrete e tâmaras frescas.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/05-chott-el-djerid-sal.webp',
        alt: 'Planície branca de sal e água no lago salgado do deserto',
        caption: 'Lago salgado · Uma planície de sal que parece não ter fim.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/06-pistas-sara-4x4.webp',
        alt: 'Jipes 4x4 a levantar poeira nas pistas de terra batida do Sara',
        caption: 'Pistas do Sara · Poeira no retrovisor e horizonte livre à nossa frente.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/07-miriam-horizonte-deserto.webp',
        alt: 'A Miriam a fotografar a imensidão plana do deserto do Sara',
        caption: 'No deserto · A tentar guardar em fotografia uma imensidão que não cabe no ecrã.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/08-dunas-entardecer-sara.webp',
        alt: 'Sol baixo no horizonte sobre trilhos na areia do deserto',
        caption: 'Entardecer no Sara · A luz quente a baixar sobre as pistas de areia.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/09-miradouro-deserto-jipes.webp',
        alt: 'Vista do alto de uma falésia sobre os jipes estacionados no meio do deserto ao pôr do sol',
        caption: 'Fim de tarde · Vista lá de cima sobre a caravana de 4x4 no meio do nada.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/10-star-wars-deserto.webp',
        alt: 'Antigos cenários de Star Wars nas dunas e pequeno café improvisado Cofee Star Wars no deserto',
        caption: 'No meio das dunas · Cenários de cinema e um café improvável no coração do deserto.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/11-jipe-topo-duna.webp',
        alt: 'Jipe 4x4 no topo de uma duna enorme de areia fina sob céu claro',
        caption: 'Dunas · O 4x4 lá em cima na crista da areia.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/12-amanhecer-lago-salgado.webp',
        alt: 'Nascer do sol laranja e dourado sobre a crosta de sal do deserto',
        caption: 'Amanhecer · O sol a nascer devagar sobre a planície de sal.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/13-dromedarios-sara.webp',
        alt: 'Dromedários brancos e castanhos descansando na areia dourada do Sara',
        caption: 'Companheiros do deserto · Dromedários à espera na areia dourada.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/14-turbante-silhueta-duna.webp',
        alt: 'O Délcio de turbante vermelho nas dunas e silhueta no topo de uma duna sob o sol',
        caption: 'Sara · De turbante vermelho pronto para o sol e o vento das dunas.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/15-mesquita-montanhas-deserto.webp',
        alt: 'Mesquita isolada junto à estrada e montanhas áridas no horizonte',
        caption: 'Pelo caminho · Pequenas mesquitas e serras áridas ao longo da estrada.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/16-aldeias-berberes-montanhas.webp',
        alt: 'Montanhas áridas com terraços antigos nas encostas do sul',
        caption: 'Terras berberes · Encostas secas e paisagens que mudam a cada quilómetro.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/17-hotel-berberes-matmata.webp',
        alt: 'Entrada branca do Hotel Les Berbères e interior de uma casa troglodita com tear tradicional',
        caption: 'Casas berberes · Entrada do Hotel Les Berbères e o interior fresco escavado na terra.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/18-casas-trogloditas-matmata.webp',
        alt: 'Fachadas de casas trogloditas escavadas na rocha com arcos brancos',
        caption: 'Aldeias trogloditas · Casas escavadas na própria rocha para resistir ao calor.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/19-porta-azul-rocha.webp',
        alt: 'Porta de madeira azul encravada numa parede rústica de barro e pedra',
        caption: 'Detalhes · Uma porta azul que se destaca no meio dos tons de terra.'
      },
      {
        src: '../assets/img/viagens/tunisia-dakar/20-vida-local-tunisia.webp',
        alt: 'Homens a arranjar motorizadas na oficina de rua e viela tranquila numa vila local',
        caption: 'Vida local · Retratos autênticos das ruas e das pessoas que encontrámos.'
      }
    ]
  },
  {
    id: 'de-obidos-a-veneza',
    title: 'De Óbidos a Veneza',
    country: 'Portugal · Espanha · França · Itália',
    coords: [45.4408, 12.3155],
    route: [
      [39.3606, -9.1567],
      [40.4168, -3.7038],
      [41.3874, 2.1686],
      [43.6108, 3.8767],
      [43.2965, 5.3698],
      [43.7102, 7.2620],
      [44.4056, 8.9463],
      [44.8015, 10.3279],
      [44.4949, 11.3426],
      [45.4408, 12.3155],
      [45.6983, 9.6773],
      [43.6047, 1.4442],
      [39.8628, -4.0273],
      [38.8794, -6.9707],
      [39.3606, -9.1567]
    ],
    stops: [
      'Óbidos',
      'Madrid',
      'Barcelona',
      'Montpellier',
      'Marselha',
      'Nice',
      'Génova',
      'Parma',
      'Bolonha',
      'Veneza',
      'Bérgamo',
      'Toulouse',
      'Toledo',
      'Badajoz',
      'Óbidos'
    ],
    summary: 'Uma grande roadtrip por quatro países até Veneza: de Madrid e Barcelona pela Côte d\'Azur até ao norte de Itália, regressando por Bérgamo, Toulouse e Toledo.',
    story: [
      'Saímos de casa com um grande objetivo na cabeça: atravessar Espanha e o sul de França até chegar a Veneza. A primeira grande paragem foi Madrid, onde passeámos pela Plaza Mayor, pelos jardins do Palácio Real e provámos tapas pelo centro histórico antes de seguir viagem até Barcelona.',
      'Em Barcelona perdemos a noção das horas entre a Sagrada Família, a Casa Batlló, o Park Güell, as bancas coloridas de La Boqueria e a vista aberta de Montjuïc sobre a cidade. De lá continuámos pelo Mediterrâneo através de Montpellier, Marselha e Nice até cruzar a fronteira para Itália por Génova, Parma e Bolonha.',
      'Chegar a Veneza foi o ponto alto da viagem. Atravessar a Ponte de Rialto, ver os barcos deslizar pelo Grande Canal, caminhar com a Praça e o Campanário de São Marcos como pano de fundo e perdermo-nos nas ruelas estreitas e pontes calmas da cidade fez valer cada quilómetro na estrada.',
      'No regresso para casa ainda passámos por Bérgamo, atravessámos o sul de França por Toulouse e fechámos a volta por Espanha através de Toledo e Badajoz até chegar de novo a Óbidos, com quatro países percorridos e a cabeça cheia de memórias.'
    ],
    placesTitle: 'Zonas e locais a visitar de Óbidos a Veneza',
    places: [
      'Madrid · Plaza Mayor, Palácio Real, jardins e tapas no centro histórico',
      'Barcelona · Sagrada Família, Casa Batlló, Park Güell, La Boqueria e Montjuïc',
      'Montpellier, Marselha e Nice · Travessia pela costa sul de França e Côte d\'Azur',
      'Génova, Parma e Bolonha · Entrada pelo norte de Itália entre história e boa mesa',
      'Veneza · Ponte de Rialto, Grande Canal, Praça de São Marcos, San Giorgio Maggiore e ruelas típicas',
      'Bérgamo, Toulouse, Toledo e Badajoz · Regresso pelo interior de França e Espanha até Óbidos'
    ],
    images: [
      {
        src: '../assets/img/viagens/veneza/01-veneza-ponte-rialto.webp',
        thumb: '../assets/img/viagens/veneza/01-veneza-ponte-rialto-480.webp',
        alt: 'A icónica Ponte de Rialto sobre o Grande Canal de Veneza sob céu azul',
        caption: 'Veneza · A Ponte de Rialto sobre o Grande Canal, o grande destino desta viagem.'
      },
      {
        src: '../assets/img/viagens/veneza/02-madrid-nos-dois.webp',
        alt: 'O Délcio e a Miriam a sorrir ao sol nos jardins de Madrid',
        caption: 'Madrid · Primeira grande paragem da roadtrip, com sol e boa disposição.'
      },
      {
        src: '../assets/img/viagens/veneza/03-madrid-palacio-real.webp',
        alt: 'Fachada do Palácio Real de Madrid vista a partir dos jardins',
        caption: 'Madrid · Passeio tranquilo pelos jardins junto ao Palácio Real.'
      },
      {
        src: '../assets/img/viagens/veneza/04-madrid-plaza-mayor.webp',
        alt: 'Casa de la Panadería na Plaza Mayor de Madrid sob céu azul',
        caption: 'Madrid · A emblemática Plaza Mayor e as suas fachadas pintadas.'
      },
      {
        src: '../assets/img/viagens/veneza/05-madrid-centro-tapas.webp',
        alt: 'Arquitetura histórica no centro de Madrid e prato de banderillas e tapas',
        caption: 'Madrid · Entre ruas cheias de vida e paragens obrigatórias para tapas.'
      },
      {
        src: '../assets/img/viagens/veneza/06-barcelona-sagrada-familia.webp',
        alt: 'Torres e detalhes esculpidos na fachada da Basílica da Sagrada Família em Barcelona',
        caption: 'Barcelona · A Sagrada Família impressiona tanto vista ao longe como ao detalhe.'
      },
      {
        src: '../assets/img/viagens/veneza/07-barcelona-boqueria.webp',
        alt: 'Movimento no Mercado de La Boqueria e bancas coloridas de doces e frutos secos',
        caption: 'Barcelona · Cores, movimento e sabores no Mercado de La Boqueria.'
      },
      {
        src: '../assets/img/viagens/veneza/08-barcelona-gaudi.webp',
        alt: 'Casa de conto de fadas à entrada do Park Güell e fachada colorida da Casa Batlló',
        caption: 'Barcelona · O universo inconfundível de Gaudí no Park Güell e na Casa Batlló.'
      },
      {
        src: '../assets/img/viagens/veneza/09-barcelona-montjuic-vista.webp',
        alt: 'Vista panorâmica desde Montjuïc sobre as fontes e a Plaça d\'Espanya em Barcelona',
        caption: 'Barcelona · Vista aberta de Montjuïc sobre toda a cidade.'
      },
      {
        src: '../assets/img/viagens/veneza/10-barcelona-mnac.webp',
        alt: 'Palácio Nacional de Montjuïc visto desde a avenida de acesso',
        caption: 'Barcelona · O imponente Palácio Nacional no alto de Montjuïc.'
      },
      {
        src: '../assets/img/viagens/veneza/11-veneza-miriam-sao-marcos.webp',
        alt: 'A Miriam a sorrir em Veneza com o Campanário de São Marcos e o Palácio Ducal ao fundo',
        caption: 'Veneza · A chegar à lagoa com a Praça de São Marcos mesmo ali atrás.'
      },
      {
        src: '../assets/img/viagens/veneza/12-veneza-canais-barcos.webp',
        alt: 'Canal veneziano ladeado por edifícios coloridos e barcos atracados',
        caption: 'Veneza · Barcos, pontes e fachadas cheias de cor em cada canal.'
      },
      {
        src: '../assets/img/viagens/veneza/13-veneza-ponte-canal.webp',
        alt: 'Ponte de pedra sobre um canal tranquilo de Veneza com fachadas antigas',
        caption: 'Veneza · Os canais mais sossegados longe da confusão principal.'
      },
      {
        src: '../assets/img/viagens/veneza/14-veneza-san-giorgio.webp',
        alt: 'Ilha e igreja de San Giorgio Maggiore vistas através da lagoa de Veneza',
        caption: 'Veneza · A silhueta da Ilha de San Giorgio Maggiore sobre a lagoa.'
      },
      {
        src: '../assets/img/viagens/veneza/15-veneza-palacios-canal.webp',
        alt: 'Palácios históricos venezianos alinhados à beira do Grande Canal',
        caption: 'Veneza · Palácios centenários debruçados sobre a água.'
      },
      {
        src: '../assets/img/viagens/veneza/16-veneza-grande-canal.webp',
        alt: 'Vista panorâmica do Grande Canal de Veneza cheio de barcos a partir da Ponte de Rialto',
        caption: 'Veneza · O movimento constante do Grande Canal visto de cima.'
      },
      {
        src: '../assets/img/viagens/veneza/17-veneza-igreja-torre.webp',
        alt: 'Interior de igreja histórica veneziana e torre sineira numa praça soalheira',
        caption: 'Veneza · Igrejas cheias de história e praças calmas a cada esquina.'
      },
      {
        src: '../assets/img/viagens/veneza/18-veneza-ruelas-mercado.webp',
        alt: 'Movimento das bancas junto a Rialto e viela estreita tradicional de Veneza',
        caption: 'Veneza · O melhor programa na cidade é mesmo perder-se pelas ruelas.'
      }
    ]
  }
];
