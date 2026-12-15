const menu = document.querySelector('#menu');

const lists = [
  { name: 'りんご', img: 'apple.jpg', price: 480 },
  { name: 'いちじく', img: 'fig.jpg', price: 620 },
  { name: 'レモン', img: 'lemon.jpg', price: 520 },
  { name: 'ライム', img: 'lime.jpg', price: 500 },
  { name: 'マンゴー', img: 'mango.jpg', price: 680 },
  { name: 'いちご', img: 'strawberry.jpg', price: 580 }
];

for (let i = 0; i < lists.length; i++) {
  const { name, img, price } = lists[i];
  const content = `<div><img src="images/${img}" alt="${name}"><h2>${name}</h2><p>${price}円</p></div>`;
  menu.insertAdjacentHTML('beforeend', content);
}