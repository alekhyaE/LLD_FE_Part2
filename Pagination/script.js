document.addEventListener('DOMContentLoaded',()=>{
    const container= document.getElementById('container');
    const btnContainer=document.getElementById("btn-container")
    let products=[];
    let total=0;
    let page=1;
    const fetchProducts= async()=>{
        try{
        const data= await fetch("https://dummyjson.com/products?limit=100");
        const json= await data.json();
         products=json.products;
         total=Math.ceil(products.length/10);
        console.log(json.products);
        renderProducts();
        renderButtons();
        }
        catch(e){
            container.textContent = "Failed to load products.";
            console.error("Fetch error:", err);
        }
    }
    const renderProducts = () =>{
        container.innerHTML='';
        btnContainer.innerHTML=''
        products.slice((page-1)*10,(page)*10).forEach((product)=>{
            const parent= document.createElement('div');
            parent.className='product'
             const img=document.createElement('img');
             img.className='icon'
             img.src= product.images[0];
             const span=document.createElement('span');
             span.textContent=product.title;
             parent.appendChild(img);
            parent.appendChild(span);
            container.appendChild(parent)
        })
        
        
       
    }
    const renderButtons= ()=>{
        for(let i=0;i<total;i++){
            const btn=document.createElement('button');
            btn.textContent=i+1;
            if(i+1==page){
                btn.className='active'
            }
            btnContainer.appendChild(btn);
        }
        container.appendChild(btnContainer)
    }
    btnContainer.addEventListener("click",(event)=>{
        console.log(event);
         if (event.target.tagName === 'BUTTON') {
            page= parseInt(event.target.textContent);
            renderProducts()
            renderButtons()
         }
    })
    fetchProducts();
    
})