// ===================================
// MV & Sisi - Manga romantique
// Script principal
// ===================================


// Chapitre actuel
let chapitre = 1;


// Case actuelle
let caseActuelle = 0;


// Dialogues du manga
const dialogues = [

    {
        personnage: "MV",
        texte: "Bonjour Sisi 😊 Je suis content de te voir aujourd'hui."
    },

    {
        personnage: "Sisi",
        texte: "Salut MV ❤️ Moi aussi, je suis heureuse de passer du temps avec toi."
    },

    {
        personnage: "MV",
        texte: "Regarde ce jardin 🌸 Les fleurs sont magnifiques."
    },

    {
        personnage: "Sisi",
        texte: "Oui, cet endroit est vraiment beau. J'aime les moments calmes comme celui-ci."
    },

    {
        personnage: "MV",
        texte: "J'espère qu'on aura encore beaucoup de beaux souvenirs."
    },

    {
        personnage: "Sisi",
        texte: "Moi aussi 😊 Chaque moment est spécial."
    }

];



// Afficher un dialogue
function afficherDialogue(){


    let bulle = document.querySelector(".bulle");


    if(bulle){


        bulle.innerHTML =
        dialogues[caseActuelle].personnage
        + " : "
        + dialogues[caseActuelle].texte;


    }


}



// Passer à la case suivante
function prochaineCase(){


    caseActuelle++;


    if(caseActuelle >= dialogues.length){

        caseActuelle = 0;

    }


    afficherDialogue();


}



// Bouton suite du chapitre
function suite(){


    chapitre++;


    caseActuelle = 0;


    alert(
        "❤️ Chapitre "
        + chapitre
        + " commence..."
    );


    afficherDialogue();


}



// Animation des personnages
function animerPersonnage(nom){


    console.log(
        "✨ Animation de "
        + nom
    );


}



// Faire marcher un personnage
function marcher(personnage){


    console.log(
        "🚶 "
        + personnage
        + " marche dans la scène."
    );


}



// Changer l'ambiance
function changerAmbiance(moment){


    if(moment === "matin"){


        console.log(
        "🌅 Matin : soleil et fleurs"
        );


    }


    if(moment === "midi"){


        console.log(
        "☀️ Midi : ville et restaurant"
        );


    }


    if(moment === "soir"){


        console.log(
        "🌙 Soir : lumières et étoiles"
        );


    }


}



// Effet fleurs
function fleurs(){


    console.log(
        "🌸 Les fleurs bougent doucement."
    );


}



// Démarrage du manga
window.onload = function(){


    afficherDialogue();


    changerAmbiance("matin");


    fleurs();


    animerPersonnage("MV");


    animerPersonnage("Sisi");


};