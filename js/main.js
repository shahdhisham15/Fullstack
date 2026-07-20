    var pause = document.querySelector("#pause");
    var navbar = this.document.querySelector(".navbar");
    var start=document.querySelector("#start");

    start.onclick = function(){
        setTimeout(startData,3000);
    }

    pause.onclick = function(){
        setTimeout(pauseData,3000);
    }

    
    function startData(){
        navbar.setAttribute("class","navbar navbar-expand-lg navbar-dark bg-primary");
    }
    function pauseData(){
         navbar.setAttribute("class","navbar navbar-expand-lg navbar-dark bg-danger");
    }


