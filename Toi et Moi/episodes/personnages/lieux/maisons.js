const Maisons = {


maisonMV:{

nom:"Maison de MV",

pieces:[

"Salon",
"Chambre",
"Cuisine",
"Jardin"

]

},


maisonSisi:{

nom:"Maison de Sisi",

pieces:[

"Salon",
"Chambre",
"Terrasse",
"Jardin"

]

},


entrerMaison(nom){

return "🏠 Entrée dans " + nom;

},


ouvrirPiece(piece){

return "🚪 Ouverture de : " + piece;

}


};