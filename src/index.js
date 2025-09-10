import './styles.css';
import homeLoad from './home-load.js';
import menuLoad from './menu-load.js';

const homeBtn = document.querySelector('.home-btn');
homeBtn.addEventListener('click',(e)=>{
    document.querySelector('#content').textContent = '';
    document.querySelectorAll('nav button').forEach((btn)=>{
        btn.classList.remove('selected-tab');
    });
    e.target.classList.add('selected-tab');
    homeLoad();
});

const menuBtn = document.querySelector('.menu-btn');
menuBtn.addEventListener('click',(e)=>{
    document.querySelector('#content').textContent = '';
    document.querySelectorAll('nav button').forEach((btn)=>{
        btn.classList.remove('selected-tab');
    });
    e.target.classList.add('selected-tab');
    menuLoad();
});

const tabBtn = document.querySelector('.home-btn');
tabBtn.classList.add('selected-tab');
homeLoad();