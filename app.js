let user_Score = 0;
let comp_Score = 0;
 // access all div
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorpar = document.querySelector("#user-score");
const compScorpar = document.querySelector("#comp-score");

const genarteComptChoice = () => {
  const option = ["rock", "paper", "scissor"];
  const randIx = Math.floor(Math.random() * 3);
  return option[randIx];
};
// winner function
const showWinnr = (userwin, user_choice, computCho) => {
  if (userwin) {
    user_Score++;
    userScorpar.innerText = user_Score;
    msg.innerText = `You Win! your ${user_choice} beats the ${computCho}`;
    msg.style.backgroundColor = "green";
     msg.style.color="red";
     
  } else {
    // lose area
    comp_Score++;
    compScorpar.innerText = comp_Score;
    msg.innerText = `You loss ${computCho} beats your ${user_choice}`;
    msg.style.backgroundColor = "red";
     msg.style.color="yellow";
  }
};

 // draw functiion
const drawGame = () => {
  msg.innerText = "please try again the game was draw";
  msg.style.backgroundColor = "yellow";
  msg.style.color="blue";
};

// user and computer  choice 
const play_Game = (user_choice) => {
  const computCho = genarteComptChoice();
  if (user_choice === computCho) {
    drawGame();
  } else {
    let userwin = true;
    if (user_choice === "rock") {
      userwin = computCho === "paper" ? false : true;
    } else if (user_choice === "paper") {
      userwin = computCho === "scissor" ? false : true;
    } else {
      userwin = computCho === "rock" ? false : true;
    }
    // call winner function
    showWinnr(userwin, user_choice, computCho);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const user_choice = choice.getAttribute("id");

    play_Game(user_choice);
  });
});
