
function pageInitialize(){
    document.querySelector('#content').textContent = '';
    document.querySelectorAll('nav button').forEach((btn)=>{
        btn.classList.remove('selected-tab');
    });
}

export default pageInitialize;