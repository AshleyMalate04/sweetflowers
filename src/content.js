export const links = {
  instagram: 'https://www.instagram.com/sweetflowersmaputo/',
  facebook: 'https://www.facebook.com/sweetflowersmz/',
  tiktok: 'https://www.tiktok.com/@sweet.flowers.map',
  whatsapp: 'https://wa.me/258827873177',
  telephone: '+258 82 787 3177',
};

export const collections = [
  { id: 'bouquets', name: 'Bouquets', option: 'Bouquets & arranjos' },
  { id: 'cestas', name: 'Cestas & cafés', option: 'Cestas & pequenos-almoços' },
  { id: 'mimos', name: 'Mimos', option: 'Mimos personalizados' },
  { id: 'nupcias', name: 'Núpcias', option: 'Núpcias & decoração romântica' },
];

export const pieces = [
  { id: 'rosas-rubras', type: 'bouquets', title: 'Rosas Rubras', detail: 'Rosas vermelhas com uma delicada moldura de flores brancas.', alt: 'Bouquet redondo de rosas vermelhas com flores brancas e um cartão' },
  { id: 'cesta-gourmet', type: 'cestas', title: 'Manhã Especial', detail: 'Uma caixa gourmet para começar o dia com uma surpresa.', alt: 'Caixa gourmet da Sweet Flowers com laço azul' },
  { id: 'flores-de-noiva', type: 'nupcias', title: 'Sim, para Sempre', detail: 'Flores brancas e folhagem delicada para levar nas mãos.', alt: 'Noiva com um bouquet de flores brancas' },
  { id: 'arranjo-assinatura', type: 'bouquets', title: 'Entre Pétalas', detail: 'Flores rosa e marfim, num arranjo suave com laço de fita.', alt: 'Arranjo de flores cor-de-rosa e brancas em caixa clara' },
  { id: 'tulipas', type: 'bouquets', title: 'Luz de Marfim', detail: 'Tulipas claras com hastes à vista num vaso de vidro.', alt: 'Tulipas brancas num vaso de vidro' },
  { id: 'cesta-celebracao', type: 'cestas', title: 'Brinde de Celebração', detail: 'Uma cesta de presentes com balões para assinalar o dia.', alt: 'Cesta de ofertas com bebidas, chocolates e balões pretos' },
  { id: 'mimo-literario', type: 'mimos', title: 'Flores & Histórias', detail: 'Um livro e um arranjo floral numa só surpresa.', alt: 'Livro com capa vermelha rodeado de flores e fita rosa' },
  { id: 'folhas-de-capulana', type: 'mimos', title: 'Flores & Capulana', detail: 'Arranjos com tecido estampado e um toque moçambicano.', alt: 'Mulher com lenço verde junto a três arranjos em recipientes de capulana' },
  { id: 'casamento', type: 'nupcias', title: 'À Medida do Sim', detail: 'Bouquets e detalhes florais pensados para a cerimónia.', alt: 'Casal numa cerimónia com um bouquet de rosas vermelhas' },
];

export const moments = [
  { image: 'nikkah', title: 'Nikkah & núpcias', alt: 'Mãos com henna sobre um bouquet de rosas vermelhas durante um Nikkah', type: 'nupcias' },
  { image: 'graduacao', title: 'Defesas & graduações', alt: 'Finalista com toga e um ramo de rosas', type: 'bouquets' },
  { image: 'aniversario', title: 'Aniversários', alt: 'Mulher vestida de rosa ao lado de um grande arranjo floral', type: 'bouquets' },
  { image: 'mimo-literario', title: 'Para quem lê', alt: 'Livro com capa vermelha rodeado de flores e fita rosa', type: 'mimos' },
  { image: 'bouquet-solar', title: 'Só porque sim', alt: 'Pessoa a receber um grande bouquet de flores coloridas', type: 'bouquets' },
  { image: 'folhas-de-capulana', title: 'Gestos com identidade', alt: 'Mulher com lenço verde junto a três arranjos com capulana', type: 'mimos' },
];

export const questions = [
  {
    title: 'Onde fazem entregas?',
    answer: 'Fazemos entregas em Maputo e Matola. Ao fazer o pedido, indique o bairro e uma referência. A equipa confirma o horário e o valor da entrega pelo WhatsApp.',
  },
  {
    title: 'Posso personalizar o meu pedido?',
    answer: 'Sim. Conte-nos a ocasião, as cores de que gosta e o que gostaria de incluir. A composição depende das flores disponíveis, e pode acrescentar uma dedicatória.',
  },
  {
    title: 'Com quanto tempo devo encomendar?',
    answer: 'Para criações personalizadas, núpcias e datas especiais, recomendamos falar connosco com antecedência. A equipa confirma a disponibilidade para a data pretendida.',
  },
  {
    title: 'Como confirmo o preço e a encomenda?',
    answer: 'Use a opção «Saber o preço» para pedir uma cotação. A equipa confirma os valores, a disponibilidade e os detalhes do pedido consigo pelo WhatsApp.',
  },
];

export const photo = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`;
