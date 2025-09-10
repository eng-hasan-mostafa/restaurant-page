import './styles.css';
import pageInitialize from './page-initialize.js';
import homeLoad from './home-load.js';
import menuLoad from './menu-load.js';
import aboutLoad from './about-load.js';

const homeBtn = document.querySelector('.home-btn');
homeBtn.addEventListener('click',(e)=>{
    pageInitialize()
    e.target.classList.add('selected-tab');
    homeLoad();
});

const menuBtn = document.querySelector('.menu-btn');
menuBtn.addEventListener('click',(e)=>{
    pageInitialize()
    e.target.classList.add('selected-tab');
    menuLoad();
});

const aboutBtn = document.querySelector('.about-btn');
aboutBtn.addEventListener('click',(e)=>{
    pageInitialize()
    e.target.classList.add('selected-tab');
    aboutLoad();
});

homeBtn.classList.add('selected-tab');
homeLoad();