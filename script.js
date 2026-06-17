const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let rocketX = 250;
const rocketY = 650;

let asteroids = [];
let score = 0;
let gameOver = false;

document.addEventListener("keydown", e=>{
    if(gameOver) return;

    if(e.key==="ArrowLeft" && rocketX>20)
        rocketX-=20;

    if(e.key==="ArrowRight" && rocketX<480)
        rocketX+=20;
});

function spawnAsteroid(){
    asteroids.push({
        x:Math.random()*460+20,
        y:-20
    });
}

function drawRocket(){
    ctx.fillStyle="white";

    ctx.beginPath();
    ctx.moveTo(rocketX,rocketY-20);
    ctx.lineTo(rocketX-15,rocketY+20);
    ctx.lineTo(rocketX+15,rocketY+20);
    ctx.closePath();
    ctx.fill();
}

function update(){

    if(gameOver) return;

    ctx.clearRect(0,0,500,700);

    // Stars
    ctx.fillStyle="white";
    for(let i=0;i<80;i++){
        ctx.fillRect(Math.random()*500,Math.random()*700,2,2);
    }

    drawRocket();

    if(Math.random()<0.03)
        spawnAsteroid();

    ctx.fillStyle="gray";

    for(let i=asteroids.length-1;i>=0;i--){

        let a=asteroids[i];

        a.y+=5;

        ctx.beginPath();
        ctx.arc(a.x,a.y,15,0,Math.PI*2);
        ctx.fill();

        if(
            a.x>rocketX-20 &&
            a.x<rocketX+20 &&
            a.y>rocketY-20 &&
            a.y<rocketY+20
        ){
            gameOver=true;
            alert("Game Over!\nScore: "+score);
            location.reload();
        }

        if(a.y>720){
            asteroids.splice(i,1);
            score++;
            document.getElementById("score").innerText="Score: "+score;
        }
    }

    requestAnimationFrame(update);
}

update();