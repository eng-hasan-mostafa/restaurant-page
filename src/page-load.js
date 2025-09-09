
function pageLoad(){
    const content = document.querySelector('#content');
    const intro = document.createElement('div');
    intro.classList.add('intro');

    const heading = document.createElement('h1');
    heading.textContent = 'Welcome back to ';
    const span = document.createElement('span');
    span.textContent = 'Falafel';
    heading.appendChild(span);
    intro.appendChild(heading);

    const para = document.createElement('p');
    para.textContent = `Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                        Suscipit rerum eum sint atque totam harum asperiores eius
                        quasi odio animi?`;
    intro.appendChild(para);
    content.appendChild(intro);
}

export default pageLoad;