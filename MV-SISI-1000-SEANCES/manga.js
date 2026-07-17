let episodeActuel = 0;


// Afficher un épisode
function afficherEpisode(){

    let episode = episodes[episodeActuel];


    if(!episode){

        document.getElementById("manga").innerHTML = `
        <h2>❤️ Fin des épisodes</h2>
        <p>Merci d'avoir suivi cette histoire.</p>
        `;

        return;
    }


    document.getElementById("numeroEpisode").innerHTML =
    "Épisode " + episode.numero;



    let contenu = `

    <h2>${episode.titre}</h2>

    <h3>${episode.scene}</h3>

    <div class="dialogues">

    `;



    episode.dialogues.forEach(dialogue => {

        contenu += `

        <p>
        <b>${dialogue.personnage} :</b>
        ${dialogue.texte}
        </p>

        `;

    });



    contenu += `

    </div>

    `;



    document.getElementById("manga").innerHTML = contenu;

}



// Bouton Continuer
function continuer(){

    if(episodeActuel < episodes.length - 1){

        episodeActuel++;

        afficherEpisode();

    }

}



// Bouton Précédent
function precedent(){

    if(episodeActuel > 0){

        episodeActuel--;

        afficherEpisode();

    }

}



// Voix de bienvenue ❤️
function voixBienvenue(){

    let message = new SpeechSynthesisUtterance(

    "Bienvenue dans cette magnifique histoire. Ici commence un voyage rempli d'émotions, de souvenirs et de beaux moments. Chaque épisode raconte une aventure unique, avec des sourires, des rêves et des instants précieux. Laisse ton cœur découvrir cette histoire et profite de chaque seconde. Merci d'être là pour vivre cette belle aventure remplie de douceur, de bonheur et de sentiments."

    );


    message.lang = "fr-FR";

    message.rate = 0.75;

    message.pitch = 1.15;

    message.volume = 1;


    speechSynthesis.speak(message);

}



// Démarrage de l'application
window.onload = function(){

    afficherEpisode();

    voixBienvenue();

};