let num1 = game.askForNumber("Enter 1st number", 3)
let num2 = game.askForNumber("Enter 2nd number", 3)
let num3 = game.askForNumber("Enter 3rd number", 3)

let highest = num1

if (num2 > highest) {
    highest = num2
}
if (num3 > highest) {
    highest = num3
}

game.splash("Highest number is:", highest)

