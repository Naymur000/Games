let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
 
const drawGame = () => {
    console.log("Game was draw. Play again");
    msg.innerText = "Game was draw. Play again";
    msg.style.backgroundColor = "#081b30";
};

const showWinner = (userWin, userchoice, compChoice) => {
    if (userWin)
    {
        userscore++;
        userScorePara.innerText = userscore;
        msg.innerText = `You win! Your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor = "Green";
    }
    else{
        compscore++;
        compScorePara.innerText = compscore;
        msg.innerText = `You lose. ${compChoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "Red";
    }
};

const genCompChoice = () => {
    const options = ["rock" , "paper" , "scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
};

const playGame = (userchoice) => {
    console.log("user choice = ",userchoice);

    const compChoice = genCompChoice();
    console.log("computer choice = ", compChoice);

    if (userchoice === compChoice)
    {
        drawGame();
    }
    else
    {
        let userWin = true;
        if (userchoice === "rock")
        {
            if (compChoice === "paper")
            {
                userWin = false;
            }
            else
            {
                userWin = true;
            }
        }
        else if (userchoice === "paper")
        {
            if (compChoice === "scissors")
            {
                userWin = false;
            }
            else
            {
                userWin = true;
            }
        }
        else
        {
            if (compChoice === "paper")
            {
                userWin = true;
            }
            else
            {
                userWin = false;
            }
        }
        showWinner(userWin, userchoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice, );
    })
});

