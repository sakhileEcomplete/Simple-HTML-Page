
//function to change the message if the button clicked
function changeMessage() {
  const msg = document.getElementById("message");

  msg.style.opacity = 0;

  setTimeout(() => {
    msg.textContent = "You clicked the button 🎉";
    msg.style.opacity = 1;
  }, 200);
}

function greetUser() {
  const name = document.getElementById("nameInput").value;
  const msg = document.getElementById("message");

  // if the is nothing on the Text field prompt the user to enter the name
  if (name === "") {
    alert("Please enter your name!");
  } else { // else display the name entered
    msg.style.opacity = 0;

    setTimeout(() => {
      msg.textContent = `Hello, ${name}! 👋`;
      msg.style.opacity = 1;
    }, 200);
  }
}