
let wins = 0;
let losses = 0;

document.getElementById("flipBtn").addEventListener("click", flipCoin);

function flipCoin() {
  let coin = Math.random() < 0.5 ? "Heads" : "Tails";
  let resultText = "You got " + coin + "! ";
  
  if (coin === "Heads") {
    resultText += "You win!";
    wins++;
  } else {
    resultText += "You lose!";
    losses++;
  }
  
  document.getElementById("result").textContent = resultText;
  document.getElementById("wins").textContent = wins;
  document.getElementById("losses").textContent = losses;
}

