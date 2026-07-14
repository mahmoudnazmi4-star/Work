window.onload = setInterval( function(){
    lodar.style.visibility="hidden";
    lodar.style.display="none";
},2000);

let allname = document.getElementById('allname');
let btn = document.getElementById('bt-n');

function showName() {
    btn.style.display="none";
    allname.style.display="flex";
}

function none() {
    picId =document.getElementById('pic-id')
    trueSend =document.getElementById('true-send')
    console.log(picId,trueSend)
    picId.style.display="inline-block"
}
function none2() {
    picjop =document.getElementById('pic-jop')
    trueSend2 =document.getElementById('true-send2')
    console.log(picjop,trueSend2)
    picjop.style.display="inline-block"
}
