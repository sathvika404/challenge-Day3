
function toggleTheme(){
    const body=document.body;
    const theme=document.getElementById("theme");
    body.classList.toggle("dark-mode");
    body.classList.toggle("light-mode");
    if(body.classList.contains("dark-mode")){
        theme.src='./assets/images/icon-moon.svg';
        localStorage.setItem('theme','dark');
    }else{
        theme.src='./assets/images/icon-sun.svg';
        localStorage.setItem('theme','light');
    }
}
function filterExtensions(status){
    const extenionCards=document.querySelectorAll('.extension-card');
    extenionCards.forEach((card)=>{
        if(card.getAttribute('data-status')===status || status==='all'){
            card.style.display='block';
        }else{
            card.style.display='none';
        }
    });
}
document.querySelector('.all-button').addEventListener('click',()=>{
    filterExtensions('all');
});
document.querySelector('.active-button').addEventListener('click',()=>{
    filterExtensions('active');
});
document.querySelector('.inactive-button').addEventListener('click',()=>{
    filterExtensions('inactive');
});

