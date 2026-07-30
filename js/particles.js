// =================================================
// Particles / Fireflies
// =================================================


import { pixelRect } from "./utils.js";



let particles = [];



// =================================================
// Init
// =================================================

export function initParticles(width,height){


    particles = [];



    for(let i = 0; i < 100; i++){


        particles.push({


            x:
            Math.random()*width,


            y:
            Math.random()*height,



            speed:
            0.15 +
            Math.random()*0.5,



            size:
            2 +
            Math.random()*2,



            drift:
            Math.random()*Math.PI*2,



            phase:
            Math.random()*Math.PI*2


        });


    }


}






// =================================================
// Draw
// =================================================

export function drawParticles(ctx,height){



    particles.forEach(p=>{



        // mouvement vertical

        p.y -= p.speed;



        // petit mouvement horizontal

        p.x += Math.sin(

            p.phase

        ) * 0.15;



        p.phase += 0.01;





        // reset

        if(p.y < -10){


            p.y = height + 10;


            p.x = Math.random()*ctx.canvas.width;


        }






        pixelRect(

            ctx,

            p.x,

            p.y,

            p.size,

            p.size,

            "rgba(255,230,130,.8)"

        );



    });


}