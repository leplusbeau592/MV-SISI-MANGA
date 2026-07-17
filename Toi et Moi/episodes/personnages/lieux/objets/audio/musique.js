const Musique = {

    volume: 0.2, // musique douce (20%)

    pistes: {

        matin: "musique-matin.mp3",

        midi: "musique-midi.mp3",

        soir: "musique-soir.mp3"

    },


    jouer(moment){

        return "🎵 Lecture de la musique : " + this.pistes[moment];

    },


    reglerVolume(niveau){

        this.volume = niveau;

        return "🔊 Volume réglé à " + (niveau * 100) + "%";

    }

};