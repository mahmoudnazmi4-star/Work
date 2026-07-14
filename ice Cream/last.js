// Definitions
let shopButton = document.getElementById('shop');
let shopList = document.getElementById('shop1');
let circle = document.getElementById('circle')
let adds = document.getElementsByClassName('btn');
let imgs = document.getElementsByClassName('img');
let pe = document.getElementsByClassName('pe');
let press = document.getElementsByClassName('press1');
let mode = "no";
let data1 = ["nazmy"];
let content = document.getElementById('content')

// Function to toggle the visibility of shop1
function toggleShopList() {
    if (shopList.style.display === 'none' || shopList.style.display === '') {
        shopList.style.display = 'block'; // Show the shop list
        circle.style.display='none'; //hide circel
        circle.textContent = 0; //retrun value
    } else {
        shopList.style.display = 'none'; // Hide the shop list
    }
}

// Function to close the shop list
function closeShopList() {
    shopList.style.display = 'none'; // Hide the shop list
}

// Event listener for clicking on the shop image
shopButton.addEventListener('click', (event) => {
    event.stopPropagation(); // Prevent click from propagating to the document
    toggleShopList(); // Toggle shop list visibility
});

// Event listener for clicking anywhere else on the page
document.addEventListener('click', (event) => {
    if (event.target !== shopButton && !shopList.contains(event.target)) {
        closeShopList(); // Close the shop list if clicked outside
    }
}); 

// If local storage has product
if(localStorage.getItem('pro')){
    data1 = JSON.parse(localStorage.getItem('pro'))
}

// Loop to can control btn
for (let x = 0 ; x<adds.length ; x++) {
    // Main function add and save
    adds[x].addEventListener('click',()=>{
        let datae = {
            src: imgs[x].src,
            namep: pe[x].innerHTML,
            press: +press[x].textContent,
            total: +press[x].textContent,
            item: 1,
        }
        // Test if found the same product does not store them
        for (let m=0; m<data1.length; m++) {
            if(data1[m].src === datae.src) {
                mode = "no";
                break;
            } else {
                mode = "save";
            }           
        }
        // Save Product in Arry and local storge
        if(mode === "save") {
            data1.push(datae);
            localStorage.setItem('pro', JSON.stringify(data1));
            circle.style.display = 'block';
            circle.textContent = +circle.textContent + 1;
            content.innerHTML = "";
            show();
            total();
            pp();
        }
    });
}

// Function Show product
function show() {
    for(let n=1; n<data1.length; n++) {
        content.innerHTML += `
        <tr>
            <td class="card-pro">
                <img src="${data1[n].src}" alt="">
                <p class="va"> ${data1[n].namep} </p>
                <div class="green">
                    <span class="press" id="press">${data1[n].total}</span>
                    <span>$</span>
                </div>
                <button onclick="plus(${n})"><i class="fa-solid fa-plus"></i></button>
                <input type="number" name="num" class="red" readonly value="${data1[n].item}">
                <button onclick="mins(${n})"><i class="fa-solid fa-minus"></i></button>
            </td>
        <tr>
        `;
    }
}
show();

// Function +
function plus(x) {
    let input = document.getElementsByClassName('red');
    let press = document.getElementsByClassName('press');
    let p = data1[x].press * (+input[x-1].value + 1);
    data1[x].total = p;
    press[x-1].innerHTML = p;
    input[x-1].value = +input[x-1].value + 1;
    data1[x].item = input[x-1].value;
    localStorage.setItem('pro', JSON.stringify(data1));
    total(); // Update total after increment
    pp(); // Update display
}

// Function -
function mins(x) {
    let input = document.getElementsByClassName('red');
    let press = document.getElementsByClassName('press');
    let p = data1[x].total - data1[x].press;
    data1[x].total = p;
    press[x-1].innerHTML = p;
    input[x-1].value = +input[x-1].value - 1;
    data1[x].item = input[x-1].value;
    localStorage.setItem('pro', JSON.stringify(data1));
    if(+input[x-1].value <= 0) {
        data1.splice(x, 1);
        localStorage.setItem('pro', JSON.stringify(data1));
        content.innerHTML = "";
        show();
    }
    total(); // Update total after decrement
    pp(); // Update display
}
// Total
let sum = 0;
function total() {
    sum = 0; // Reset sum before recalculating
    for(let n = 1; n < data1.length; n++) {
        sum += data1[n].total;
    }
}
// Show Total
function pp() {
    let totalprise = document.getElementById('totalprise');
    totalprise.innerText = `Total: $${sum}`;
}
total()
pp()
// Function TO buy
function done() {
    if(data1.length>1){
        Swal.fire({
            title: "ICE Cream, Is Ready, let's GO.",
            width: 600,
            padding: "3em",
            color: "#716add",
            background: "#fff url(img/the-birth-of-nyan-cat.gif) repeat fixed center ",
            backdrop: `
            rgba(0,0,123,0.4)
            url("img/947bfca57ae9784b9a7285c3607fec94.gif")
            left top
            no-repeat
            `
        });
        localStorage.clear();
        data1 = ["nazmy"];
        total()
        pp()
        content.innerHTML = "";
    }else{
Swal.fire({
    icon: "error",
    padding:"5em",
    title: "<h5 style='color:#fff'>" + "Where is your choice?" + "</h5>",
    background:"#fff url(img/slap.gif) center "
});
    }
}
// Function TO Cancel
function cansel() {
    Swal.fire({
        title: "<h5 style='color:#FFEAC5'>" + "Are you sure" + "</h5>",
        width: 400,
        background: "#fff url(img/sad-simpsons.gif) no-repeat fixed center ",
        showCancelButton: true,
        colorTexr:"#6C4E31",
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.clear();
            data1 = ["nazmy"];
            total()
            pp()
            content.innerHTML = "";    
        Swal.fire({
            title: "Deleted!",
            background:"#fff url(img/having-a-bad-day-stitch.gif)",
        });
        }else {
            Swal.fire({
                padding:"100",
                background:"#fff url(img/despicable-me-minions.gif)",
            });
        }
    });
}