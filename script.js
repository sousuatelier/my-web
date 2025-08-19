// 商品占位数据
const products = [
  {id:1, name:'旗袍 1', price:100, category:'旗袍', desc:'描述占位', img:'https://via.placeholder.com/300x400'},
  {id:2, name:'旗袍 2', price:120, category:'旗袍', desc:'描述占位', img:'https://via.placeholder.com/300x400'},
  {id:3, name:'旗袍 3', price:110, category:'旗袍', desc:'描述占位', img:'https://via.placeholder.com/300x400'},
  {id:4, name:'旗袍 4', price:130, category:'旗袍', desc:'描述占位', img:'https://via.placeholder.com/300x400'},
  {id:5, name:'旗袍 5', price:140, category:'旗袍', desc:'描述占位', img:'https://via.placeholder.com/300x400'},
  {id:6, name:'旗袍 6', price:150, category:'旗袍', desc:'描述占位', img:'https://via.placeholder.com/300x400'},
  {id:7, name:'外套 1', price:200, category:'外套', desc:'描述占位', img:'https://via.placeholder.com/300x400'},
  {id:8, name:'外套 2', price:220, category:'外套', desc:'描述占位', img:'https://via.placeholder.com/300x400'},
];

// 动态生成商品卡
const productGrid = document.getElementById('product-grid');
products.forEach(prod => {
  const card = document.createElement('div');
  card.classList.add('product-card');
  card.innerHTML = `
    < img src="${prod.img}" alt="${prod.name}">
    <h3>${prod.name}</h3>
    <p>${prod.desc}</p >
    <p>$${prod.price}</p >
    <button data-id="${prod.id}">加入购物车</button>
  `;
  productGrid.appendChild(card);
});

// 简单轮播占位
const carousel = document.querySelector('.vertical-carousel');
let isDown = false;
let startX;
let scrollLeft;

carousel.addEventListener('mousedown', (e) => {
  isDown = true;
  startX = e.pageX - carousel.offsetLeft;
  scrollLeft = carousel.scrollLeft;
});
carousel.addEventListener('mouseleave', () => isDown = false);
carousel.addEventListener('mouseup', () => isDown = false);
carousel.addEventListener('mousemove', (e) => {
  if(!isDown) return;
  e.preventDefault();
  const x = e.pageX - carousel.offsetLeft;
  const walk = (x - startX) * 3;
  carousel.scrollLeft = scrollLeft - walk;
});

// 按钮点击占位
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('功能占位，可后续