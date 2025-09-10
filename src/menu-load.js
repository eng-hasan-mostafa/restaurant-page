const menuCategories = [
    {
        name:'Appetizers',
        plates: [
            {
                name:'Fried eggs',
                description:'Lorem ipsum dolor sit amet.',
            },
        ],
    },
    {
        name:'Main meal',
        plates: [
            {
                name:'Mulukhiyah',
                description:`Lorem ipsum dolor, sit amet
                             consectetur adipisicing elit. Quia,
                             perferendis.`,
            },
        ],
    },
];

function pageLoad(){
    const content = document.querySelector('#content');
    const heading = document.createElement('h1');
    heading.classList.add('menu-heading');
    heading.textContent = 'Menu';
    content.appendChild(heading);
    const menuContent = document.createElement('div');
    menuContent.classList.add('menu-content');

    menuCategories.forEach((category)=>{
        const categoryContainer = document.createElement('div');
        categoryContainer.classList.add('category');

        const categoryHeading = document.createElement('h2');
        categoryHeading.textContent = category.name;
        categoryContainer.appendChild(categoryHeading);

        category.plates.forEach((plate)=>{
            categoryContainer.appendChild(document.createElement('hr'));
            const plateContainer = document.createElement('div');
            plateContainer.classList.add('plate');

            const plateHeading = document.createElement('h3');
            plateHeading.textContent = plate.name;
            plateContainer.appendChild(plateHeading);

            const plateDescription = document.createElement('p');
            plateDescription.textContent = plate.description;
            plateContainer.appendChild(plateDescription);

            categoryContainer.appendChild(plateContainer);
        });
        
        menuContent.appendChild(categoryContainer);
    });
    content.appendChild(menuContent);
}

export default pageLoad;