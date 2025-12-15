document.addEventListener('DOMContentLoaded',()=>{

  const container= document.querySelector('.container');
  const color= document.getElementById('color')
  const number= document.getElementById('number');
  const form= document.getElementById('form')
   const boxConfig = [
  {color: "red", width: "33.33%"},
  {color: "green", width: "33.33%"},
  {color: "blue", width: "33.33%"},
  {color: "yellow", width: "50%"},
  {color: "orange", width: "50%"},
  {color: "purple", width: "70%"},
  {color: "pink", width: "30%"},
];
function renderBoxes(){
    container.innerHTML=''
boxConfig.forEach((config)=>{
    const colorBox= document.createElement('div');
    colorBox.classList.add('box')
    colorBox.style.width=config.width;
   colorBox.style.background=config.color;
//   colorBox.style={width:config.width,background:config.color} ;
  container.appendChild(colorBox)
})
}
container.addEventListener('click',(event)=>{
    console.log(event.target);
    const clickedElement= event.target;
    const index=Array.from(container.children).indexOf(clickedElement);
    console.log(index);
    const config= boxConfig[index];
    alert(`Color of box ${index} is ${config.color}`)
})

form.addEventListener('submit',(event)=>{
    event.preventDefault();
    boxConfig.push({color:color.value,width:`${number.value}%`})
    renderBoxes()

})
renderBoxes()
})