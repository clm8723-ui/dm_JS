// Mission 4 - Tirage au sort
// Tableau de mangas (Document 5)

// Déclaration du tableau de mangas fourni dans le document 5
let mangas = ["Naruto", "One Piece", "DBZ", "Bleach", "HxH", "JJK", "Spy x Family", "Sakamoto Days", "JJBA", "HnK", "Boruto"];

function tirage() {
  // On génère un nombre aléatoire entre 0 et la longueur du tableau - 1
  // Math.random() génère un nombre entre 0 et 1
  // Math.floor() arrondit à l'entier inférieur
  let indexAleatoire = Math.floor(Math.random() * mangas.length);

  // On récupère le manga à l'index aléatoire
  let mangaTire = mangas[indexAleatoire];

  // On affiche le résultat dans les paragraphes de la page HTML
  document.getElementById("affichage").innerText = "Le manga tiré au sort est :";
  document.getElementById("aleatoire").innerText = mangaTire;
}
