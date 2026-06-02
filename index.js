let final=document.querySelector(".id");
// let tag=document.createElement("h1");
// tag.textContent="welcome to mumbo jumbo";
// tag.class="heading";
// final.appendChild(tag);

function change(tag,props,text,style){
    let h1=document.createElement(tag);
    h1.textContent=text;

    for(let key in style){
        
    }

    for(let it in props){
        h1[it]=props[it];
    }
    //final.appendChild(h1);   
     return h1;
}
let t=change("h1",{className:"heading", id:"uni"},"hi this is anshika",
    style={
        fontSize:"20px",
        color:"brown",
        backgroundColor:"beige",
    });
final.appendChild(t);