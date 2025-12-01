// create global variables up here
let foobar = 500;
let autoX = 0;
let autoY = 0;
let setting = 3;
let ball = {
            xLocation: 0,
            yLocation: 0
        }



function setup() { // only when game loads
    createCanvas(windowWidth, windowHeight);
     ball = {
            xLocation: width * 0.5,
            yLocation: height * 0.5,
        }

}

function draw() { // this is a built-in forever loop
    background("lightblue");


    if (setting == 1) {
        strokeWeight(0)
        fill("red")
        ellipse(mouseX, mouseY, 50, 50);
    } else if (setting == 2) {
        strokeWeight(0)
        fill("blue")
        ellipse(autoX, autoY, 50, 50);
        autoY++;
        autoX += 3;
    } else if (setting == 3) {
        strokeWeight(0)
        fill("green")
        ellipse(ball.xLocation, ball.yLocation, 50, 50);
        if (mouseX > ball.xLocation) {
            ball.xLocation = ball.xLocation + 1;
        } else if (mouseX < ball.xLocation) {
          ball.xLocation = ball.xLocation - 1;  
        }
    }



}