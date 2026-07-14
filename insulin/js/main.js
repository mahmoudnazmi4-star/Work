let lodar = document.getElementById('lodar');
let menu = document.getElementById('menu');
let bars = document.getElementById('bars');
let change = document.getElementById('change');
let p = document.getElementsByClassName('non');
let shar = document.getElementById('shar')
console.log(shar)
function big() {
    for (let i = 0 ; i<p.length ; i++){
        p[i].classList.toggle('in-bl');
    }
    menu.classList.toggle('big');
    menu.style="text-aling:center;";
    change.classList.toggle('fa-up-right-and-down-left-from-center');
    change.classList.add('fa-down-left-and-up-right-to-center');
};
function show() {
    menu.style.display="block";
    shar.style="transform: translateX(-55px);"
};
document.onclick = function (event) {
        if (!menu.contains(event.target) && !bars.contains(event.target)) {
            menu.style.display="none";
            shar.style="transform: translateX(0);"
        }
};