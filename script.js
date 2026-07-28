var deg=Math.PI/180;


function player(x,y,z,rx,ry) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.rx = rx;
    this.ry = ry;
   
}

var map = [
    // === (границы и пол) ===
    [0,0,-1000,0,0,0,2000,300,"Patterns/background.jpg"],
    [0,0,1000,0,0,0,2000,300,"Patterns/background.jpg"],
    [1000,0,0,0,90,0,2000,300,"Patterns/background.jpg"],
    [-1000,0,0,0,90,0,2000,300,"Patterns/background.jpg"],
    [0,100,0,90,0,0,2000,2000,"Patterns/grass.jpg"],

    // === Внутренние стены (оригинал + дубль для толщины) ===
    // Стена 1 
    [0,-10,-150,0,0,0,368,250,"Patterns/1.png"],
    [0,-10,-145,0,0,0,368,250,"Patterns/1.png"], // смещение по Z +5 (нормаль Z)

    // Стена 3
    [-360,-10,-150,0,0,0,368,250,"Patterns/1.png"],
    [-360,-10,-145,0,0,0,368,250,"Patterns/1.png"],

    // Стена 4 (rY=90 → нормаль по X)
    [-544,-10,-334,0,90,0,368,250,"Patterns/1.png"],
    [-539,-10,-334,0,90,0,368,250,"Patterns/1.png"], 

    // Стена 5
    [-544,-10,-695,0,90,0,368,250,"Patterns/1.png"],
    [-539,-10,-695,0,90,0,368,250,"Patterns/1.png"],

    // Стена 6 (rY=0 → нормаль по Z)
    [-360,-10,-875,0,0,0,368,250,"Patterns/1.png"],
    [-360,-10,-870,0,0,0,368,250,"Patterns/1.png"],

    // Стена 7
    [-180,-10,-695,0,90,0,368,250,"Patterns/1.png"],
    [-175,-10,-695,0,90,0,368,250,"Patterns/1.png"],

    // Стена 8
    [-270,-10,-515,0,0,0,184,250,"Patterns/1.png"],
    [-270,-10,-510,0,0,0,184,250,"Patterns/1.png"],

    // Стена 9
    [-80,-10,-240,0,90,0,184,250,"Patterns/1.png"],
    [-75,-10,-240,0,90,0,184,250,"Patterns/1.png"],

    // Стена 10
    [-200,-10,-240,0,90,0,184,250,"Patterns/1.png"],
    [-195,-10,-240,0,90,0,184,250,"Patterns/1.png"],

    // Стена 11
    [-325,-10,-330,0,0,0,250,250,"Patterns/1.png"],
    [-325,-10,-325,0,0,0,250,250,"Patterns/1.png"],

    // Стена 12
    [-80,-10,-810,0,90,0,368,250,"Patterns/1.png"],
    [-75,-10,-810,0,90,0,368,250,"Patterns/1.png"],

   
    [360,-10,-150,0,0,0,368,250,"Patterns/1.png"],
    [360,-10,-145,0,0,0,368,250,"Patterns/1.png"],

    [544,-10,-334,0,90,0,368,250,"Patterns/1.png"],
    [539,-10,-334,0,90,0,368,250,"Patterns/1.png"],

    [544,-10,-695,0,90,0,368,250,"Patterns/1.png"],
    [539,-10,-695,0,90,0,368,250,"Patterns/1.png"],

    [360,-10,-875,0,0,0,368,250,"Patterns/1.png"],
    [360,-10,-870,0,0,0,368,250,"Patterns/1.png"],

    [180,-10,-695,0,90,0,368,250,"Patterns/1.png"],
    [175,-10,-695,0,90,0,368,250,"Patterns/1.png"],

    [270,-10,-515,0,0,0,184,250,"Patterns/1.png"],
    [270,-10,-510,0,0,0,184,250,"Patterns/1.png"],

    [80,-10,-240,0,90,0,184,250,"Patterns/1.png"],
    [75,-10,-240,0,90,0,184,250,"Patterns/1.png"],

    [200,-10,-240,0,90,0,184,250,"Patterns/1.png"],
    [195,-10,-240,0,90,0,184,250,"Patterns/1.png"],

    [325,-10,-330,0,0,0,250,250,"Patterns/1.png"],
    [325,-10,-325,0,0,0,250,250,"Patterns/1.png"],

    [80,-10,-810,0,90,0,368,250,"Patterns/1.png"],
    [75,-10,-810,0,90,0,368,250,"Patterns/1.png"],


    [0,-10,150,0,0,0,368,250,"Patterns/1.png"],
    [0,-10,145,0,0,0,368,250,"Patterns/1.png"],

    [-360,-10,150,0,0,0,368,250,"Patterns/1.png"],
    [-360,-10,145,0,0,0,368,250,"Patterns/1.png"],

    [-544,-10,334,0,90,0,368,250,"Patterns/1.png"],
    [-539,-10,334,0,90,0,368,250,"Patterns/1.png"],

    [-544,-10,695,0,90,0,368,250,"Patterns/1.png"],
    [-539,-10,695,0,90,0,368,250,"Patterns/1.png"],

    [-360,-10,875,0,0,0,368,250,"Patterns/1.png"],
    [-360,-10,870,0,0,0,368,250,"Patterns/1.png"],

    [-180,-10,695,0,90,0,368,250,"Patterns/1.png"],
    [-175,-10,695,0,90,0,368,250,"Patterns/1.png"],

    [-270,-10,515,0,0,0,184,250,"Patterns/1.png"],
    [-270,-10,510,0,0,0,184,250,"Patterns/1.png"],

    [-80,-10,240,0,90,0,184,250,"Patterns/1.png"],
    [-75,-10,240,0,90,0,184,250,"Patterns/1.png"],

    [-200,-10,240,0,90,0,184,250,"Patterns/1.png"],
    [-195,-10,240,0,90,0,184,250,"Patterns/1.png"],

    [-325,-10,330,0,0,0,250,250,"Patterns/1.png"],
    [-325,-10,325,0,0,0,250,250,"Patterns/1.png"],

    [-80,-10,810,0,90,0,368,250,"Patterns/1.png"],
    [-75,-10,810,0,90,0,368,250,"Patterns/1.png"],


    [360,-10,150,0,0,0,368,250,"Patterns/1.png"],
    [360,-10,145,0,0,0,368,250,"Patterns/1.png"],

    [544,-10,334,0,90,0,368,250,"Patterns/1.png"],
    [539,-10,334,0,90,0,368,250,"Patterns/1.png"],

    [544,-10,695,0,90,0,368,250,"Patterns/1.png"],
    [539,-10,695,0,90,0,368,250,"Patterns/1.png"],

    [360,-10,875,0,0,0,368,250,"Patterns/1.png"],
    [360,-10,870,0,0,0,368,250,"Patterns/1.png"],

    [180,-10,695,0,90,0,368,250,"Patterns/1.png"],
    [175,-10,695,0,90,0,368,250,"Patterns/1.png"],

    [270,-10,515,0,0,0,184,250,"Patterns/1.png"],
    [270,-10,510,0,0,0,184,250,"Patterns/1.png"],

    [80,-10,240,0,90,0,184,250,"Patterns/1.png"],
    [75,-10,240,0,90,0,184,250,"Patterns/1.png"],

    [200,-10,240,0,90,0,184,250,"Patterns/1.png"],
    [195,-10,240,0,90,0,184,250,"Patterns/1.png"],

    [325,-10,330,0,0,0,250,250,"Patterns/1.png"],
    [325,-10,325,0,0,0,250,250,"Patterns/1.png"],

    [80,-10,810,0,90,0,368,250,"Patterns/1.png"],
    [75,-10,810,0,90,0,368,250,"Patterns/1.png"],
    

]

