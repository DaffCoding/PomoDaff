// Time Variables
let seconds;
let minutes;
let timeRemaining;


// Timer Variables
let timer1 = false;
let timer2 = false;
let timer3 = false;


// Pause Variables
let pause = false;
let timeAfterPause;


// Completed Runs Variables
let completedRuns1 = 0;
let completedRuns2 = 0;
let completedRuns3 = 0;


// Interval Variable
let intervalId = null;


// Timers | Timer 1 = 10 Sec / Timer 2 = 2 Min / Timer 3 = 20 Min
document.querySelector('.timer1').addEventListener('click', Timer1) // 10 Sec
document.querySelector('.timer2').addEventListener('click', Timer2) // 2 Min
document.querySelector('.timer3').addEventListener('click', Timer3) // 20 Min


// Updates the display of the timer and completed sessions
function updateDisplay() {
  seconds = timeRemaining % 60;
  minutes = Math.floor(timeRemaining / 60);
  
  document.querySelector('.second-Digit').textContent = String(seconds).padStart(2, '0');
  document.querySelector('.minute-Digit').textContent = String(minutes).padStart(2, '0');
  document.querySelector('.sessions1Completed').textContent = (completedRuns1);
  document.querySelector('.sessions2Completed').textContent = (completedRuns2);
  document.querySelector('.sessions3Completed').textContent = (completedRuns3);
}


// Pauses the timer
function pauseTimer() {
  clearInterval(intervalId);
  updateDisplay();
  intervalId = null;
}


// Continues the timer after pause
function continueTimer() {
  clearInterval(intervalId);



  timeRemaining = timeAfterPause; // 1000 * 1 = Minute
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

function Timer1() {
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

function Timer2() {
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

function Timer3() {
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