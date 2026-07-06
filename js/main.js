function validate(){
    var user=document.getElementById("user").value;
    var email=document.getElementById("email").value;
    var pass=document.getElementById("pass").value;
    var confirm=document.getElementById("confirm").value;
    var result=document.getElementById("result");

    // result.style.backgroundColor="red";
    // result.style.color="#fff";
    // result.style.textAlign="center";
    // result.style.padding="10px";
    // result.style.transition="all 1s linear";
    

    // result.setAttribute("class","style");

    result.setAttribute("class","alert alert-danger text-center p-1");

    if(user=="" && email=="" && pass=="" && confirm==""){
        result.innerHTML="Enter Data In Form";
        return false;
    }
    else if(user.length < 5 || user.length > 15){
        result.innerHTML="Enter 5-15 character in Username";
        return false;
    }
    else if(email.indexOf("@",3)==-1 || email.indexOf(".com")==-1){
        result.innerHTML="Enter Valid Email";
    }
    else if(pass.length<8){
        result.innerHTML="Enter 8 character in password";
        return false;
    }
    else if(pass != confirm){
        result.innerHTML="Matched Password";
        return false;
    }
}