var coins = [
    [-300,50,-200,0,0,0,75,75,"Patterns/coin.png"],
    [-900,50,100,0,0,0,75,75,"Patterns/coin.png"],
    [900,50,900,0,0,0,75,75,"Patterns/coin.png"]
]

var keys = [
    [900,50,-900,0,0,0,75,75,"Patterns/key.png"],
    [900,50,300,0,0,0,75,75,"Patterns/key.png"],
    [-400,50,400,0,0,0,75,75,"Patterns/key.png"]
]

//variables for movement
var PressLeft = 0;
var PressRight = 0;
var PressForward = 0;
var PressBack = 0;
var PressUp = 0;
var PressFast=1;
var MouseX=0;
var MouseY=0;
var container = document.getElementById("container");
var lock = false;
var coinSound = new Audio;
coinSound.src = "Sounds/bonus.mp3"
var keySound = new Audio;
keySound.src = "Sounds/bonus.mp3";
var buttonSound = new Audio;
buttonSound.src = "Sounds/click.mp3";
var canlock = false;

container.onclick = function() {
    if (canlock) container.requestPointerLock();
}

//locked mouse listener
document.addEventListener("pointerlockchange", (event) => {
    lock = !lock;
})

// if the key is pressed
document.addEventListener("keydown", (event) => {
    if (event.key == "ArrowUp") {
        PressForward = 1;
    }
    if (event.key == "ArrowDown") {
        PressBack = 1;
    }
    if (event.key == "ArrowLeft") {
        PressLeft = 1;
    }
    if (event.key =="ArrowRight") {
        PressRight = 1;
    }
    if (event.keyCode == 32) {
        PressUp = 1;
    }
    if (event.key =="q") {
        PressFast=5;
    }
if (event.key == "r") {
    pawn.x =0;
    pawn.y = 0;
    pawn.z =0;
    }
    if (event.key == "e") {
        pawn.x =50;
        pawn.y = 50;
        pawn.z =50;
    }
    if (event.key == "t") {
        pawn.x =-500;
        pawn.y = 50;
        pawn.z =50;
    }


})

