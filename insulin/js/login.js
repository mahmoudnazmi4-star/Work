let outname =document.getElementById(`name`);
let outpass =document.getElementById(`pass`);
let enter =document.getElementById(`sub`);
let dataSet=[];
let dataprof = []
if (JSON.parse(localStorage.getItem("account"))){
    dataSet = JSON.parse(localStorage.getItem("account"))
}
window.addEventListener("load",function(){
    if (JSON.parse(sessionStorage.getItem("profd"))){
        sessionStorage.clear()
    }
})
// enter.addEventListener("click",function (event){
//     for (let x = 0 ; x<dataSet.length ; x++){
//         if ( outname.value === dataSet[x].user && outpass.value === dataSet[x].pass ) {
//             data= {
//                 nameprof:dataSet[x].name,
//                 gender:dataSet[x].type,
//                 dateprof:dataSet[x].date,
//                 phoneprof:dataSet[x].phone,
//                 typeprof:dataSet[x].typeS,
//                 mailprof:dataSet[x].mail,
//                 id:x + dataSet[x].name.substring(0, 2)
//             }
//             dataprof.push(data)
//             sessionStorage.setItem("profd",JSON.stringify(dataprof))
//             if( dataSet[x].or === "user") {
//                 window.open('prof.html',`_self`);
//             }else {
//                 window.open('test.html',`_self`)
//             }
//         }else {
//             Swal.fire({
//                 icon: "error",
//                 title: "Oops...",
//                 text: "Verify the account again",
//             });
            
//         }
//     }
// });
enter.addEventListener("click",function (event){
            for (let x = 0 ; x<dataSet.length ; x++){
                if ( outname.value === dataSet[x].user && outpass.value === dataSet[x].pass ){
                    if(dataSet[x].or === "user") {
                        data= {
                            nameprof:dataSet[x].name,
                            gender:dataSet[x].type,
                            dateprof:dataSet[x].date,
                            phoneprof:dataSet[x].phone,
                            typeprof:dataSet[x].typeS,
                            mailprof:dataSet[x].mail,
                            id:x + dataSet[x].name.substring(0, 2)
                        }
                        dataprof.push(data)
                        sessionStorage.setItem("profd",JSON.stringify(dataprof))
                        window.open('prof.html',`_self`);
                    }else {
                        window.open('doc.html',`_self`);
                    }
        }else {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Verify the account again",
            });
                    }
    }
})
console.log(dataprof)
