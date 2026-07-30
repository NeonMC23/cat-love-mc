import {
    ground,
    clouds,
    generateMountains,
    drawMountains,
    generateTerrain,
    drawTerrain,
    generateVegetation,
    drawVegetation,
    drawSky,
    generateNature,
    drawNature
} from "./world.js";

import { drawCat } from "./cats.js";

import {
    drawParticles,
    initParticles
} from "./particles.js";

import {
    drawSunLight,
    drawFog,
    drawVignette
} from "./shader.js";

import {
    initHearts,
    drawHearts
} from "./hearts.js";



// =================================================
// Canvas
// =================================================

const canvas = document.getElementById("scene");


if(!canvas){

    throw new Error(
        "Canvas #scene introuvable"
    );

}


const ctx = canvas.getContext("2d");


ctx.imageSmoothingEnabled = false;




function resizeCanvas(){


    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;


}



resizeCanvas();




// =================================================
// Time
// =================================================

let time = 0;





// =================================================
// World Init
// =================================================

function initWorld(){


    generateMountains(
        canvas.width
    );


    generateTerrain(
        canvas.width,
        canvas.height
    );


    generateVegetation(
        canvas.width
    );


    initParticles(
        canvas.width,
        canvas.height
    );

    generateNature(
        canvas.width
    );

    initHearts();


}



initWorld();





// =================================================
// Resize
// =================================================

window.addEventListener(
    "resize",
    ()=>{


        resizeCanvas();


        initWorld();


    }
);







// =================================================
// Main Loop
// =================================================

function draw(){


    time++;



    ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

    );





    // -------------------------
    // Sky
    // -------------------------

    drawSky(

        ctx,

        canvas,

        time

    );






    // -------------------------
    // World
    // -------------------------

    drawMountains(
        ctx
    );


    drawTerrain(
        ctx
    );



    drawVegetation(

        ctx,

        time

    );


    drawNature(
        ctx,

        time
    );






    // -------------------------
    // Cats
    // -------------------------

    drawCat(

        ctx,

        time,

        canvas.width / 2 - 60,

        ground - 120,

        "#d98235"

    );



    drawCat(

        ctx,

        time,

        canvas.width / 2 + 20,

        ground - 120,

        "#202020"

    );







    // -------------------------
    // Particles
    // -------------------------

    drawParticles(

        ctx,

        canvas.height

    );



    drawHearts(

    ctx,

    time,

    canvas.width/2,

    ground-150

    );



    drawFog(
    ctx,
    canvas
    );


    drawSunLight(
        ctx,
        canvas,
        time
    );


    drawVignette(
        ctx,
        canvas
    );





    requestAnimationFrame(
        draw
    );


}



draw();