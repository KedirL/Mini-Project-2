document.getElementById("startBtn");


function runTest() {
  let score = 0;


  const sleepStr = prompt("How many hours do you sleep per day?");
  const sleepHours = Number(sleepStr.trim());

  if (!isNaN(sleepHours) && sleepHours >= 4) {
    score += 1;
  }

  
  const music = prompt("Do you enjoy music? (yes / no)").trim().toLowerCase();
  if (music === "yes") {
    score += 1;
  }

  
  const tired = prompt("Do you get tired? (yes / no)").trim().toLowerCase();
  if (tired === "yes") {
    score += 1;
  }

 
  const travel = prompt("Do you enjoy traveling? (yes / no)").trim().toLowerCase();
  if (travel === "yes") {
    score += 1;
  }


  const resultBox = document.getElementById("result");

  if (score >= 3) {
    resultBox.textContent = "You are definitely human! 🧑‍🚀";
    resultBox.className = "result-box result-human";
  } else if (score === 2 || score === 1) {
    resultBox.textContent = "Half human, half robot detected 🤖🧍";
    resultBox.className = "result-box result-half";
  } else if (score === 0) {
    resultBox.textContent = "Full robot confirmed! 🤖";
    resultBox.className = "result-box result-robot";
  } else {
    resultBox.textContent = "Something went wrong... try again!";
    resultBox.className = "result-box result-invalid";
  }
}