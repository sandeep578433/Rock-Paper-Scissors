let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");

const userScorepara=document.querySelector("#user-score");
const compScorepara=document.querySelector("#comp-score");

const genCompChoice=function()
{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
}
let playGame=function(userchoice)
{
    console.log("user choice =",userchoice);
    const compChoice=genCompChoice();
    console.log("computerchoice =",compChoice);
    if(userchoice===compChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userchoice=="rock")
        {
            //scissors,paper
            userWin= compChoice==="paper"?false:true;
        }
        else if(userchoice=="paper")
        {
            userWin= compChoice=="scissors"?false:true;
        }
        else 
        {
            userWin= compChoice=="rock"?false:true;
        }
        ShowWinner(userWin,userchoice,compChoice);
    }
    
}
const drawGame=function(){
    msg.innerText="Game was Draw";
    msg.style.backgroundColor = "orange";
}
const ShowWinner=function(userWin,userchoice,compChoice){
    if(userWin)
    {
        msg.innerText=` You Win !  Your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        userScore++;
        userScorepara.innerText=userScore;
    }
    else{
        msg.innerText=`You Lose. ${compChoice} beats yours ${userchoice}`;
        msg.style.backgroundColor = "red";
        compScore++;
        compScorepara.innerText=compScore;
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",function(){
        const userchoice=choice.getAttribute("id");
        playGame(userchoice);
    })
});
