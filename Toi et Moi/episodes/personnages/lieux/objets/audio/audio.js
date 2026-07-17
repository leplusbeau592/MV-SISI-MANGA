const AudioManga = {


volume:0.2,


musiqueActuelle:null,


jouerMusique(nom){

this.musiqueActuelle = nom;

console.log("🎵 Musique : " + nom);

},


reglerVolume(niveau){

this.volume = niveau;

console.log("🔊 Volume : " + niveau);

},


jouerSon(son){

console.log("🔉 Son : " + son);

}


};


// Musique douce par défaut
AudioManga.reglerVolume(0.2);