// if the key is realised
document.addEventListener("keyup", (event) => {
    if (event.key == "ArrowUp") {
        PressForward = 0;
    }
    if (event.key == "ArrowDown") {
        PressBack = 0;
    }
    if (event.key == "ArrowLeft") {
        PressLeft = 0;
    }
    if (event.key == "ArrowRight") {
        PressRight = 0;
    }
    if (event.keyCode == 32) {
        PressUp = 0;
    }
    if (event.key == "q") {
        PressFast = 1;
}
if (event.key == "r") {
    pawn.x =0;
    pawn.y = 0;
    pawn.z =0;
}
if (event.key == "e") {
    pawn.x =500;
    pawn.y = 50;
    pawn.z =50;
}

if (event.key == "t") {
    pawn.x =-500;
    pawn.y = 50;
    pawn.z =50;
}

document.addEventListener("mousemove", (event)=>{
     MouseX=event.movementX;
     MouseY=event.movementY;
})
})

var pawn = new player(0,0,0,0,0);
var world = document.getElementById("world");

function update() {
    //count movement

   dx=(PressRight-PressLeft)*Math.cos(pawn.ry*deg)-(PressForward - PressBack)*Math.sin(pawn.ry*deg);
   dz=-(PressRight-PressLeft)*Math.sin(pawn.ry*deg)-(PressForward-PressBack)*Math.cos(pawn.ry*deg);
  //  dx = (PressRight - PressLeft);
  //  dz = (PressForward - PressBack);
    dy = -PressUp;
    drx=MouseY;
    dry=-MouseX;
    MouseX=MouseY=0;
    
    //add movement to the coordinates
    pawn.x = pawn.x + dx*PressFast;
    pawn.y = pawn.y + dy*PressFast;
    pawn.z =pawn.z + dz*PressFast;
    if (lock) {
        pawn.rx = pawn.rx + drx;
        pawn.ry = pawn.ry + dry;
    }
    console.log(MouseY);

    //change the coordinates of the world
    world.style.transform ="translateZ(600px)"+"rotateX(" +(- pawn.rx )+ "deg)"+"rotateY(" +(-pawn.ry )+"deg)"+"translate3d(" + (-pawn.x) + "px," + (-pawn.y) + "px," + (-pawn.z) + "px)";
}

function CreateNewWorld() {
    CreateSquares(map,"wall");
//   for (i = 0; i < map.length; i++) {

//         //create rectangles and styles
//         let newElement = document.createElement("div");
//         newElement.className = "square";
//         newElement.id = "square" + i;
//         newElement.style.width = map[i][6] + "px";
//         newElement.style.height = map[i][7] + "px";
//         newElement.style.backgroundColor = map[i][8];
//         newElement.style.backgroundImage = "url(" + map[i][8] + ")";
//         newElement.style.opacity = map[i][9];
//         newElement.style.transform = "translate3d(" + (600 - map[i][6]/2 + map[i][0]) + "px," + (400 - map[i][7]/2 + map[i][1]) + "px," + map[i][2] + "px)" + 
//         "rotateX(" + map[i][3] + "deg)" + "rotateY(" + map[i][4] + "deg)" + "rotateZ(" + map[i][5] + "deg)";

//         //insert rectangles into the world
//         world.append(newElement);

//     }
}

function CreateSquares(squares,string) {
    for (i = 0; i < squares.length; i++) {

        //create rectangles and styles
        let newElement = document.createElement("div");
        newElement.className = "square";
        newElement.id = string + i;
        newElement.style.width = squares[i][6] + "px";
        newElement.style.height = squares[i][7] + "px";
        newElement.style.backgroundColor = squares[i][8];
        newElement.style.backgroundImage = "url(" + squares[i][8] + ")";
        newElement.style.opacity = squares[i][9];
        newElement.style.transform = "translate3d(" + (600 - squares[i][6]/2 + squares[i][0]) + "px," + (400 - squares[i][7]/2 + squares[i][1]) + "px," + squares[i][2] + "px)" + 
        "rotateX(" + squares[i][3] + "deg)" + "rotateY(" + squares[i][4] + "deg)" + "rotateZ(" + squares[i][5] + "deg)";

        //insert rectangles into the world
        world.append(newElement);

    }
}

function interact(squares,string,squareSound) {
    for (i = 0; i < squares.length; i++) {
        let dis = (squares[i][0] - pawn.x)**2 +
                    (squares[i][1] - pawn.y)**2 +
                    (squares[i][2] - pawn.z)**2;
        let is = (squares[i][6])**2;
        console.log(dis,is);
        if (dis < is) {
            squareSound.play();
            document.getElementById(string + i).style.display = "none";
            squares[i][0] = 100000;
        }
    }
}

function rotate(squares,string,ra) {
    for (i = 0; i < squares.length; i++) {
        squares[i][4] = squares[i][4] + ra;
        document.getElementById(string + i).style.transform = "translate3d(" + (600 - squares[i][6]/2 + squares[i][0]) + "px," + (400 - squares[i][7]/2 + squares[i][1]) + 
        "px," + squares[i][2] + "px)" + "rotateX(" + squares[i][3] + "deg)" + "rotateY(" + squares[i][4] + "deg)" + "rotateZ(" + squares[i][5] + "deg)";
    }
}


function repeatForever() {
    update ();
    interact(coins, "coin",coinSound);
    interact(keys, "key",keySound);
    rotate(coins,"coin",0.5);
    rotate(keys,"key",0.5);
}

