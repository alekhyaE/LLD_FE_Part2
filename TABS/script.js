document.addEventListener('DOMContentLoaded',()=>{
    const tabContainer = document.querySelectorAll('.tab');

    document.getElementById('parent').addEventListener("click",(event)=>{
    const clickedTitle = event.target.closest('.tab-title')
   const parent= clickedTitle.parentElement;
   const tabBody= parent.querySelector('.tab-body');
   const tabTitle = parent.querySelector('.tab-title');
    tabContainer.forEach(tab => {
        tab.querySelector('.tab-title').classList.remove('active')
        tab.querySelector('.tab-body').classList.remove('active')
    });

    tabBody.classList.add('active');;

    tabTitle.classList.add('active')
})
})


/*
This is not scalable. refer fiddle
*/