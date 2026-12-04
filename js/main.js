

let seconds;
let minutes;

let timeRemaining;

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
}

function updateSessions1() {
  document.querySelector('.sessions1Completed').textContent = (completedRuns1);
}
function updateSessions2() {
  document.querySelector('.sessions2Completed').textContent = (completedRuns2);
}
function updateSessions3() {
  document.querySelector('.sessions3Completed').textContent = (completedRuns3);
}

function startTimer1() {
  clearInterval(intervalId);
  

  timeRemaining = 60; // 1000 * 1 = Minute

  
  intervalId = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      completedRuns1++;
      updateDisplay();
      updateSessions1();
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}
function startTimer2() {
  clearInterval(intervalId);
  

  timeRemaining = 300; // 1000 * 1 = Minute

  
  intervalId = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      completedRuns2++;
      updateSessions2();
      updateDisplay();
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}
function startTimer3() {
  clearInterval(intervalId);
  

  timeRemaining = 600; // 1000 * 1 = Minute

  
  intervalId = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      completedRuns3++;
      updateSessions3();
      updateDisplay();
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}