const sections = [
  {
    title: "Section 1",
    content: "Content for section 1",
  },
  {
    title: "Section 2",
    content: "Content for section 2",
  },
  {
    title: "Section 3",
    content: "Content for section 3",
  }
];
document.addEventListener('DOMContentLoaded',()=>{
    const accordionContainer= document.querySelector('.accordion-container');
    
    function renderAccordion(){
        sections.forEach((section,index) => {
            const parent= document.createElement('div');
            parent.classList.add('parent')
            const title= document.createElement('div');
            title.textContent= section.title;
            title.classList.add('title')
            const body= document.createElement('div');
            body.textContent= section.content;
            body.classList.add('body');
            if(index==0){
                body.classList.add('active')
            }
            parent.appendChild(title);
            parent.appendChild(body);
            accordionContainer.appendChild(parent)
        });
    }
    renderAccordion()
    document.querySelector('.accordion-container').addEventListener('click',(event)=>{
        const accBody= document.querySelectorAll('.body');
            let title= event.target.closest('.title');
            if(!title){
                return
            }
            let parent=event.target.closest('.parent');
            const isActive=parent.querySelector('.body').classList.contains('active')
            accBody.forEach((body)=>{
                body.classList.remove('active')
            })
            if(isActive){
                parent.querySelector('.body').classList.remove('active')
            }else{
                parent.querySelector('.body').classList.add('active')
            }
    })
    
})
