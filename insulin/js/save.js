let save = document.getElementById(`save`);
let firstName = document.getElementById(`first-name`);
let secoundName = document.getElementById(`secound-name`);
let lastName = document.getElementById(`last-name`);
let intype = document.querySelector(`input[name="type"]`);
let indate = document.getElementById(`data`);
let inphone = document.getElementById(`phone`);
let inaddres = document.getElementById(`addres`);
let inmail = document.getElementById(`mail`);
let intypeS = document.querySelector(`input[name="type-s"]`);
let intuser = document.getElementById(`user-name`);
let intpass = document.getElementById(`password`);
mode = "false"
let dataBas = ["nazmy"];
if (JSON.parse(localStorage.getItem("account"))){
    dataBas = JSON.parse(localStorage.getItem("account"))
}
save.addEventListener("click",function(e){
    let data = {
        name: firstName.value +" "+ secoundName.value +" "+lastName.value,
        type: intype.checked,
        date:indate.value,
        phone:inphone.value,
        addres:inaddres.value,
        mail:inmail.value,
        typeS:intypeS.checked,
        user:intuser.value,
        pass:intpass.value,
        or:"user"
    };
    if(data.type === true) {
        data.type="male"
    } else {
        data.type="female"
    };
    if(data.typeS === true) {
        data.typeS="first"
    } else {
        data.typeS="secound"
    };
    
for(let a =0;a<dataBas.length ; a++){
        if(intuser.value === dataBas[a].user){
        mode= "false"
        break;
    }else {
        mode = "true"
    }
}
console.log(mode)
if (firstName.value !="" &&secoundName.value !="" && lastName.value!="" &&indate.value !="" &&inphone.value != "" && inaddres.value !=""&& inmail.value !="" && intuser.value !="" && intpass.value !="") {
    if (intpass.value.length >= 7 && intuser.value.length>= 5){
        if(mode==="true"){
            dataBas.push(data);
                console.log(dataBas)
                localStorage.setItem("account",JSON.stringify(dataBas))
                e.preventDefault()
                window.open('login.html',`_self`)
            }else {
                e.preventDefault()
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "the name taked",
                }); 
            }
    }else {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "plese fill All",
        }); 
    }
} 
});
console.log(dataBas)