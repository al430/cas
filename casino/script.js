let crug = document.getElementById("circle");
let turn = 0;

function Twist(){
    turn += Math.floor(Math.random()*3600);
    crug.style.transform="rotate("+turn+"deg)";
    crug.addEventListener("transitionend", Notification);
}
let result = 0;

function Notification() {
    result = turn%360;

    if (result >= 0 && result <= 90) {
        alert("оценка 2");
    }
    else if (result > 90 && result <= 180) {
        alert("оценка 4");
    }
    else if (result > 180 && result <= 270) {
        alert("оценка 5");
    }
    else {
        alert("оценка 3");
    }

}