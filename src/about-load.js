function pageLoad(){
    const content = document.querySelector('#content');
    const aboutContainer = document.createElement('div');
    aboutContainer.classList.add('about-container');

    const heading = document.createElement('h1');
    heading.classList.add('about-heading');
    heading.textContent = 'About';
    aboutContainer.appendChild(heading);
    aboutContainer.appendChild(document.createElement('hr'));
  
    const aboutContent = document.createElement('ul');
    aboutContent.classList.add('about-content');

    for(let i = 0; i < 3; i++){
        let li = document.createElement('li');
        let para = document.createElement('p');
        para.textContent = `Lorem ipsum dolor sit amet consectetur adipisicing elit.
                            Labore dolores eveniet totam magnam laboriosam expedita?`;
        li.appendChild(para);
    
        aboutContent.appendChild(li);
    }
    
    aboutContainer.appendChild(aboutContent);
    content.appendChild(aboutContainer);
}

export default pageLoad;

// {/* <div class="about-page">
// <h1 class="about-heading">About</h1>
// <hr>o
// <ul class="about-content">
//     <li>
//         <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.
//            Quis, excepturi.</p>
//     </li>
//     <li>
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
//            Labore dolores eveniet totam magnam laboriosam expedita?</p>
//     </li>
//     <li>
//         <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.
//            At, numquam nihil quam molestiae non assumenda labore rem
//            adipisci quas doloribus.</p>
//     </li>
// </ul>
// </div>   */}