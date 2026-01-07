const light = document.getElementById('light-circle');
const timer = document.getElementById('timer');
const startBtn = document.getElementById('startBtn');
const msg = document.getElementById('message');

function changeColor(color, sec) {
  return new Promise(function(resolve) {
    light.style.backgroundColor = color;
    msg.textContent = "";
    let leftTime = sec;
    timer.textContent = leftTime + " seconds left";

    let interval = setInterval(function() {
      leftTime--;
      timer.textContent = leftTime + " seconds left";
    }, 1000);

    setTimeout(function() {
      clearInterval(interval);
      resolve();
    }, sec * 1000);
  });
}

startBtn.addEventListener("click", function() {
  startBtn.disabled = true;
  changeColor("green", 6)
    .then(function() {
      return changeColor("yellow", 2);
    })
    .then(function() {
      return changeColor("red", 6);
    })
    .then(function() {
      light.style.backgroundColor = "";
      timer.textContent = "";
      msg.textContent = "Cycle complete.";
      startBtn.disabled = false;
    });
});

