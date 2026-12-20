let userScore=0;
let compScore=0;
const choices= document.querySelectorAll(".choice");
const msg= document.querySelector("#msg")
const userScorePara=document.querySelector("#user_score");
const compScorePara=document.querySelector("#comp_score");

const drawGame = ( )=> {
    msg.innerText="Game was draw! Play Again :)";
    msg.style.backgroundColor="black";
}

const showWinner=(userWin,userChoice,compChoice) => {
    if(userWin){
        msg.innerText=`You Wins! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
        userScore++;
        userScorePara.innerText =userScore
    }
    else{
        msg.innerText=`You lost!  ${compChoice} beats  your ${userChoice}` ;
        msg.style.backgroundColor="red";
        compScore++;
        compScorePara.innerText=compScore
    }

}

const playGame= (userChoice) => {
console.log("User choose" ,userChoice)
const compChoice= genCompchoice();
console.log("Comp choose " ,compChoice);

if(userChoice === compChoice){
    drawGame();
}
    else{
        let userWin= true;
        if(userChoice === "rock" && compChoice === "paper"){
            console.log("Computer Wins!")
        userWin=false;
        }
        else if(userChoice === "paper" && compChoice ==="rock"){
        console.log("User Wins!");
        
        }
        else if( userChoice=== "rock" && compChoice === "scissor"){
        console.log("User Wins!");
        
        }
        else if(userChoice === "paper" && compChoice === "scissor"){
            console.log("Computer Wins!")
        userWin=false;
        }
        else if( userChoice=== "scissor" && compChoice=== "rock"){
        console.log("Computer Wins!")
        userWin=false;
        }
        else if( userChoice === "scissor" && compChoice=== "paper"){
        console.log("User Wins!");
        
        }
        showWinner(userWin,userChoice,compChoice);
    }




}
const genCompchoice=() =>{
    const options=["rock", "paper", "scissor"];
    const randIdx=Math.floor(Math.random() *3);
    return options[randIdx];
}


choices.forEach((choice) =>{
    choice.addEventListener("click" , ( ) => {
        const userChoice=choice.getAttribute("id");
    playGame(userChoice)
    });
});

