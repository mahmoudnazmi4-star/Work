let firstName = document.getElementById('first-name');
let secoundName = document.getElementById('secound-name');
let lastName = document.getElementById('last-name');
let d_id = document.getElementById('id');
let d_date = document.getElementById('date')
let d_type = document.querySelector(`input[name="type"]`);
let d_glands =document.getElementById('glands');
let d_feed =document.getElementById('feed');
let d_behavior =document.getElementById('behavior');
let d_phone = document.getElementById(`phone`);
let d_place = document.getElementById('place-num');
let d_c_address = document.getElementById('c-address');
let d_address = document.getElementById('address');
let d_pic_id = document.getElementById('pic-id');
let d_pic_jop = document.getElementById('pic-jop');
let d_mail = document.getElementById('mail');
let d_user = document.getElementById('user-name');
let d_password = document.getElementById('password');
let sub = document.getElementById('btn');
mode = "false"
let dataBas_d = ["nazmy"]
if (JSON.parse(localStorage.getItem("account"))){
    dataBas_d = JSON.parse(localStorage.getItem("account"))
}

// console.log(firstName,secoundName,lastName,d_id,d_data,d_type,d_Special,d_phone,d_place,d_c_address,d_address,d_pic_id,d_pic_jop,d_mail,d_user,d_password,sub)

sub.addEventListener('click',function(e){
    let d_data= {
        name: firstName.value +" "+ secoundName.value +" "+lastName.value,
        id: d_id.value,
        date: d_date.value,
        type: "",
        Special: "",
        phone:d_phone.value,
        place:d_place.value,
        c_address:d_c_address.value,
        a_address:d_address.value,
        pic_id:d_pic_id.value,
        pic_jop:d_pic_jop.value,
        mail: d_mail.value,
        user: d_user.value,
        pass : d_password.value,
        or: "Dr"
    };
    // type
    if (d_type.checked === true) {
        d_data.type = "male"
    }else {
        d_data.type = "female"
    };
    // spcial
    if (d_glands.checked === true) {
        d_data.Special="DR.Glands";
    } else if (d_feed.checked === true) {
        d_data.Special="DR.Feed";
    }else {
        d_data.Special="behavior";
    };

    for(let a =0;a<dataBas_d.length ; a++){
        if(d_user.value === dataBas_d[a].user){
            mode= "false"
            break;
        }else {
            mode = "true"
        }
    }
    if (firstName.value !="" &&secoundName.value !="" && lastName.value!="" &&d_id.value !="" &&d_date.value != "" && d_phone.value !=""&& d_place.value !="" && d_c_address.value !="" && d_address.value !="" && d_pic_id.value !="" && d_pic_jop.value !="" && d_mail.value !="" && d_user.value!="" &&d_password.value !="") {
        if (d_password.value.length >= 7 && d_user.value.length>= 5){
            if(mode==="true"){
                dataBas_d.push(d_data);
                    console.log(dataBas_d)
                    localStorage.setItem("account",JSON.stringify(dataBas_d))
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
    console.log(mode)
}); 