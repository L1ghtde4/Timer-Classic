const outputMin = document.getElementById("output-min");
const outputSec = document.getElementById("output-sec");
const btnMin = document.getElementById("btn-min");
const Btns = document.getElementById("btns");

const buttonSound = new Audio("./button.mp3");
const endTimerSound = new Audio("./endTimer.mp3");

let interval;
let altInterval;

Btns.addEventListener("click", (e) => {
  let target = e.target;
  let dataFullPos = target.dataset.pos;
  let Sec = Number(outputSec.textContent);
  let Min = Number(outputMin.textContent);

  //SoundEffect for button
  buttonSound.play();

  function endReverseTimer() {
    clearInterval(altInterval);
    endTimerSound.play();
  }

  function normalizeTime() {
    if (Sec === 60) {
      Sec = 0;
      Min++;
    }
  }

  function updateOutputs() {
    outputMin.textContent = formatTime(Min);
    outputSec.textContent = formatTime(Sec);
  }

  //Timer with start
  if (!!target.dataset.action) {
    if (target.dataset.action == "min") {
      Min++;
      outputMin.textContent = Min;
    } else if (target.dataset.action == "sec") {
      Sec++;
      outputSec.textContent = Sec;
    }
    normalizeTime();
    updateOutputs();
  }

  //Checking
  if (!target.dataset.pos) return;
  if ((Sec || Min > 0) && target.dataset.pos === "stop") {
    target.dataset.pos = "runReverse";
  }

  if ((Sec > 0 || Min > 0) && target.dataset.pos == "runReverse") {
    target.dataset.pos = "stopReverse";

    altInterval = setInterval(() => {
      if (Sec == 0) {
        Min--;
        Sec = 60;
        updateOutputs();
      }
      Sec--;
      outputSec.textContent = Sec;

      if (Sec == 0 && Min == 0) {
        endReverseTimer();
      }
    }, 1000);
  } else if (target.dataset.pos == "stopReverse") {
    Min = 0;
    Sec = 0;
    updateOutputs();

    clearInterval(altInterval);
    target.dataset.pos = "stop";
    return;
  }

  // Classic Timer without start
  console.log(target, dataFullPos);

  if (target.dataset.pos == "stop") {
    target.dataset.pos = "play";

    interval = setInterval(() => {
      Sec++;
      outputSec.textContent = Sec;
      normalizeTime();
      updateOutputs();
    }, 1000);
  } else if (target.dataset.pos == "play") {
    Min = 0;
    Sec = 0;
    updateOutputs();

    clearInterval(interval);
    target.dataset.pos = "stop";
  }
});

function formatTime(value) {
  return value.toString().padStart(2, "0");
}
