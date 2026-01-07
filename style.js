// let textInput = document.getElementById("textInput");
// let displayText = document.getElementById("displayText");
// let textColorBtn = document.getElementById("textColorBtn");
// let bgColorBtn = document.getElementById("bgColorBtn");
// let bigTextBtn = document.getElementById("bigTextBtn");

// textInput.addEventListener("input",function(){
//   displayText.textContent = textInput.value;
// })

// textColorBtn.addEventListener("click", function () {
//   if (displayText.style.color === "blue") {
//     displayText.style.color = "black";       
//     textColorBtn.textContent = "Add Text Color";
//   } else {
//     displayText.style.color = "blue";      
//     textColorBtn.textContent = "Remove Text Color";
//   }
// });
// bgColorBtn.addEventListener("click", function () {
//   if (displayText.style.backgroundColor === "yellow") {
//     displayText.style.backgroundColor = "";  
//     bgColorBtn.textContent = "Add Background Color";
//   } else {
//     displayText.style.backgroundColor = "yellow"; 
//     bgColorBtn.textContent = "Remove Background Color";
//   }
// });
// bigTextBtn.addEventListener("click", function () {
//   if (displayText.style.fontSize === "24px") {
//     displayText.style.fontSize = "16px";    
//     bigTextBtn.textContent = "Make Text Bigger";
//   } else {
//     displayText.style.fontSize = "24px";
//     bigTextBtn.textContent = "Make Text Normal";
//   }
// });

// let button =  document.getElementById("btn");
// button.addEventListener("click", function () {
//   button.textContent = "Processing...";
//   button.disabled = true;
//   setTimeout(function (){
//     button.textContent = "Done!"
//     setTimeout(function (){
//       button.textContent = "Click Me!";
//       button.disabled = false;
//     },1000);
//   },2000);
// });

// let counterDisplay = document.getElementById("counterDiv");
// let startBtn = document.getElementById("startBtn");
// let pauseBtn = document.getElementById("pauseBtn");
// let resetBtn = document.getElementById("resetBtn");
// let count = 0;
// let setId = null;
// startBtn.addEventListener("click", function(){
//   setId = setInterval(function(){
//     counterDisplay.textContent = count;
//     count = count + 1;
//   },1000)
//   startBtn.disabled = true;
//   pauseBtn.disabled = false;
// })

// pauseBtn.addEventListener("click",function(){
//     if (pauseBtn.textContent === "Pause"){
//       clearInterval(setId)
//       pauseBtn.textContent = "Resume"
//     }
//     else{
//       pauseBtn.textContent = "Pause";
//       setId = setInterval(function(){
//         counterDisplay.textContent = count;
//         count = count + 1;
//       },1000)
//     }
// })
// resetBtn.addEventListener("click", () => {
//     clearInterval(setId);
//     count = 0;
//     counterDisplay.textContent = count;

//     startBtn.disabled = false;
//     pauseBtn.disabled = true;
//     pauseBtn.textContent = "Pause";
// });
// let promise = new Promise(function(resolve, reject) {
//   setTimeout(function() {
//     resolve("Hello after 2 seconds");
//   }, 2000);
// });

// promise
//   .then(function(msg) {
//     console.log(msg);
//   })
//   .catch(function(err) {
//     console.log(err);
//   });
function delayedMessage() {
  let promise = new Promise(function(resolve, reject) {
    setTimeout(function() {
      resolve("Hello after 2 seconds");
    }, 2000);
  });
  return promise;
}
delayedMessage().then(function(msg) {
  console.log(msg);
});