const app = document.querySelector('#chapitres');

async function chargerChapitres() {
  try {
    const reponse = await fetch('./data/data.json');
    const donnees = await reponse.json();

    if (!donnees.chapitres) {
      throw new Error('Le fichier JSON ne contient pas de tableau chapitres.');
    }

    app.innerHTML = donnees.chapitres
      .map(
        (chapitre) => `
          <article class="chapter">
            <h2>Chapitre ${chapitre.numero} : ${chapitre.titre || 'À compléter'}</h2>
            <p>${chapitre.texte || 'Texte à compléter.'}</p>
            <p><strong>Responsable :</strong> ${chapitre.responsable || 'À définir'}</p>
          </article>
        `
      )
      .join('');
  } catch (erreur) {
    app.innerHTML = `<p>Impossible de charger les chapitres : ${erreur.message}</p>`;
  }
}

chargerChapitres();
