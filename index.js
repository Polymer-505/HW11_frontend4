// const timerEl = document.querySelector(".timer");
// const messageEl = document.querySelector(".message");

// function startTimer(min, sec) {
//   let timeInSec = min * 60 + sec;
//   function formatTime(sec) {
//     const minutes = Math.floor(sec / 60);
//     const seconds = sec % 60;
//     const display = `${String(minutes).padStart(2, "0")} : ${String(seconds).padStart(2, "0")}`;
//     return display;
//   }
//   function updateTimer() {
//     if (timeInSec > 0) {
//       timeInSec--;
//       timerEl.textContent = formatTime(timeInSec);

//       if (timeInSec === 20) {
//         messageEl.textContent = "Залишилось менше половини часу!";
//       }
//     } else {
//       messageEl.textContent = "Час закінчено";
//     }
//   }
//   timerEl.textContent = formatTime(timeInSec);
//   const timerInterval = setInterval(updateTimer, 1000);
// }
// startTimer(0, 40);

//

const timerEl = document.querySelector(".anotherTimer");
const messageEl = document.querySelector(".anotherMessage");

function startTimer(seconds) {
  let timeInMs = seconds * 1000;

  function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;
    const milliseconds = ms % 1000;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}:${String(milliseconds).padStart(3, "0")}`;
  }

  timerEl.textContent = formatTime(timeInMs);

  const timerInterval = setInterval(() => {
    if (timeInMs > 0) {
      timeInMs -= 4;

      // Запобігаємо виходу в мінус
      if (timeInMs < 0) timeInMs = 0;

      timerEl.textContent = formatTime(timeInMs);

      if (timeInMs <= 10000) {
        timerEl.classList.add("warning");
      }
    } else {
      clearInterval(timerInterval);
      timerEl.classList.remove("warning");
      messageEl.textContent = "Час вийшов!";
    }
  }, 4);
}

startTimer(30);
