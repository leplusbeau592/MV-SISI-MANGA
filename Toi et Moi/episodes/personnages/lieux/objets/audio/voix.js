const Voix = {

    personnages: {

        mv: "mv.mp3",

        sisi: "sisi.mp3",

        narrateur: "narrateur.mp3"

    },


    parler(personnage, texte){

        return "🎙️ " + personnage + " : " + texte;

    },


    jouerVoix(personnage){

        return "🔊 La voix de " + personnage + " démarre.";

    }

};