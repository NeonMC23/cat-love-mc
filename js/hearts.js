// =================================================
// Pixel Hearts
// =================================================


import { pixelRect } from "./utils.js";



let hearts = [];

let timer = 0;



// =================================================
// Init
// =================================================

export function initHearts(){

    hearts = [];

    timer = 0;

}





// =================================================
// Spawn
// =================================================

function spawnHeart(x,y){


    hearts.push({

        x:x,

        y:y,


        size:
        1 +
        Math.floor(Math.random()*2),


        speed:
        0.4 +
        Math.random()*0.4,


        drift:
        Math.random()*Math.PI*2,


        alpha:1,


        life:
        120 +
        Math.random()*80

    });


}





// =================================================
// Draw
// =================================================

export function drawHearts(
    ctx,
    time,
    centerX,
    centerY
){



    timer++;



    // apparition naturelle

    if(timer > 90){


        spawnHeart(

            centerX +
            (Math.random()*30-15),

            centerY

        );


        timer = 0;


    }





    hearts.forEach(h=>{


        h.y -= h.speed;


        h.x +=
        Math.sin(
            time*0.03+h.drift
        )*0.15;



        h.life--;


        h.alpha =
        h.life/180;



        drawPixelHeart(

            ctx,

            h.x,

            h.y,

            h.size,

            h.alpha

        );



    });




    // suppression

    hearts =
    hearts.filter(
        h=>h.life>0
    );


}





// =================================================
// Pixel Heart Shape
// =================================================

function drawPixelHeart(
    ctx,
    x,
    y,
    size,
    alpha
){



    ctx.globalAlpha = alpha;



    const c="#ff0000";



    // ligne haute

    pixelRect(
        ctx,
        x-size*2,
        y,
        size,
        size,
        c
    );


    pixelRect(
        ctx,
        x+size,
        y,
        size,
        size,
        c
    );



    // milieu

    pixelRect(
        ctx,
        x-size*2,
        y+size,
        size*4,
        size,
        c
    );



    // bas

    pixelRect(
        ctx,
        x-size,
        y+size*2,
        size*2,
        size,
        c
    );



    pixelRect(
        ctx,
        x,
        y+size*3,
        size,
        size,
        c
    );



    ctx.globalAlpha=1;


}