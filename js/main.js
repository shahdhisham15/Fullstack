// first method:

// function getApi(){
//     var xhttp = new XMLHttpRequest;
//     xhttp.onreadystatechange = function(){
//         if(this.readyState==4 && this.status==200){
//             var result = this.responseText;
//             var mohamed = JSON.parse(result);
//             var basket="";
//             for(var i=0; i<mohamed.length;i++){
//                 var cartoona= `
//                               <div class="col-md-4"> 
//                               <img src="${mohamed[i].image_url}" class="w-100" height="350px">
//                               <h4>${mohamed[i].title}</h4>
//                               <h6>${mohamed[i].publisher}</h6>
//                               </div>

//                              `;

//                              basket = basket + cartoona;
                             
//             }

//             document.querySelector(".test").innerHTML=basket;
//     }
// }

// xhttp.open("GET" , "https://forkify-api.jonas.io/api/v2/recipes?search=pizza" , true);
// xhttp.send();
// }

// getApi();





// second method (fetch then):


// fetch("https://forkify-api.jonas.io/api/v2/recipes?search=pizza")
// .then( function (result){
//     return result.json();

// })

// .then( function (ali){
//     var mohamed = ali.data.recipes;

//     var basket="";
//     for(var i=0; i<mohamed.length; i++){
//         var cartoona= `
//                      <div class="col-md-4 text-center mb-5">
//                      <img src="${mohamed[i].image_url}" class="w-100" height="350px">
//                      <h4>${mohamed[i].title}</h4>
//                      <h6>${mohamed[i].publisher}</h6>
//                      </div>
//               `;

//               basket = basket + cartoona;
//     }
       
//     document.querySelector(".test").innerHTML=basket;

// })






// third method:

async function getApi(){
    var result = await fetch("https://forkify-api.jonas.io/api/v2/recipes?search=pizza");
    var ali = await result.json();
    var mohamed = ali.data.recipes;
    var basket = "";
    for(var i=0; i<mohamed.length; i++){
        var cartoona = `
                      <div class="col-md-4 text-center mb-5">
                      <img src="${mohamed[i].image_url}" class="w-100" height="350px">
                      <h4>${mohamed[i].title}</h4>
                      <h6>${mohamed[i].publisher}</h6>
                      </div>
                 `;
                 basket = basket + cartoona;
    }

        document.querySelector(".test").innerHTML=basket;
}

getApi();

