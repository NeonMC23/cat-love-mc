// =================================================
// Utils
// =================================================


// Dessin pixelisé

export function pixelRect(
    ctx,
    x,
    y,
    w,
    h,
    color
){


    ctx.fillStyle = color;


    ctx.fillRect(

        Math.floor(x),

        Math.floor(y),

        w,

        h

    );


}