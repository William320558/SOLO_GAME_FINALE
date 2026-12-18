
var c = document.querySelector(`canvas`)
var ctx = c.getContext(`2d`)
var fps = 1000/60
var timer = setInterval(main, fps)

function main()
{
    ctx.clearRect(0,0,c.width,c.height); 
    state()
}

//setup
var state;
var button = new GameObject();
var button2 = new GameObject();
var button2Skin = { image: document.getElementById("tman"), x: 1, y: 1, moveX: 0, moveY: 0 };
var button3 = new GameObject();
var button3Skin = { image: document.getElementById("kitty"), x: 1, y: 1, moveX: 0, moveY: 0 };
var avatar = new GameObject();
var avatarSkin = { image: document.getElementById("wigi"), x: 1, y: 1, moveX: 0, moveY: 0 };
var ground = new GameObject();
var sky = new GameObject();
var platform = new GameObject();
var wall = new GameObject();
var wall2 = new GameObject();
var level = new GameObject();
var enemy = new GameObject();
var enemySkin = { image: document.getElementById("goomb"), x: 1, y: 1, moveX: 0, moveY: 0 };
var moveDirection = { x: 1, y: 1 };




function init()
{
    state = menu

    avatar.color = `green`;
    avatar.x = 100;
    avatar.y = 300;
    avatar.w = 25;
    avatar.h = 40;

    enemy.color = `red`;
    enemy.x = 700;
    enemy.y = 300;
    enemy.w = 5;
    enemy.h = 5;

    level.x = 0; 
    level.y = 0;

    ground.color = `brown`;
    ground.w = c.width/2 - 50;
    ground.h = c.height*.25;
    ground.y = c.height - ground.h/2;
    ground.x = ground.w/2;
    ground.world = level

    sky.color = `lightblue`;
    sky.w = c.width*2;
    sky.h = c.height*2;
    sky.x = c.width;
    sky.y = c.height;

    platform.w = c.width/2 - 50;
    platform.h = c.height*.25;
    platform.y = c.height - ground.h/2;
    platform.x = c.width/2 + 250;
    platform.color = `brown`
    platform.world = level

    wall.h = 50;
    wall.w = 50;
    wall.color = `gold`
    wall.x = 250;
    wall.y = 150;
    wall.world = level

    wall2.h = 500;
    wall2.w = 100;
    wall2.color = `lightblue`
    wall2.x = -40;
    wall2.y = 125;
    wall2.world = level

    button2.y = c.height/2 + 100;
    button3.y = c.height/2 + 100;
    button3.x = c.width/2 + 100;

}

init();

/*---------------Game Screens (states)----------------*/
function menu()
{
    ctx.fillStyle = "black";
    ctx.font = "50px Arial";
    let text = "My Cool Game"
    ctx.fillText(text, c.width/2 - (ctx.measureText(text).width/2), c.height/2 -100);
    if(clicked(button))
    {
        state = game;
    }
    button.render()
}

function win()
{
    ctx.fillStyle = "black";
    ctx.font = "50px Arial";
    let text = "Try again?"
    ctx.fillText(text, c.width/2 - (ctx.measureText(text).width/2), c.height/2 -100);
    ctx.fillStyle = "black";
    ctx.font = "50px Arial";
    let text2 = "You win!"
    ctx.fillText(text2, c.width/2 - (ctx.measureText(text2).width/2), c.height/2 -200);

    if(clicked(button2))
    {
        avatar.x = 100;
        avatar.y = 300;
        state = menu;
        
    }
    button2.render()
    ctx.drawImage(button2Skin.image, button2.x + 50, button2.y + 50, -100, -100);
}
function lose()
{
 ctx.fillStyle = "black";
 ctx.font = "50px Arial";
 let text = "Try again?"
 ctx.fillText(text, c.width/2 - (ctx.measureText(text).width/2), c.height/2 -100);
 ctx.fillStyle = "black";
 ctx.font = "50px Arial";
 let text2 = "You lose!"
 ctx.fillText(text2, c.width/2 - (ctx.measureText(text2).width/2), c.height/2 -200);

    if(clicked(button3))
    {
        avatar.x = 100;
        avatar.y = 300;
        state = menu;
        
    }
    button3.render()
    ctx.drawImage(button3Skin.image, button3.x + 50, button3.y + 50, -100, -100);
}

