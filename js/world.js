import { pixelRect } from "./utils.js";

// =================================================
// World
// =================================================

export let ground = window.innerHeight * 0.72;


// =================================================
// Clouds
// =================================================

export const clouds = [

    { x: 120,  y: 120, size: 1.0 },
    { x: 600,  y: 170, size: 1.4 },
    { x: 1100, y: 100, size: 0.8 }

];



// =================================================
// Sky
// =================================================

export function drawSky(ctx, canvas, time) {

    const cycle =
        (Math.sin(time * 0.0001) + 1) / 2;

    const r = 110 + cycle * 70;
    const g = 60  + cycle * 45;
    const b = 100 + cycle * 60;

    ctx.fillStyle = `rgb(${r},${g},${b})`;

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );



    // Soleil

    const sunX = canvas.width * 0.55;
    const sunY = canvas.height * 0.35;

    ctx.shadowBlur = 70;
    ctx.shadowColor = "#ff9c45";

    ctx.fillStyle = "#ffd66b";

    ctx.beginPath();

    ctx.arc(
        sunX,
        sunY,
        45,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.shadowBlur = 0;



    // Nuages

    clouds.forEach(c => {

        c.x += 0.15;

        if (c.x > canvas.width + 200)
            c.x = -200;

        pixelRect(
            ctx,
            c.x,
            c.y,
            120 * c.size,
            25 * c.size,
            "rgba(255,255,255,.25)"
        );

    });

}



// =================================================
// Mountains
// =================================================

let mountains = [];



export function generateMountains(width) {

    mountains = [];

    ground = window.innerHeight * 0.72;

    for (let x = 0; x <= width; x += 80) {

        const h =
            100 +
            Math.sin(x * 0.008) * 50 +
            Math.sin(x * 0.02) * 20;

        mountains.push({

            x,
            y: ground - h

        });

    }

}



export function drawMountains(ctx) {

    ctx.fillStyle = "#293044";

    ctx.beginPath();

    ctx.moveTo(
        0,
        ground
    );

    mountains.forEach(m => {

        ctx.lineTo(
            m.x,
            m.y
        );

    });

    ctx.lineTo(
        mountains[mountains.length - 1].x,
        ground
    );

    ctx.fill();

}

// =================================================
// Terrain
// =================================================

let terrain = [];



// Génération du sol

export function generateTerrain(width, height) {


    terrain = [];


    const size = 8;



    for(
        let y = ground;
        y < height;
        y += size
    ){


        for(
            let x = 0;
            x < width;
            x += size
        ){



            let r = Math.random();

            let color;



            // -------------------------
            // Surface du biome
            // -------------------------

            if(y === ground){


                // Quelques pixels de dirt

                if(r < 0.04){


                    color = "#765238";


                }

                // Herbe claire

                else if(r < 0.25){


                    color = "#69aa45";


                }

                // Herbe moyenne

                else if(r < 0.65){


                    color = "#58963b";


                }

                // Herbe sombre

                else{


                    color = "#4b8635";


                }


            }



            // -------------------------
            // Sous-sol
            // -------------------------

            else{


                if(r < 0.06){


                    color = "#765238";


                }

                else if(r < 0.30){


                    color = "#4f8c37";


                }

                else{


                    color = "#58963b";


                }


            }



            terrain.push({

                x:x,

                y:y,

                color:color

            });



        }


    }


}





// Rendu du terrain

export function drawTerrain(ctx){


    terrain.forEach(t=>{


        pixelRect(

            ctx,

            t.x,

            t.y,

            8,

            8,

            t.color

        );


    });


}

// =================================================
// Vegetation
// =================================================

let plants = [];
let trees = [];
let rocks = [];



// Génération végétation

export function generateVegetation(width){


    plants = [];



    for(let i = 0; i < 600; i++){



        let r = Math.random();


        let type;

        let height;



        // -------------------------
        // Types de plantes
        // -------------------------


        if(r < 0.45){


            type = "small";

            height =
            5 +
            Math.random()*8;


        }

        else if(r < 0.75){


            type = "grass";

            height =
            12 +
            Math.random()*18;


        }

        else if(r < 0.90){


            type = "tall";

            height =
            30 +
            Math.random()*30;


        }

        else if(r < 0.96){


            type = "flower";

            height =
            12 +
            Math.random()*12;


        }

        else{


            type = "bush";

            height =
            25 +
            Math.random()*30;


        }





        // -------------------------
        // Profondeur
        // -------------------------


        let depth;

        let layer = Math.random();



        if(layer < 0.35){


            depth = 0;

            height *= 0.45;


        }

        else if(layer < 0.75){


            depth = 1;


        }

        else{


            depth = 2;

            height *= 1.35;


        }





        plants.push({


            x:
            Math.random()*width,


            y:
            ground +
            depth*18,


            type,


            height,


            depth,



            phase:
            Math.random()*Math.PI*2,


            speed:
            0.002 +
            Math.random()*0.004



        });



    }


}






