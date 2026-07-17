// ======================================
// MV & Sisi ❤️
// Chapitre 1 - Manga avec voix
// ======================================


const casesManga = [


{
lieu:"🌸 Jardin fleuri",

personnage:"MV",

image:"👦",

texte:
"Bonjour Sisi. Je suis content de te revoir aujourd'hui."
},



{
lieu:"🌸 Jardin fleuri",

personnage:"Sisi",

image:"👧",

texte:
"Bonjour MV. Je suis heureuse de passer du temps avec toi."
},



{
lieu:"🌳 Parc de la ville",

personnage:"Narrateur",

image:"👦 ❤️ 👧",

texte:
"MV et Sisi marchent tranquillement dans un parc rempli de fleurs."
},



{
lieu:"🍽️ Restaurant",

personnage:"MV",

image:"👦",

texte:
"J'ai choisi ce restaurant parce que je voulais partager un beau moment."
},



{
lieu:"🍽️ Restaurant",

personnage:"Sisi",

image:"👧",

texte:
"Merci MV. Cette journée est vraiment magnifique."
},



{
lieu:"🌙 Ville illuminée",

personnage:"Narrateur",

image:"👦 ❤️ 👧",

texte:
"Le soleil disparaît et une nouvelle aventure commence sous les étoiles."
}


];



let numeroCase = 0;



// Afficher une case du manga

function afficherCase(){


document.getElementById("scene").innerHTML =
casesManga[numeroCase].lieu;



document.getElementById("personnage").innerHTML =
casesManga[numeroCase].image;



document.getElementById("bulle").innerHTML =

"<b>"
+
casesManga[numeroCase].personnage
+
"</b><br><br>"
+
casesManga[numeroCase].texte;



// Faire parler le personnage

faireParler(

casesManga[numeroCase].personnage,

casesManga[numeroCase].texte

);


}




// Bouton suivant

function caseSuivante(){


numeroCase++;


if(numeroCase >= casesManga.length){

numeroCase = 0;

}


afficherCase();


}





// Système de voix du navigateur

function faireParler(personnage, texte){


let voix = new SpeechSynthesisUtterance();


voix.text = personnage + " : " + texte;


voix.lang = "fr-FR";


voix.rate = 0.9;


voix.pitch = 1;



speechSynthesis.cancel();


speechSynthesis.speak(voix);


}





// Démarrage

window.onload = function(){


afficherCase();


};