function game()
{
    if(sp == true && avatar.canJump == true)
    {
        avatar.canJump = false;
        avatar.vy = -25;
    }

    if(a == true)
    {
        avatar.vx += -1;
    }
    if(d == true)
    {
        avatar.vx += 1;
    }

    avatar.vx *= .85;
    avatar.vy += 1;
    avatar.move();

    //used to move the level. 
    var offset = {x:avatar.vx, y:avatar.vy}

    while(ground.isOverPoint(avatar.bottom()))
    {
        avatar.vy = 0;
        avatar.y--;
        offset.y--;
        avatar.canJump = true;
    }
    while(platform.isOverPoint(avatar.bottom()) && avatar.vy >= 0)
    {
        avatar.vy = 0;
        avatar.y--;
        offset.y--;
        avatar.canJump = true;
    }
    while(wall.isOverPoint(avatar.right()) && avatar.vx >= 0)
    {
        avatar.vx = 0;
        avatar.x--;
        offset.x--;
    }

    while(wall2.isOverPoint(avatar.left()) && avatar.vx <= 0)
    {
        avatar.vx = 0;
        avatar.x++;
        offset.x++;
    }

     var offset = {x:enemy.vx, y:enemy.vy}

    while(ground.isOverPoint(enemy.bottom()))
    {
        enemy.vy = 0;
        enemy.y--*2;
        offset.y--*2;
    }
    while(platform.isOverPoint(enemy.bottom()) && enemy.vy >= 0)
    {
        enemy.vy = 0;
        enemy.y--*2;
        offset.y--*2;
    }
    while(wall.isOverPoint(enemy.right()) && enemy.vx >= 0)
    {
        enemy.vx = 0;
        enemy.x--*2;
        offset.x--*2;
    }

    if (enemy.x < 25) {
        enemy.x = c.width + 1;
    }
    if (enemy.y > c.height + 25) {
        enemy.y = -25;
    }
    if (enemy.y < -25) {
        enemy.y = c.height + 25;
    }

    // if (enemy.y > c.height - 25 || enemy.y < 0) {
    //             // boxstartPoint.y = -25;
    //             moveDirection.y *= -1;
    //         }

    //         if (enemy.x > c.width - 25 || enemy.x < 0) {
    //             // boxstartPoint.x = -25;
    //             moveDirection.x *= -1;
    //         }

    //         enemy.x -= moveDirection.x;
    //         enemy.y += moveDirection.y;


    // while(wall2.isOverPoint(enemy.left()) && enemy.vx <= 0)
    // {
    //     enemy.vx = 0;
    //     enemy.x++*2;
    //     offset.x++*2;
    // }

// Enemy collision
    // if (avatarSkin.x = enemySkin.x ); {
    //      state = lose;
    //  }
    // if (avatar.y = enemy.y) {
    //     //   state = lose;
    //  }



    /*-------Level movement threshold----*/
    //if(avatar.x > 500 || avatar.x < 300)
    //{
        //Level movement code
        //level.x -= offset.x;
        //avatar.x -= offset.x;
        //level.y -= offset.y;
        //avatar.y -= offset.y;
    //}

    /*----- Camera Code -----------
        var dx = c.width/2 - avatar.x
        var dy = c.height/2 - avatar.y
        
        level.x += dx*.05; 
        avatar.x += dx*.05; 
        level.y += dy*.15; 
        avatar.y += dy*.15; 
    //----------------------------*/
    

    sky.render();
    ground.render();
    platform.render();
    wall.render();
    wall2.render();
    avatar.render();
    enemy.render();
    enemy.x -= 5;
    enemy.y -= 5;

    if(avatar.x > c.width){
        state = win;
    }
    if(avatar.y > c.height){
        state = lose;
    }

    ctx.drawImage(avatarSkin.image, avatar.x-25, avatar.y-25, 50, 50)
    ctx.drawImage(enemySkin.image, enemy.x-25, enemy.y-25, 50, 50);
    
    
    
}



