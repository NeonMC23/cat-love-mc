// =================================================
// Simple Canvas Shaders
// =================================================



// Lumière coucher de soleil

export function drawSunLight(ctx, canvas, time){


    let gradient =
    ctx.createLinearGradient(
        0,
        0,
        0,
        canvas.height
    );


    gradient.addColorStop(
        0,
        "rgba(255,180,100,0.05)"
    );


    gradient.addColorStop(
        0.6,
        "rgba(255,140,80,0.08)"
    );


    gradient.addColorStop(
        1,
        "rgba(255,80,40,0.18)"
    );



    ctx.fillStyle = gradient;


    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

}




// Brume distance

export function drawFog(ctx,canvas){



    let fog =
    ctx.createLinearGradient(
        0,
        canvas.height*0.35,
        0,
        canvas.height
    );



    fog.addColorStop(
        0,
        "rgba(255,200,150,0)"
    );


    fog.addColorStop(
        1,
        "rgba(255,180,120,0.12)"
    );



    ctx.fillStyle=fog;



    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


}







// Vignette

export function drawVignette(ctx,canvas){



    let vignette =
    ctx.createRadialGradient(

        canvas.width/2,
        canvas.height/2,
        canvas.height*0.3,

        canvas.width/2,
        canvas.height/2,
        canvas.height*0.8

    );



    vignette.addColorStop(
        0,
        "rgba(0,0,0,0)"
    );


    vignette.addColorStop(
        1,
        "rgba(0,0,0,0.35)"
    );



    ctx.fillStyle=vignette;



    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );



}