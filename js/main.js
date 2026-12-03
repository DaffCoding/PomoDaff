let timeRemaining;

let seconds;
let minutes;

let completedRuns = 0;

let intervalId = null;

document.querySelector('.timer1').addEventListener('click', timer1Start)
document.querySelector('.timer2').addEventListener('click', timer2Start)
document.querySelector('.timer3').addEventListener('click', timer3Start)

function updateDisplay() {
  seconds = timeRemaining % 60;
  minutes = Math.floor(timeRemaining / 60);
  
  
  document.querySelector('.second-Digit').textContent = String(seconds).padStart(2, '0');
  document.querySelector('.minute-Digit').textContent = String(minutes).padStart(2, '0');
  // document.querySelector('.minute-ones').textContent = (minuteOnes);
  // document.querySelector('.minute-tens').textContent = (minuteTens);
  document.querySelector('.sessionsCompleted').textContent = (completedRuns);
}

function timer1Start() {
  clearInterval(intervalId);
  

  timeRemaining = 120; // 1000 * 1 = Minute

  
  intervalId = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      completedRuns++;
      updateDisplay();
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}

function timer2Start() {
  clearInterval(intervalId);
  

  timeRemaining = 300; // 1000 * 1 = Minute

  
  intervalId = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      completedRuns++;
      updateDisplay();
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}

function timer3Start() {
  clearInterval(intervalId);
  

  timeRemaining = 600; // 1000 * 1 = Minute

  
  intervalId = setInterval(() => {
    timeRemaining--;
    updateDisplay();
    
    if (timeRemaining <= 0) {
      completedRuns++;
      updateDisplay();
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 1000);
}