// var transactnowlink = document.getElementById("transactnow");
// var down = document.getElementById("downarrow");
// var transactnowmenu = document.getElementById("transactnowmenu");
// var value = 0;
                        
// function transactnow() {
//     if (value == 0) {
//         down.style.transform = "rotate(90deg)";
//         value += 1;
//         transactnowlink.style.color = "#ff0000";
//         transactnowmenu.style.display = "block";
//     } else {
//         down.style.transform = "rotate(0deg)";
//         value -= 1;
//         transactnowlink.style.color = "#000";
//         transactnowmenu.style.display = "none";
//     }
// };


var selectedAmount = true;
function selectedamount(idValue) {
    if (selectedAmount == true) {
        document.getElementById(idValue).style.backgroundColor = "#ff0000";
        selectedAmount = false;
    } else {
        document.getElementById(idValue).style.backgroundColor = "#fff";
        selectedAmount = true;
    }
};