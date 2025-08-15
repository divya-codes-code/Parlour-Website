const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.navlist');

hamburger.onclick = () => {
    navList.classList.toggle('active');
};

const buttons = document.querySelectorAll('.product-card button, .buy-btn');

buttons.forEach(btn => {
    btn.onclick = () => {
        alert('Item added to cart!');
    };
});
