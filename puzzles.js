let p1 = false;
var x = null;
function p1check(){
    var x1 = document.getElementById("x1").value;
    var x2 = document.getElementById("x2").value;
    if((x1 == "1" && x2 == "4") | (x1 == "4" && x2 == "1")){
        p1 = true;
        document.getElementById("secret1").style.display = "block";
    }
    if(p1 == true)
        clearInterval(x);
}






if(p1 == false){
    x = setInterval(p1check, 1000);
}