console.log("Welcome To Number Shooter Game");

//sounds select

const popSound = new Audio("./assets/audio/balloon_pop.wav");

const wrongSound = new Audio("./assets/audio/wrong.wav");

const startSound = new Audio("./assets/audio/start.mp3");

const resultSound = new Audio("./assets/audio/result.mp3");


let startBtn = document.querySelector("#startBtn");
console.log(startBtn);

let numbersArray = [];

//Target
let targetElem = document.querySelector("#target");
console.log(targetElem)
let target = (Math.floor(Math.random() * 9)) + 1;
console.log("target :", target);

//scoreboard
// const scoreCard = {
//     target : target,
//     score : 0
// }

// console.log(scoreCard);

//help in result 

let resultContainer = document.querySelector(".result-container");


let hasLoaded = false;
document.addEventListener("DOMContentLoaded", () => {
  if (!hasLoaded) {
    loadNumbers(targetElem, target);
    hasLoaded = true;
  }
})



let numbersContainer = document.querySelector(".numbers-container")

let outerContainer = document.querySelector(".outer-container")



//Timer
let timer = document.querySelector("#timer");
console.log(timer);

let scoreElem = document.querySelector("#score");


let finalResult = document.querySelector("#finalResult")

let finalScore = 0;



function loadNumbers(targetElem, target){

    targetElem.innerText = `Target : ${target}`;


    console.log("numbers load hone ka kaam hoga");
    let number;

    if(window.innerWidth <= 500){
        for(let i = 0; i< 50; i++){

        number = (Math.floor(Math.random() * 9)) + 1;
        // console.log(number);
    
        numbersArray.push(number);
    
        }

    }else {

        for(let i = 0; i< 100; i++){

        number = (Math.floor(Math.random() * 9)) + 1;
        // console.log(number);
    
        numbersArray.push(number);
    
    }
    }

    

    arrayTOui(numbersArray);
    
    return numbersArray;

}


// console.log(numbersArray);
// console.log(numbersArray.length)




function arrayTOui(numbersArray){
    numbersArray.map((item)=>{
        // console.log(item);
        let p_number = document.createElement("p");
        p_number.setAttribute("class", "balloon");
        p_number.innerText = `${item}`;
        // console.log("p_number:", p_number);

        numbersContainer.append(p_number)

    })

}

//timer contol idhar hua hai
function contolTimer(){
    console.log("Timer ka kaam start hoga");
    let count = 60;
    let secondsTimer = setInterval(function(){
        count = count - 1;
        if(count === 0){
            count = `0`;
            clearInterval(secondsTimer);

            showResult(finalScore);
        }
        // console.log(count);
        timer.innerHTML = `Timer : ${count} seconds`;
    }, 1000);


}


// working of target and score




//game start button dabane par


startBtn.addEventListener("click", ()=>startGame(target));
function startGame(target){

    startSound.play();

    startBtn.style.backgroundColor = "green";
    startBtn.style.color = "white";
    console.log("start button click kiya gya");

    contolTimer();

    console.log(target);

    numbersContainer.addEventListener("click", function(e){

        
        if((e.target).classList.contains("balloon")){
            
            console.log(`${e.target}`);
            console.log(`${e.target.innerText}`);

            if(e.target.innerText == target){
                finalScore = finalScore + 1000;
                (e.target).style.backgroundColor = "green";
                popSound.play();
                
                (e.target).style.visibility = "hidden";
    
            }
            else{
                wrongSound.play();
                (e.target).style.backgroundColor = "red";
                finalScore = finalScore - 999;

            }

            console.log(finalScore);

            scoreElem.innerText = `Score : ${finalScore}`;
        }

        e.stopPropagation();





    })


console.log(finalScore);
}


function showResult(finalScore){
    console.log("show RESULT CHALAO");
    console.log(finalScore);

    resultSound.play();

finalResult.innerText = `your score is : ${finalScore}😎`;
resultContainer.style.display = "flex";


}






    






