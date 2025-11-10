// Modal gallery
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const closeBtn = document.querySelector('.close');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    modal.style.display = 'flex';
    modalImg.src = item.querySelector('img').src;
    modalTitle.textContent = item.dataset.title;
    modalDesc.textContent = item.dataset.description;
  });
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target == modal) modal.style.display = 'none';
});

// Workshop demo
const demoBox = document.getElementById('demoBox');
const colorBtn = document.getElementById('colorBtn');

colorBtn.addEventListener('click', () => {
  const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
  demoBox.style.backgroundColor = randomColor;
});

 const d = new Date();
let year = d.getFullYear();
document.getElementById("year").innerHTML = year;