// =================================================
// Trees + Rocks generation
// =================================================


export function generateNature(width){


    trees=[];
    rocks=[];



    // -------------------------
    // Trees
    // -------------------------

    for(let i = 0; i < 25; i++){


        let x;


        // Zone centrale réservée aux chats

        do {

            x = Math.random() * width;

        }
        while(
            x > width * 0.35 &&
            x < width * 0.65
        );



        trees.push({

            x:x,

            y:ground,


            height:
            70+
            Math.random()*60,


            size:
            20+
            Math.random()*20,


            phase:
            Math.random()*Math.PI*2,


            depth:
            Math.random()

        });



    }




    // -------------------------
    // Rocks
    // -------------------------

    for(let i=0;i<80;i++){


        rocks.push({


            x:
            Math.random()*width,


            y:
            ground+
            Math.random()*120,


            size:
            4+
            Math.random()*12,


            depth:
            Math.random()


        });


    }


}







// Rendu végétation

export function drawVegetation(ctx,time){



    plants

    .sort((a,b)=>a.depth-b.depth)

    .forEach(p=>{



        let wind = Math.sin(

            time*p.speed + p.phase

        );



        let sway =
            wind *
            (
                2 +
                p.height/20
            );



        ctx.save();



        ctx.globalAlpha =

            p.depth === 0 ?

            0.55 :

            p.depth === 1 ?

            0.85 :

            1;



        ctx.translate(

            p.x,

            p.y

        );



        ctx.rotate(

            sway*0.02

        );





        // -------------------------
        // Petite herbe
        // -------------------------


        if(p.type === "small"){


            pixelRect(

                ctx,

                0,

                -p.height,

                2,

                p.height,

                "#3d7c2d"

            );


        }





        // -------------------------
        // Herbe normale
        // -------------------------


        if(p.type === "grass"){


            pixelRect(

                ctx,

                -1,

                -p.height,

                3,

                p.height,

                "#4f9637"

            );



            pixelRect(

                ctx,

                3,

                -p.height+5,

                2,

                p.height-5,

                "#69aa43"

            );


        }





        // -------------------------
        // Grande herbe
        // -------------------------


        if(p.type === "tall"){


            pixelRect(

                ctx,

                -2,

                -p.height,

                3,

                p.height,

                "#39752b"

            );



            pixelRect(

                ctx,

                2,

                -p.height+8,

                3,

                p.height-8,

                "#63a63f"

            );


        }





        // -------------------------
        // Fleur
        // -------------------------


        if(p.type === "flower"){


            pixelRect(

                ctx,

                0,

                -p.height,

                3,

                p.height,

                "#438331"

            );



            pixelRect(

                ctx,

                -4,

                -p.height-5,

                8,

                8,

                "#e87b9c"

            );


        }





        // -------------------------
        // Buisson
        // -------------------------


        if(p.type === "bush"){


            pixelRect(

                ctx,

                -10,

                -15,

                20,

                15,

                "#326e2b"

            );



            pixelRect(

                ctx,

                -6,

                -24,

                12,

                10,

                "#4a9136"

            );


        }



        ctx.restore();


        ctx.globalAlpha = 1;



    });


}



export function drawNature(ctx,time){



    // profondeur

    let objects=[

        ...rocks.map(r=>({
            ...r,
            type:"rock"
        })),

        ...trees.map(t=>({
            ...t,
            type:"tree"
        }))

    ];



    objects
    .sort((a,b)=>a.depth-b.depth)
    .forEach(o=>{



        ctx.save();



        ctx.globalAlpha =
        o.depth < 0.35 ?
        0.6 :
        1;



        ctx.translate(
            o.x,
            o.y
        );



        // -------------------------
        // Rocks
        // -------------------------

        if(o.type==="rock"){


            pixelRect(

                ctx,

                -o.size/2,

                -o.size/2,

                o.size,

                o.size,

                "#707070"

            );


            pixelRect(

                ctx,

                -o.size/3,

                -o.size/2,

                o.size/2,

                o.size/3,

                "#929292"

            );


        }






        // -------------------------
        // Trees
        // -------------------------

        if(o.type==="tree"){



            let wind =
            Math.sin(
                time*0.003+
                o.phase
            );



            // tronc


            pixelRect(

                ctx,

                -5,

                -o.height,

                10,

                o.height,

                "#68452b"

            );



            // feuillage


            pixelRect(

                ctx,

                -o.size,

                -o.height-20,

                o.size*2,

                35,

                "#2f702b"

            );


            pixelRect(

                ctx,

                -o.size+5+wind*2,

                -o.height-35,

                o.size*2-10,

                20,

                "#438b35"

            );



        }



        ctx.restore();


        ctx.globalAlpha=1;


    });



}