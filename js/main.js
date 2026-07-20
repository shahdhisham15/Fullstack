// one by one way:
document.querySelector("#red").onclick = function(){
    document.querySelector("#demo").style.color = "red";
}
document.querySelector("#yellow").onclick = function(){
    document.querySelector("#demo").style.color = "yellow";
}
document.querySelector("#green").onclick = function(){
    document.querySelector("#demo").style.color = "green";
}


// Easiest way:
document.querySelectorAll(".btn").forEach(function(item){
    item.onclick = function(event){
        document.querySelector("#demoo").style.color = event.target.id;
    }   
})



// Formal way:
document.querySelectorAll(".pen").forEach(function(items){
    items.onclick = function(){
        document.querySelector("#demooo").style.color = items.dataset.color;
        document.querySelector("#demooo").style.textAlign = items.dataset.align;
    }   
})