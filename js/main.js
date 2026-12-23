// Time Variables
let seconds;
let minutes;
let timeRemaining;


// Timer Variables
let timerSwitch1 = false;
let timerSwitch2 = false;
let timerSwitch3 = false;


// Pause Variables
let pause = false;


// Completed Runs Variables
let completedRuns1 = 0;
let completedRuns2 = 0;
let completedRuns3 = 0;
const completedRunsTotal = (completedRuns1 + completedRuns2 + completedRuns3);

function updateCompletedRuns() {
  if (timerSwitch1 === true) {
    completedRuns1++;
  }
  if (timerSwitch2 === true) {
    completedRuns2++;
  }
  if (timerSwitch3 === true) {
    completedRuns3++;
  }
}


// Interval Variable
let intervalId = null;


// Timers | Timer 1 = 10 Sec / Timer 2 = 2 Min / Timer 3 = 20 Min
document.querySelector('.timer1').addEventListener('click', Timer1) // 10 Sec
document.querySelector('.timer2').addEventListener('click', Timer2) // 2 Min
document.querySelector('.timer3').addEventListener('click', Timer3) // 20 Min

document.querySelector('.start').addEventListener('click', continueTimer) // Start Timer
document.querySelector('.pause').addEventListener('click', pauseTimer) // Pause Timer
// Updates the display of the timer and completed sessions
function updateDisplay() {
  seconds = timeRemaining % 60;
  minutes = Math.floor(timeRemaining / 60);
  
  document.querySelector('.second-digit').textContent = String(seconds).padStart(2, '0');
  document.querySelector('.minute-digit').textContent = String(minutes).padStart(2, '0');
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
  
  intervalId = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      updateCompletedRuns();
      updateDisplay();
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}

function updateCompletedRuns() {
  if (timer1 === true) {
    completedRuns1++;
  }
  if (timer2 === true) {
    completedRuns2++;
  }
  if (timer3 === true) {
    completedRuns3++;
  }
}

// Timer 1: 10 Seconds
function Timer1() {
  clearInterval(intervalId);
  activeTimerReset();
  timer1 = true;
  timeRemaining = 10; // 1000 * 1 = second
  updateDisplay();
}
// Timer 2: 2 Minutes
function Timer2() {
  clearInterval(intervalId);
  activeTimerReset();
  timer2 = true;
  timeRemaining = 120; // 1000 * 1 = second
  updateDisplay();
}
// Timer 3: 20 Minutes
function Timer3() {
  clearInterval(intervalId);
  timer3 = true;
  timer1 = false;
  timer2 = false;
  timeRemaining = 1200; // 1000 * 1 = second
  updateDisplay();
}
// When a new timer is selected, it'll remove all active timers.
function activeTimerReset() {
  timer1 = false;
  timer2 = false;
  timer3 = false;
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