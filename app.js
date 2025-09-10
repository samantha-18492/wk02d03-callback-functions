console.log("Testing");

//define a function that echoes out a string to the console
function notifyUser() {
  console.log("notifyUser function was called!");
}

notifyUser(); // this invokes "notifyUserfunction was called!" to the console

//define a function  that takes a single argument
function myAwesomeFunction(notifyUserCallback) {
  console.log("Running myAwesomeFunction... doing complex tasks...");
  console.log("Complex task complete. I will notify the user");
  notifyUserCallback();
}

myAwesomeFunction(notifyUser); // results in:
//Running myAwesome....
//Complex task ..
//notifyUser function was called!

//we can also pass an anonymous function as a callback - often used in event handlers
myAwesomeFunction(function () {
  console.log("notify");
});
// results in:
// Running myAwesome..
// Complex task ..
// notify

//we can pass more than one function e.g. one to run on success and one to run on failure
function myAwesomeFunction1(onSuccessCallback, onFailureCallback) {
  console.log("Running myAwesome Function");
  console.log("Complex task complete");

  const success = Math.random() > 0.5; //randomly choose if success is true or false
  if (success) {
    onSuccessCallback({
      message: "This is  the  message of success",
    });
  } else {
    onFailureCallback();
  }
}

function onAwesomeSuccess(data) {
  console.log("It was  successful: ", data.message);
}

function onAwesomeFailure() {
  console.log("It failed :(");
}

myAwesomeFunction1(onAwesomeSuccess, onAwesomeFailure);
