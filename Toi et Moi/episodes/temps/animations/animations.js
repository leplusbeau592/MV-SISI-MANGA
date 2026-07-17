function fleurAnimation(){

    console.log("🌸 Les fleurs bougent doucement");

}


function apparition(element){

    element.style.opacity = 0;

    let op = 0;

    let animation = setInterval(()=>{

        op += 0.05;

        element.style.opacity = op;


        if(op >= 1){

            clearInterval(animation);

        }

    },50);

}



function mouvementPersonnage(nom){

    console.log("🚶 " + nom + " marche dans la scène");

}



function effetLumiere(){

    console.log("✨ Les lumières brillent doucement");

}