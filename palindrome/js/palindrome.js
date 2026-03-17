// Mission 2 - Vérifier si un mot est un palindrome
// Fonction utilisée : str.toLowerCase()

function palindrome() {
  // On récupère le mot saisi par l'utilisateur dans le champ de saisie
  let motSaisi = document.getElementById("id-mot-saisi").value;

  // On convertit le mot en minuscules avec toLowerCase() pour ignorer la casse
  let motMinuscule = motSaisi.toLowerCase();

  // On inverse le mot : on le découpe lettre par lettre, on inverse le tableau, on rejoint
  let motInverse = motMinuscule.split("").reverse().join("");

  // On récupère le paragraphe "resultat" pour y afficher le résultat
  let resultat = document.getElementById("resultat");

  // On compare le mot en minuscules avec le mot inversé
  if (motMinuscule === motInverse) {
    // Si identiques : c'est un palindrome
    resultat.innerText = "\"" + motSaisi + "\" est un palindrome !";
  } else {
    // Sinon : ce n'est pas un palindrome
    resultat.innerText = "\"" + motSaisi + "\" n'est pas un palindrome.";
  }
}
