const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
const WIDTH = canvas.width;
const HEIGHT = canvas.height;

"use strict";

var neutralFaceActive = false;
var angryFaceActive = false;
var sadFaceActive = false;
var browRaised = false;
var angryMouth = false;

function defaultStates(){
    neutralFaceActive = false;
    angryFaceActive = false;
    sadFaceActive = false;
    browRaised = false;
    angryMouth = false;
}

//NEUTRAL
function faceN(context, x1,y1, x2, y2) {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "2";
    ctx.beginPath();
    ctx.arc(250,270,200,0,Math.PI*2,true);
    ctx.moveTo(50,300);
    ctx.fillStyle = "#FAEBD7";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function leftEyeN() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.beginPath();
    ctx.ellipse(185, 220, 15, 25, 0, 0, Math.PI*2);
    ctx.fillStyle = "#000000";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function rightEyeN() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.beginPath();
    ctx.ellipse(315, 220, 15, 25, 0, 0, Math.PI*2);
    ctx.fillStyle = "#000000";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function innerLeftEyeN() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.beginPath();
    ctx.arc(188,222,4,0,2*Math.PI,false)
    ctx.fillStyle = "#FFFAFA";
    ctx.fill();
}

function innerRightEyeN() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.beginPath();
    ctx.arc(312,222,4,0,2*Math.PI,false)
    ctx.fillStyle = "#FFFAFA";
    ctx.fill();
}


function leftEyeBrowN() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "4";
    ctx.beginPath();
    ctx.arc(185,165,15,Math.PI,0,false);
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function rightEyeBrowN() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "4";
    ctx.beginPath();
    ctx.arc(315,165,15,Math.PI,0,false);
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function nose() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "3";
    ctx.beginPath();
    ctx.moveTo(247,279);
    ctx.lineTo(247,286);
    ctx.moveTo(253,279);
    ctx.lineTo(253,286);
    ctx.stroke();
}

function mouthN() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "2";
    ctx.beginPath();
    ctx.arc(210,340,40,Math.PI,0,true);
    ctx.arc(290,340,40,Math.PI,0,true);
    ctx.lineWidth = "2.5";
    ctx.moveTo(250,325);
    ctx.lineTo(250,340);
    ctx.strokeStyle = "#5C0000";
    ctx.stroke();
}

//ANGER
function faceA() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "2";
    ctx.beginPath();
    ctx.arc(250,270,200,0,Math.PI*2,true);
    ctx.moveTo(50,300);
    ctx.fillStyle = "#CD5C5C";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function leftEyeA() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.beginPath();
    ctx.arc(170,200,40,Math.PI,0,true);
    ctx.fillStyle = "#FFFAFA";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function rightEyeA() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.beginPath();
    ctx.arc(330,200,40,Math.PI,0,true);
    ctx.fillStyle = "#FFFAFA";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function innerLeftEyeA() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.beginPath();
    ctx.arc(170,200,30,Math.PI,0,true);
    ctx.fillStyle = "#000000";
    ctx.fill();
}

function innerRightEyeA() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "3";
    ctx.beginPath();
    ctx.arc(330,200,30,Math.PI,0,true);
    ctx.fillStyle = "#000000";
    ctx.fill();
}

function leftEyeBrowA() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "3";
    ctx.beginPath();
    ctx.lineTo(235,200);
    ctx.lineTo(115,180);
    ctx.lineTo(115,200);
    ctx.fillStyle = "#000000";
    ctx.fill();
}

function rightEyeBrowA() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "3";
    ctx.beginPath();
    ctx.lineTo(265,200);
    ctx.lineTo(385,180);
    ctx.lineTo(385,200);
    ctx.fillStyle = "#000000";
    ctx.fill();
}

function nose() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "3";
    ctx.beginPath();
    ctx.moveTo(247,269);
    ctx.lineTo(247,276);
    ctx.moveTo(253,269);
    ctx.lineTo(253,276);
    ctx.stroke();
}

function mouthA() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "3";
    ctx.beginPath();
    ctx.arc(250,380,75,0,Math.PI,true);
    ctx.strokeStyle = "#5C0000";
    ctx.stroke();
}

//SADNESS
function faceS() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "2";
    ctx.beginPath();
    ctx.arc(250,270,200,0,Math.PI*2,true);
    ctx.moveTo(50,300);
    ctx.fillStyle = "#FAEBD7";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function leftEyeS() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "1";
    ctx.beginPath();
    ctx.arc(175,215,30,0,Math.PI*2,true);
    ctx.fillStyle = "#FFFAFA";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function rightEyeS() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "1";
    ctx.beginPath();
    ctx.arc(325,215,30,0,Math.PI*2,true);
    ctx.fillStyle = "#FFFAFA";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function innerLeftEyeS() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.beginPath();
    ctx.moveTo(175,195);
    ctx.arc(175,215,20,5,Math.PI*2,true);
    ctx.fillStyle = "#B0E0E6";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function innerRightEyeS() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.beginPath();
    ctx.moveTo(325,195);
    ctx.arc(325,215,20,5,Math.PI*2,true);
    ctx.fillStyle = "#B0E0E6";
    ctx.fill();
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function leftEyeBrowS() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "3";
    ctx.beginPath();
    ctx.arc(186,207,12,0,Math.PI*2,true);
    ctx.fillStyle = "#000000";
    ctx.fill();
}

