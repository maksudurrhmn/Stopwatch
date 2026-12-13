// ==============================
// DOM Elements
// ==============================

const timerDisplay = document.querySelector('#timer-display');

const stopBtn = document.querySelector('#stopBtn');
const startBtn = document.querySelector('#startBtn');
const resetBtn = document.querySelector('#resetBtn');

// ==============================
// Timer State
// ==============================

let startTime = 0;
let elapsedTime = 0;
let timerId = null;

// ==============================
// Format Time
// ==============================

const formatTime = (time) => {
  const totalMilliseconds = Math.floor(time);

  const hours = Math.floor(totalMilliseconds / 3600000);
  const minutes = Math.floor((totalMilliseconds % 3600000) / 60000);
  const seconds = Math.floor((totalMilliseconds % 60000) / 1000);
  const milliseconds = Math.floor((totalMilliseconds % 1000) / 10);

  const format = (value) => String(value).padStart(2, '0');

  return `${format(hours)} : ${format(minutes)} : ${format(seconds)} : ${format(milliseconds)}`;
};

// ==============================
// Update Display
// ==============================

const updateDisplay = () => {
  const currentTime = performance.now() - startTime;
  const totalTime = elapsedTime + currentTime;

  timerDisplay.textContent = formatTime(totalTime);
};

// ==============================
// Start Stopwatch
// ==============================

const startTimer = () => {
  if (timerId !== null) {
    return;
  }

  startTime = performance.now();

  timerId = setInterval(updateDisplay, 10);

  startBtn.disabled = true;
  stopBtn.disabled = false;
};

// ==============================
// Stop Stopwatch
// ==============================

const stopTimer = () => {
  if (timerId === null) {
    return;
  }

  elapsedTime += performance.now() - startTime;

  clearInterval(timerId);
  timerId = null;

  timerDisplay.textContent = formatTime(elapsedTime);

  startBtn.disabled = false;
  stopBtn.disabled = true;
};

// ==============================
// Reset Stopwatch
// ==============================

const resetTimer = () => {
  clearInterval(timerId);
  timerId = null;

  startTime = 0;
  elapsedTime = 0;

  timerDisplay.textContent = '00 : 00 : 00 : 00';

  startBtn.disabled = false;
  stopBtn.disabled = true;
};

// ==============================
// Event Listeners
// ==============================

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

// Initialize Button States
resetTimer();
