function validateForm(){
    let student=document.forms["checkout"]["username"].value;

    document.forms["checkout"]["username"].value= username.trim();      

    if(username.trim()===""){
        alert("Name is required!");
        return false;
    }
}