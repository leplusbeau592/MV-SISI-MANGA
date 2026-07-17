// =====================================
// MV & Sisi ❤️
// Système des 1000 séances
// =====================================


let episodeActuel = 0;
let dialogueActuel = 0;



function afficherEpisode(){


let episode = episodes[episodeActuel];


document.getElementById("episode").innerHTML =

"📖 Épisode " + episode.numero +
"<br>" +
episode.titre;



document.getElementById("scene").innerHTML =

episode.scene;



afficherDialogue();


}



function afficherDialogue(){


let episode = episodes[episodeActuel];


let dialogue = episode.dialogues[dialogueActuel];



document.getElementById("personnage").innerHTML =

dialogue.personnage;



document.getElementById("texte").innerHTML =

dialogue.texte;



faireParler(

dialogue.personnage,

dialogue.texte

);



}




function suivant(){


let episode = episodes[episodeActuel];



dialogueActuel++;



if(dialogueActuel >= episode.dialogues.length){


dialogueActuel = 0;


episodeActuel++;



if(episodeActuel >= episodes.length){


episodeActuel = 0;


}


}



afficherEpisode();


}




// Voix automatique

function faireParler(personnage, texte){


let voix = new SpeechSynthesisUtterance();


voix.text = personnage + " : " + texte;


voix.lang = "fr-FR";


voix.rate = 0.9;


speechSynthesis.cancel();


speechSynthesis.speak(voix);


}




window.onload = function(){


afficherEpisode();


};