
function getComputerChoice(){
   const result = Math.random();
    if (result < 0.33){
       return('rock');
    }
    else if (result >= 0.33 && result <= 0.66){
       return('paper');
    }
     else{ 
        return('scissors');
    }
};


function getHumanChoice(){
    let user = prompt('what is your choice?')
    return user
};


let humanScore =0;
let computerScore =0;

function playRound(humanChoice, computerChoice) {
    
    humanChoice = humanChoice.toLowerCase()
    if (humanChoice===computerChoice){
        console.log('this round is a tie')
    }  else if (humanChoice==='rock' && computerChoice==='scissors'){
        humanScore +=1
        console.log ('you win this round')
    } else if (humanChoice==='paper' && computerChoice==='rock'){
        humanScore +=1
        console.log ('you win this round')
    } else if (humanChoice==='scissors' && computerChoice==='paper'){
        humanScore +=1
        console.log ('you win this round')
    } else {
        computerScore +=1
        console.log ('computer wins this round')
    }
  };
  
  function playGame(){
    for (i=0; i<5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        console.log(playRound(humanSelection, computerSelection));
    }
    if (humanScore>computerScore){
        return('you win the game')
    } else if (humanScore<computerScore){
        return('computer wins the game')
    } else {
        return('the game is a tie')
    }
;
  }