// ===============================
// MV & Sisi - Script principal
// ===============================


// Ouvrir un épisode
function ouvrirEpisode(numero){

    window.location.href =
    "episodes/episode" + numero + ".html";

}



// Retour à l'accueil
function retourAccueil(){

    window.location.href = "../index.html";

}



// Démarrer le manga
function commencer(){

    ouvrirEpisode(1);

}



// Musique douce
let musique = null;


function jouerMusique(nom){

    console.log("🎵 Musique lancée : " + nom);

}



// Régler le volume de la musique
function volumeMusique(niveau){

    console.log("🔊 Volume musique : " + niveau);

}



// Voix des personnages
function jouerVoix(personnage, texte){

    console.log("🎙️ " + personnage + " : " + texte);

}



// Animation des scènes
function afficherScene(nomScene){

    console.log("🎬 Apparition de la scène : " + nomScene);

}



// Animation des fleurs
function animerFleurs(){

    console.log("🌸 Les fleurs bougent doucement avec le vent.");

}



// Mouvement des personnages
function marcher(personnage){

    console.log("🚶 " + personnage + " marche.");

}



// Entrer dans un lieu
function entrerLieu(lieu){

    console.log("🚪 Entrée dans : " + lieu);

}



// Changer le moment de la journée
function changerTemps(moment){


    if(moment === "matin"){

        console.log("🌅 Matin : soleil, oiseaux et fleurs.");

    }


    else if(moment === "midi"){

        console.log("☀️ Midi : ville animée et restaurants ouverts.");

    }


    else if(moment === "soir"){

        console.log("🌙 Soir : étoiles et lumières de la ville.");

    }


}



// Effets spéciaux
function effetLumiere(){

    console.log("✨ Les lumières brillent doucement.");

}



function effetEtoiles(){

    console.log("⭐ Les étoiles apparaissent.");

}



// Démarrage automatique du monde
window.onload = function(){


    console.log("❤️ Bienvenue dans le monde de MV & Sisi");


    animerFleurs();


    changerTemps("matin");


};