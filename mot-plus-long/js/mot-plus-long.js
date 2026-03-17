// Mission 1 - Trouver le mot le plus long d'une phrase
// Fonctions utilisées : str.replace() et str.split()

// On récupère le contenu du paragraphe "citation"
let citation = document.getElementById("citation").innerText;

// On supprime la ponctuation avec replace() pour ne garder que les lettres et espaces
let citationPropre = citation.replace(/[^a-zA-ZÀ-ÿ\s]/g, "");

// On découpe la phrase en tableau de mots grâce à split()
let mots = citationPropre.split(" ");

// On initialise le mot le plus long avec le premier mot
let motLePlusLong = mots[0];

// On parcourt chaque mot du tableau pour trouver le plus long
for (let i = 1; i < mots.length; i++) {
  // Si le mot actuel est plus long que le mot le plus long enregistré
  if (mots[i].length > motLePlusLong.length) {
    // On remplace le mot le plus long par le mot actuel
    motLePlusLong = mots[i];
  }
}

// On affiche le mot le plus long dans le paragraphe "motPlusLong"
document.getElementById("motPlusLong").innerText = "Le mot le plus long est : " + motLePlusLong;
