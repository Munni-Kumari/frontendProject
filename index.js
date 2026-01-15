

let rollno=prompt ("pls enter roll no.");
   console.log(rollno)
const max = parseInt(prompt("Enter the max number"));
const random = Math.floor(Math.random() * max) + 1;

let guess = prompt("Guess the number");

while (true) {
    if (guess == "quit") {
        console.log("User quit");
        break;
    }

    let num = parseInt(guess);   // store number separately

    if (num == random) {
        console.log("You are right. Congrats!!");
        break;
    } else if (num < random) {
        guess = prompt("Your guess was too small. Please try again");
    } else if (num > random) {
        guess = prompt("Your guess was too large. Please try again");
    }
}
