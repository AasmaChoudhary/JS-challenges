let button = document.getElementById("btn");
let msg = document.getElementById("message");


function change(){
    return new Promise(function(resolve, reject) {
    setTimeout(function() {
      if (Math.random() > 0.5){
        resolve();               
      } 
      else{
        reject();               
      }
    },2000);
    })
}

button.addEventListener("click", async function () {
  button.disabled = true;                
  msg.textContent = "Loading message..."; 

  try {
    await change();
    msg.textContent = "Message loaded successfully!";
    msg.style.color = "green";
    button.disabled = false;
  }
  catch {
    msg.textContent = "Something went wrong!";
    msg.style.color = "red";
    button.disabled = false;
  }
});

