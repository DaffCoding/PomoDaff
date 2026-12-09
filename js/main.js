let seconds;
let minutes;

let timeRemaining;
let timeAfterPause;

let completedRuns1 = 0;
let completedRuns2 = 0;
let completedRuns3 = 0;

let intervalId = null;

document.querySelector('.timer1').addEventListener('click', startTimer1)
document.querySelector('.timer2').addEventListener('click', startTimer2)
document.querySelector('.timer3').addEventListener('click', startTimer3)

function updateDisplay() {
  seconds = timeRemaining % 60;
  minutes = Math.floor(timeRemaining / 60);
  
  document.querySelector('.second-Digit').textContent = String(seconds).padStart(2, '0');
  document.querySelector('.minute-Digit').textContent = String(minutes).padStart(2, '0');
  document.querySelector('.sessions1Completed').textContent = (completedRuns1);
  document.querySelector('.sessions2Completed').textContent = (completedRuns2);
  document.querySelector('.sessions3Completed').textContent = (completedRuns3);
}




function continueTimer() {
  clearInterval(intervalId);

  timeRemaining = 10; // 1000 * 1 = Minute
  updateDisplay();
  
  intervalId = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      completedRuns1++;
      updateDisplay();
      window.alert("Ding! Think less Loko");
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}

function startTimer1() {
  clearInterval(intervalId);

  timeRemaining = 10; // 1000 * 1 = second
  updateDisplay();
  
  intervalId = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      completedRuns1++;
      updateDisplay();
      window.alert("Ding! Think less Loko");
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}

function startTimer2() {
  clearInterval(intervalId);
  

  timeRemaining = 120; // 1000 * 1 = second
  updateDisplay();
  
  intervalId = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      completedRuns2++;
      updateDisplay();
      window.alert("Ding! This your limit, no mas!");
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}

function startTimer3() {
  clearInterval(intervalId);
  

  timeRemaining = 600; // 1000 * 1 = second
  updateDisplay();
  
  intervalId = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      completedRuns3++;
      updateSessions();
      updateDisplay();
      window.alert("Ding! Break time loko!");
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}

// function continueTimer() {
//   clearInterval(intervalId);

//   timeRemaining = 10; // 1000 * 1 = Minute
//   updateDisplay();
  
//   intervalId = setInterval(() => {
//     timeRemaining--;
//     updateDisplay();
    
//     if (timeRemaining <= 0) {
//       completedRuns1++;
//       updateDisplay();
//       window.alert("Ding! Think less Loko");
//       clearInterval(intervalId);
//       intervalId = null;
//     }
//   }, 1000);
// }