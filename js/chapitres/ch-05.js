// Chapitre 3 : responsable, Prénom

const MOON_URL = "https://www.cyclecalcs.com/v2/moon";

const MOON_IMAGE = new URL(
  "../../documentation/medias/chap-05/lune.webp",
  import.meta.url
).href;

// Données de secours
const fallbackMoon = {
  name: "Waning Gibbous",
  illumination: 98,
  date: "25 novembre 2026"
};

// Récupération des données lunaires
async function loadMoon() {
  const response = await fetch(MOON_URL);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les données lunaires.");
  }

  const result = await response.json();
  return result.data;
}

// Création du masque
function createMoonMask(illumination, phaseName) {
  const percentage = Math.max(0, Math.min(100, Number(illumination)));
  const phase = phaseName.toLowerCase();

  const waxing =
    phase.includes("waxing") ||
    phase.includes("first quarter");

  // Pourcentage de surface à masquer
  const maskedPercentage = 100 - percentage;

  if (maskedPercentage <= 0) {
    return "none";
  }

  if (maskedPercentage >= 100) {
    return "linear-gradient(transparent, transparent)";
  }

  // Orientation conservée
  const invertedWaxing = !waxing;
  const center = invertedWaxing ? "100%" : "0%";

  // Dimension du masque
  const radius = (4 * maskedPercentage) / Math.PI;

  // Contour elliptique adouci
  return `radial-gradient(
    ellipse ${radius}% 50% at ${center},
    transparent 98%,
    black 100%
  )`;
}

// Affichage de la lune
function displayMoon(element, moon, offline = false) {
  const percentage = Math.max(
    0,
    Math.min(100, Number(moon.illumination) || 0)
  );

  const mask = createMoonMask(percentage, moon.name);

  element.innerHTML = `
    <div class="moon-visual">
      <img
        class="moon-image"
        src="${MOON_IMAGE}"
        alt="Lune"
        style="
          -webkit-mask-image: ${mask};
          mask-image: ${mask};
          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
          -webkit-mask-size: 100% 100%;
          mask-size: 100% 100%;
        "
      >
    </div>

    <div class="moon-info">
      <p>${moon.name}</p>
      <p>${percentage}% éclairée</p>
    </div>

    ${offline ? `
      <small class="moon-offline">
        Données hors ligne — relevé du ${fallbackMoon.date}
      </small>
    ` : ""}
  `;
}

// Création du média du chapitre
export function createMedia(chapter) {
  return `
    <div class="lune">
      <div class="moon-phase">
        <p>Chargement de la lune...</p>
      </div>
    </div>
  `;
}

// Chargement lorsque le chapitre approche de l'écran
export function animate(section, chapter) {
  const moonElement = section.querySelector(".moon-phase");

  if (!moonElement) return;

  const observer = new IntersectionObserver(async (entries) => {
    if (!entries.some(entry => entry.isIntersecting)) return;

    observer.disconnect();

    try {
      const moon = await loadMoon();

      displayMoon(moonElement, {
        name: moon.phase.name,
        illumination: moon.phase.illumination_percent
      });

    } catch (error) {
      console.error("Erreur API lunaire :", error);
      displayMoon(moonElement, fallbackMoon, true);
    }
  }, {
    rootMargin: "200px"
  });

  observer.observe(section);
}
