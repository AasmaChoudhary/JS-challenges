// let box = document.getElementById("div");
// let redBtn = document.getElementById("red");
// let yellowBtn = document.getElementById("yellow");
// let blueBtn = document.getElementById("blue");
// let greenBtn = document.getElementById("green");
// redBtn.addEventListener("click",function(){
//     box.style.backgroundColor = "red";
// })
// yellowBtn.addEventListener("click",function(){
//     box.style.backgroundColor = "yellow";
// })
// blueBtn.addEventListener("click",function(){
//     box.style.backgroundColor = "blue";
// })
// greenBtn.addEventListener("click",function(){
//     box.style.backgroundColor = "green";
// })

let btn = document.getElementById("btn");
let msg = document.getElementById("message");

btn.addEventListener("click", function () {
    btn.disabled = true;                
    msg.textContent = "Loading message..."; 
    let messagePromise = new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (Math.random() > 0.5) {
                resolve();               
            } else {
                reject();               
            }
        }, 2000);
    });
    messagePromise.then(function () {
          msg.textContent = "Message loaded successfully!";
          msg.style.color = "green";
          btn.disabled = false; 
      })
      .catch(function () {
          msg.textContent = "Something went wrong!";
          msg.style.color = "red";
          btn.disabled = false; 
      })          
});