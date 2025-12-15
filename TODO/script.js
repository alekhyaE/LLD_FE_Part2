document.addEventListener('DOMContentLoaded',()=>{
    let todoTemp=document.getElementById('todo-item');
    let todoList=document.getElementById('todo-list');
    let ipText= document.getElementById('ip-text');

    document.getElementById('submit').addEventListener("click",(event)=>{
    let copyTemp= todoTemp.content.cloneNode(true);
    copyTemp.querySelector('.text').textContent=ipText.value;
    todoList.appendChild(copyTemp);
    ipText.value=""
})

todoList.addEventListener("click",(event)=>{
    if(event.target.tagName=="BUTTON"){
        if(event.target.classList.contains("edit")){
            
              let todoText=  event.target.parentElement.querySelector('.text');
              
              let editIp= document.createElement("input");
              editIp.value=todoText.textContent;
            event.target.parentElement.replaceChild(editIp,todoText);
            event.target.textContent="💾";
            event.target.className='save'

            }else if(event.target.classList.contains("delete")){
                event.target.parentElement.remove()
        }else if(event.target.classList.contains("save")){
           let cval= event.target.parentElement.querySelector("input").value;
          
           let span= document.createElement('span');
           span.textContent=cval;
           span.className="text";
           event.target.parentElement.replaceChild(span,event.target.parentElement.querySelector("input"));
           event.target.textContent="📝";
            event.target.className='edit'
        }
    }
})
})
