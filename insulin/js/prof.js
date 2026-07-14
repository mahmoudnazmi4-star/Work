let prof =document.getElementById(`prof`);
let prof2 =document.getElementById(`prof2`);
let idnumber =document.getElementById(`idnumber`);
let nameprof =document.getElementById(`name`);
let genderget =document.getElementById(`gender`);
let typeget =document.getElementById(`type`);
let dateget =document.getElementById(`date`);
let phoneget =document.getElementById(`phone`);
let mailget =document.getElementById(`mail`);
console.log(idnumber,genderget,typeget,dateget,phoneget,mailget,nameprof)
let data =[];
if (JSON.parse(sessionStorage.getItem("profd"))){
    data = JSON.parse(sessionStorage.getItem("profd"))
}
console.log(data)

window.addEventListener("load",function(){
    if(data[0].gender === "male"){
        prof.setAttribute("src","img/download-removebg-preview.png")
        prof2.setAttribute("src","img/download-removebg-preview.png")
    }else{
        prof.setAttribute("src","img/images-removebg-preview.png")
        prof2.setAttribute("src","img/images-removebg-preview.png")
    }
    nameprof.innerText = data[0].nameprof
    idnumber.innerText = data[0].id
    genderget.innerText = data[0].gender
    typeget.innerText = data[0].typeprof
    dateget.innerText = data[0].dateprof    
    phoneget.innerText = data[0].phoneprof    
    mailget.innerText = data[0].mailprof    
    mailget.setAttribute(`href`,`mailto:${data[0].mailprof}`)
    console.log(data[0].gender)
})
console.log(data[0].gender)


