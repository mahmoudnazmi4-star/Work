let doctor = document.getElementById("doctor");
let user = document.getElementById("user");
let coDoctor = document.getElementById("co-doctor");
let coUser = document.getElementById("co-user");
let header = document.querySelector(".name");
// console.log(doctor,user,coDoctor,coUser);
doctor.onclick = function() {
    this.style="background-color:#39A5B8;color:#F9F1F1";
    user.style="background-color:#F9F1F1;color:#504D4F; border-left:none";
    coUser.style.display="none";
    coDoctor.style="display:block; flex:1";
    header.style=`background-color:var(--main-color);`
};
user.onclick = function() {
    this.style="background-color:#F49BA9;color:#F9F1F1";
    doctor.style="background-color:#F9F1F1;color:#504D4F; border-left:none";
    coDoctor.style="display:none; flex:0";
    coUser.style="display:block;";
    header.style=`background-color:var(--background-color);`;
};

// let sss = document.getElementById("sss");
// window.onload= function() {
//     mm=sss.scrollWidth / 4;
//     sss.scrollBy(mm,0)
//     console.log(mm)
// }