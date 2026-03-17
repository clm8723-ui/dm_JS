// Mission 3 - Construire une pyramide
// Fonction utilisée : slice(début, fin)

function construirePyramide() {
  // On récupère le nombre de lignes saisi par l'utilisateur
  let nombreLignes = parseInt(document.getElementById("ligne-pyramide").value);

  // On vérifie que la valeur entrée est bien un nombre positif
  if (isNaN(nombreLignes) || nombreLignes <= 0) {
    document.getElementById("pyramide").innerText = "Veuillez entrer un nombre valide !";
    return;
  }

  // On crée une longue chaîne d'étoiles qu'on utilisera avec slice()
  let etoiles = "***********************************************************";

  // On initialise la variable qui contiendra la pyramide complète
  let pyramide = "";

  // On parcourt chaque ligne de 1 jusqu'au nombre de lignes choisi
  for (let i = 1; i <= nombreLignes; i++) {
    // On utilise slice() pour prendre le bon nombre d'étoiles pour cette ligne
    // Chaque ligne i contient (2*i - 1) étoiles
    let ligne = etoiles.slice(0, (2 * i) - 1);

    // On ajoute la ligne à la pyramide avec un retour à la ligne
    pyramide += ligne + "\n";
  }

  // On affiche la pyramide dans le paragraphe "pyramide"
  document.getElementById("pyramide").innerText = pyramide;
}
