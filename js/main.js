document.querySelector("#form-valid").addEventListener("submit", function (event){

    var works=document.querySelector("#works").value;
    var result=document.querySelector("#result");


    
    if(works==""){
        alert("Enter Value");
        event.preventDefault();
    }

    else{
    var myLi=document.createElement("li");
    myLi.innerHTML=`<span>${works}</span>
                    <i class="fa-solid fa-trash" style="color: rgb(2, 0, 7);"></i>
                     `;
    
    result.append(myLi);
    document.querySelector("#works").value='';
    document.querySelector(".fa-trash").onclick=function(){
        myLi.remove();
    }
    event.preventDefault();
    }

})