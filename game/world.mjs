export const characters = [
  ['juju', 'Juju', 'Psicóloga criativa, adora desenhar, tatuagem, cachorros e modelar corações de argila.', '25/01/1991'],
  ['vicente', 'Vicente', 'Artista e restaurador do Cariri, é minucioso, adora uma boa história e uma cerveja.', '26/01/1984'],
  ['joaquim', 'Joaquim (Joa)', 'Farmacêutico carismático e cheio de energia. Gosta de desafios, anime e Libras.', '19/02/1990'],
  ['ju', 'Ju', 'Farmacêutica romântica, fã de brega, abraços e dos seus quatro bulldogs.', '08/04/1986'],
  ['gabriel', 'Gabriel (Gabis)', 'Psicólogo irreverente e sarcástico, gosta de livros, cartas e memes da Patixa Teló.', '08/04/1990'],
  ['thales', 'Thales', 'Designer gráfico baiano, brincalhão e apaixonado por artes.', '16/05/1994'],
  ['alan', 'Alan', 'Farmacêutico animado, fã de viagens, happy hours, Taylor Swift e Pokémon.', '20/05/1990'],
  ['ph', 'PH', 'Comunicativo e irreverente, gosta de natureza, viagens, cerveja, artes e temas nerds.', '05/06/1985'],
  ['jana', 'Janaína (Jana)', 'Trabalha com radiologia e radioterapia e gosta de viagens e maquiagem.', '01/07/1993'],
  ['airton', 'Airton', 'Juiz que gosta de conversar sobre os mais variados assuntos.', '03/11/1970'],
  ['manu', 'Manu', 'Psicóloga sarcástica que ama gatos, viagens, karaokê e funk.', '06/11/1990'],
  ['genis', 'Genilson (Genis)', 'Farmacêutico competitivo, gosta de esportes, aventuras, viagens e lembrancinhas.', '01/12/1991'],
  ['lucas', 'Lucas', 'Advogado de Porto Velho, coleciona camisas de futebol e gosta de aquarismo.', '27/12/1997']
];

// As paradas seguem a ordem dos aniversários, com PH no trecho final.
export const mapStops = [
  {id:'juju', facade:'juju-calcada', world:'Coração de argila', description:'Uma peça de argila em forma de coração espera por você.'},
  {id:'vicente', facade:'vicente-calcada', world:'O olho do restaurador', description:'Um azulejo recém-restaurado precisa de um olhar atento.'},
  {id:'joaquim', facade:'joaquim-calcada', world:'Treino do pergaminho', description:'Observe uma sequência de símbolos e encare o desafio.'},
  {id:'ju', facade:'ju-calcada', world:'Código do recado', description:'Decifre um recado digitado às pressas.'},
  {id:'gabriel', world:'A carta da Patixa', description:'Patixa dá as boas-vindas à casa de cartas.'},
  {id:'thales', world:'O cartaz secreto', description:'Uma pista em Libras revela um cartaz.'},
  {id:'alan', world:'Radar de pretendentes', description:'Entre no palco e investigue as pistas do radar.'},
  {id:'jana', world:'Nécessaire de viagem', description:'Prepare uma nécessaire para a próxima viagem.'},
  {id:'airton', world:'Tribunal do Boteco', description:'Examine as provas de um caso misterioso no tribunal do boteco.'},
  {id:'manu', world:'Qual é o funk?', description:'Descubra qual é a música pelas pistas visuais.'},
  {id:'genis', world:'Subida no Peru', description:'Encare uma aventura pela Montanha Colorida.'},
  {id:'lucas', world:'De quem é esse escudo?', description:'Combine escudos e camisas de futebol.'},
  {id:'ph', world:'Catálogo de espécies', description:'Explore a natureza e descubra novas espécies.'}
];

export const facadeDoors = {
  juju: [.402, .49, .206, .49, 'ajar', '#2e786a'],
  vicente: [.671, .548, .196, .435, 'ajar', '#3d6f5d'],
  joaquim: [.613, .676, .163, .309, 'closed', '#493f45'],
  ju: [.630, .514, .198, .474, 'closed', '#3b3150'],
  gabriel: [.416, .686, .164, .3, 'closed', '#4c2639'],
  thales: [.413, .523, .169, .457, 'closed', '#754c38'],
  alan: [.426, .723, .152, .264, 'closed', '#4b1c3d'],
  jana: [.414, .668, .165, .314, 'closed', '#254840'],
  airton: [.374, .514, .252, .464, 'ajar', '#563926'],
  manu: [.397, .664, .195, .315, 'closed', '#47224a'],
  genis: [.414, .605, .193, .378, 'ajar', '#4d3427'],
  lucas: [.434, .723, .138, .268, 'closed', '#243d58'],
  ph: [.425, .735, .151, .244, 'closed', '#354330']
};
export const windowDogs = {
  juju: [
    ['cao-branca', 'Cadela branca na janela esquerda', 21, 79],
    ['janja', 'Janja sentada com uma pata apoiada na janela direita', 81, 79,
      'assets/npcs/juju-family/dogs/janja-sentada-banco.webp']
  ],
  vicente: [['cao-preto', 'Cão preto na janela da oficina', 41, 79]]
};