function rightEyeBrowS() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "3";
    ctx.beginPath();
    ctx.arc(336,207,12,0,Math.PI*2,true);
    ctx.fillStyle = "#000000";
    ctx.fill();
}

function nose() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "3";
    ctx.beginPath();
    ctx.moveTo(247,269);
    ctx.lineTo(247,276);
    ctx.moveTo(253,269);
    ctx.lineTo(253,276);
    ctx.strokeStyle = "#000000";
    ctx.stroke();
}

function mouthS() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "2";
    ctx.beginPath();
    ctx.arc(250,362,50,0,Math.PI,true);
    ctx.strokeStyle = "#5C0000";
    ctx.stroke();
}

function tear() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "2";
    ctx.beginPath();
    ctx.lineTo(150,280);
    ctx.moveTo(140,280);
    ctx.lineTo(140,278);
    ctx.moveTo(160,280);
    ctx.lineTo(160,278);
    ctx.moveTo(140,280);
    ctx.lineTo(150,255);
    ctx.moveTo(160,280);
    ctx.lineTo(150,255);
    ctx.lineTo(140,280);
    ctx.arc(150,280,10,0,Math.PI,false);
    ctx.strokeStyle = "#000000";
    ctx.stroke();
    ctx.fillStyle = "#5CAEFF";
    ctx.fill();
}

let neutralButton = document.getElementById('neutral');
neutralButton.addEventListener('click',neutralFace);

let angryButton = document.getElementById('anger');
angryButton.addEventListener('click',angryFace);

let sadButton = document.getElementById('sadness');
sadButton.addEventListener('click',sadFace);

function raiseRightBrow() {
    let context = document.getElementById('myCanvas').getContext('2d');
    context.lineWidth = "4";
    context.beginPath();
    context.arc(315,140,15,Math.PI,0,false);
    context.strokeStyle = "#000000";
    context.stroke();
}

function lowerBrowGone() {
    let context = document.getElementById('myCanvas').getContext('2d');
    context.beginPath();
    context.rect(290,147,55,20);
    context.fillStyle = "#FAEBD7";
    context.fill();
}

function mouthChange() {
    let ctx = document.getElementById('myCanvas').getContext('2d');
    ctx.lineWidth = "2";
    ctx.beginPath();
    ctx.arc(250,380,75,0,Math.PI,true);
    ctx.moveTo(175,380);
    ctx.lineTo(325,380);
    ctx.fillStyle = "#B22222";
    ctx.fill();
    ctx.strokeStyle = "#5C0000";
    ctx.stroke();
}

function neutralFace() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    faceN();
    leftEyeN();
    rightEyeN();
    innerLeftEyeN();
    innerRightEyeN();
    leftEyeBrowN();
    rightEyeBrowN();
    nose();
    mouthN();
    defaultStates();
    neutralFaceActive = true;
}

function angryFace() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    faceA();
    leftEyeA();
    rightEyeA();
    innerLeftEyeA();
    innerRightEyeA();
    leftEyeBrowA();
    rightEyeBrowA();
    nose();
    mouthA();
    defaultStates();
    angryFaceActive = true;
}

function sadFace() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    faceS();
    leftEyeS();
    rightEyeS();
    innerLeftEyeS();
    innerRightEyeS();
    leftEyeBrowS();
    rightEyeBrowS();
    nose();
    mouthS();
    tear();
    defaultStates()
    sadFaceActive = true;
}

function neutralFaceRaised() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    faceN();
    leftEyeN();
    rightEyeN();
    innerLeftEyeN();
    innerRightEyeN();
    leftEyeBrowN();
    raiseRightBrow();
    nose();
    mouthN();
    defaultStates();
    neutralFaceActive = true;
    browRaised = true;
}

function angryMouthChange() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    faceA();
    leftEyeA();
    rightEyeA();
    innerLeftEyeA();
    innerRightEyeA();
    leftEyeBrowA();
    rightEyeBrowA();
    nose();
    mouthChange();
    defaultStates();
    angryFaceActive = true;
    angryMouth = true;
}

function raiseBrow() {
    if(neutralFaceActive == true){
        if(browRaised == false){
            neutralFaceRaised();
        }
        else{
            neutralFace();
        }
    }
};

function mouthPink() {
    if(angryFaceActive == true){
        if(angryMouth == false){
            angryMouthChange();
        }
        else{
            angryFace();
        }
    }
};
  
canvas.addEventListener('click', raiseBrow);
canvas.addEventListener('click', mouthPink);