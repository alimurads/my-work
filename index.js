var naam = prompt("whats yuor name");
document.getElementById("out9").innerText = "assalam-o-alaikom " + naam

var totlmarks = prompt("totlmarks likho");
if (totlmarks >=60) {
    document.getElementById("out10").innerText = "pass ho";
}
else {
    document.getElementById("out10").innerText = "fail ho";

}

var incom = prompt("incom btao");
if (incom >=5000) {
    document.getElementById("out11").innerText = "kamyab ho";
}
    else {
        document.getElementById("out11").innerText = "nakam ho"
    }
    var marks2 = prompt("marks likho");
    if (marks2 >=70) {
        document.getElementById("out12").innerText = "gerad a";
    
    }
else if (marks2 >= 50) {
    document.getElementById("out12").innerText = "garad c";

}
else if (marks2 >= 40) {
    document.getElementById("out12").innerText = "pass";
}

