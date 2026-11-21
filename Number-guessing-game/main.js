function makeNumber(){
  return Math.floor(Math.random() * 100) + 1;
}

function getGuess(){
    const guessNum = Number(guessField.value);

    guessField.value = "";

    guesslen.push(guessNum);

    lastGuessField.textContent = `前回の予想：${guesslen.join(" ")}`;
    
    if(guessNum < randomNum){
        resultField.textContent = "はずれ!";
        changeBackgroundColor("worng");
        lastResultField.textContent = "予想が小さすぎます！";
    }
    else if(guessNum > randomNum){
        resultField.textContent = "はずれ!";
        changeBackgroundColor("worng");
        lastResultField.textContent = "予想が大きすぎます！";
    }
    else if(guessNum === randomNum){
        resultField.textContent = "おめでとう!正解です！";
        changeBackgroundColor("correct");
        lastResultField.textContent ="";
        setGameOver(true);
        return;
    }

    if(guesslen.length >= 10){
        resultField.textContent = "!!!GAME OVER!!!";
        lastResultField.textContent ="";
        setGameOver(true);
    }
    
}

function changeBackgroundColor(result){
    resultField.classList.toggle("is-correct",result === "correct");
    resultField.classList.toggle("is-worng",result === "worng");
}


function setGameOver(isOver) {
    continueButton.hidden = !isOver;   
    guessField.disabled = isOver;      
    submitButton.disabled = isOver;
}
function continueGame(){
    setGameOver(false);
    resultField.textContent = "";
    lastGuessField.textContent = "";
    randomNum = makeNumber();
    guesslen.length = 0;
}


let randomNum = makeNumber();
const lastResultField = document.querySelector(".lastResult");
const resultField = document.querySelector(".result");
const lastGuessField = document.querySelector(".lastGuess");
const submitButton = document.querySelector(".submit");
const continueButton = document.querySelector(".continue");
const guessField = document.querySelector("input");
const guesslen = [];

console.log(randomNum);



submitButton.addEventListener("click",() => getGuess());
continueButton.addEventListener("click",() => continueGame());