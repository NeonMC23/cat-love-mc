// =================================================
// Cats
// =================================================


import { pixelRect } from "./utils.js";



// =================================================
// Draw Cat
// =================================================

export function drawCat(
    ctx,
    time,
    x,
    y,
    color
){



    // Respiration

    const breathe =
        Math.sin(time * 0.005) * 2;



    // Queue

    const tail =
        Math.sin(time * 0.004) * 6;





    // -------------------------
    // Ombre
    // -------------------------

    pixelRect(

        ctx,

        x - 12,

        y + 75,

        70,

        8,

        "rgba(0,0,0,.35)"

    );






    // -------------------------
    // Corps
    // -------------------------

    pixelRect(

        ctx,

        x,

        y + 20 + breathe,

        45,

        55,

        color

    );






    // -------------------------
    // Tête
    // -------------------------

    pixelRect(

        ctx,

        x + 5,

        y,

        35,

        30,

        color

    );







    // -------------------------
    // Oreilles
    // -------------------------

    pixelRect(

        ctx,

        x + 5,

        y - 10,

        10,

        12,

        color

    );



    pixelRect(

        ctx,

        x + 25,

        y - 10,

        10,

        12,

        color

    );








    // -------------------------
    // Queue
    // -------------------------

    pixelRect(

        ctx,

        x + 43,

        y + 45 + tail,

        8,

        30,

        color

    );





}