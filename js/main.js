window.addEventListener("scroll",function(){
    var scrollValue = window.scrollY;
    var navbar = this.document.querySelector(".navbar");
    if(scrollValue>300){
        navbar.setAttribute("class","navbar navbar-expand-lg navbar-dark bg-primary");
    }
    else{
         navbar.setAttribute("class","navbar navbar-expand-lg navbar-dark bg-danger");
    }
})