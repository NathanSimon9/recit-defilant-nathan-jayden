// js/chapitres/ch-03.js
// Chapitre 3 : Les cinq prétendants

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <h3 class="ch03-intro-title ch03-title-morph">
      <span class="ch03-titre-jp" lang="ja">五人の求婚者</span>
      <span class="ch03-titre-fr">Les cinq prétendants</span>
    </h3>
    <div class="ch03-scene" role="img" aria-label="Les cinq prétendants devant Kiyo">
      <img class="ch03-background" src="documentation/medias/chap-03/background_ch-3.png" alt="">
      <img class="ch03-personnage ch03-fille-jeune" src="documentation/medias/chap-03/fille_jeune.png" alt="Kiyo jeune">
      <img class="ch03-personnage ch03-garcon-jeune" src="documentation/medias/chap-03/garcon_jeune.png" alt="Shin jeune">
      <img class="ch03-personnage ch03-fille-adulte" src="documentation/medias/chap-03/fille_adulte.png" alt="Kiyo adulte">
      <img class="ch03-personnage ch03-garcon-adulte" src="documentation/medias/chap-03/garcon_adulte.png" alt="Shin adulte">
      <img class="ch03-pretendants" src="documentation/medias/chap-03/5_pretendant.png" alt="Les cinq prétendants">
      <img class="ch03-cinq-gars" src="documentation/medias/chap-03/5_gars.png" alt="Les cinq prétendants">

      <!-- Les textes sont sur des rouleaux de papier (classe « ch03-rouleau », style dans ch-03.css) ;
           chaque ligne (.ch03-ligne) apparaît l'une après l'autre. -->

      <!-- Image 1 : les enfants face à face (en haut, au-dessus de leurs têtes) -->
      <div class="ch03-rouleau ch03-rouleau-1">
        <p class="ch03-ligne">Les saisons passèrent, et les deux enfants grandirent côte à côte.</p>
      </div>

      <!-- Image 2 : Kiyo et Shin à 18 ans (au centre, entre les deux) -->
      <div class="ch03-rouleau ch03-rouleau-2 ch03-rouleau-2a">
        <p class="ch03-ligne">À dix-huit ans, Kiyo était devenue si belle</p>
        <p class="ch03-ligne">que sa réputation traversa tout le pays.</p>
      </div>
      <!-- Toujours l'image 2 : la suite, sur Shin, au même endroit -->
      <div class="ch03-rouleau ch03-rouleau-2 ch03-rouleau-2b">
        <p class="ch03-ligne">Shin, lui, était devenu un jeune homme fort et doux, qui coupait le bambou avec son père.</p>
      </div>

      <!-- Image 3 : les nobles arrivent chez Kiyo (en haut à droite, dans le ciel) -->
      <div class="ch03-rouleau ch03-rouleau-3">
        <p class="ch03-ligne">Des hommes venaient de loin pour l’apercevoir.</p>
        <p class="ch03-ligne">Un jour, cinq nobles riches et puissants vinrent demander sa main.</p>
      </div>

      <!-- Image 4 : les cinq nobles et leurs cadeaux (en bas, sur toute la largeur) -->
      <div class="ch03-rouleau ch03-rouleau-4">
        <p class="ch03-ligne">Pour les décourager, elle leur donna des épreuves impossibles :</p>
        <p class="ch03-epreuves">
          <span class="ch03-ligne">le bol de pierre de Bouddha</span>
          <span class="ch03-ligne">une branche aux fruits de perles</span>
          <span class="ch03-ligne">une robe en peau de rat de feu</span>
          <span class="ch03-ligne">le joyau du cou d’un dragon</span>
          <span class="ch03-ligne">le coquillage d’une hirondelle</span>
        </p>
      </div>

      <div class="foret"></div>
    </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const titleMorph = { t: 0 };
    const flouTitre = (value) => (value <= 0 ? 20 : Math.min(8 / value - 8, 20));

    function appliquerMorphTitre() {
      gsap.set(q(".ch03-titre-jp"), {
        filter: `blur(${flouTitre(1 - titleMorph.t)}px)`,
        opacity: 1 - titleMorph.t,
      });
      gsap.set(q(".ch03-titre-fr"), {
        filter: `blur(${flouTitre(titleMorph.t)}px)`,
        opacity: titleMorph.t,
      });
    }

    gsap.set(q(".ch03-titre-jp"), { opacity: 1, filter: "blur(0px)" });
    gsap.set(q(".ch03-titre-fr"), { opacity: 0, filter: "blur(20px)" });
    gsap.set(q(".ch03-background"), { opacity: 0 });
    gsap.set(q(".ch03-fille-jeune, .ch03-garcon-jeune"), {
      opacity: 0,
      y: "110vh",
      scale: 0.92,
      filter: "blur(0px)",
    });
    gsap.set(q(".ch03-fille-adulte, .ch03-garcon-adulte"), {
      opacity: 0,
      scale: 1.04,
      filter: "blur(16px)",
    });
    gsap.set(q(".ch03-pretendants"), { opacity: 0 });
    gsap.set(q(".ch03-cinq-gars"), { opacity: 0 });
    // Les rouleaux sont enroulés au départ (largeur 0, ils se dérouleront depuis la gauche)
    gsap.set(q(".ch03-rouleau"), { scaleX: 0, transformOrigin: "left center" });
    // Les lignes de texte sont cachées et un peu plus bas
    gsap.set(q(".ch03-ligne"), { opacity: 0, y: 12 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch03-scene"),
        start: "top top",
        end: "+=1400%",
        pin: true,
        scrub: 2,
        toggleClass: {
          targets: "html",
          className: "ch03-background-pinned",
        },
      },
    });

    tl.from(q(".ch03-intro-title"), { opacity: 0, duration: 1 })
      .to(q(".ch03-intro-title"), { opacity: 1, duration: 1 })
      .set(titleMorph, { t: 0, onUpdate: appliquerMorphTitre })
      .to(titleMorph, { t: 1, duration: 2, ease: "power2.inOut", onUpdate: appliquerMorphTitre })
      .to(q(".ch03-intro-title"), { opacity: 1, duration: 2 })
      .to(q(".ch03-intro-title"), { opacity: 0, duration: 1 })
      .to(q(".ch03-background"), { opacity: 1, duration: 3 })
      .to(q(".ch03-fille-jeune, .ch03-garcon-jeune"), {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 4,
        ease: "power2.out",
        stagger: 0.35,
      })
      .to(q(".ch03-fille-jeune, .ch03-garcon-jeune"), {
        opacity: 1,
        duration: 2,
      })

      // ----- ROULEAU 1 : les enfants grandissent -----
      .to(q(".ch03-rouleau-1"), { scaleX: 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch03-rouleau-1 .ch03-ligne"), { opacity: 1, y: 0, duration: 1, stagger: 0.6 })
      .to(q(".ch03-rouleau-1"), { scaleX: 1, duration: 5 })                          // pause : le temps de lire
      .to(q(".ch03-rouleau-1 .ch03-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch03-rouleau-1"), { scaleX: 0, transformOrigin: "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule vers la droite
      .to(q(".ch03-fille-jeune, .ch03-garcon-jeune"), {
        opacity: 0,
        scale: 1.04,
        filter: "blur(16px)",
        duration: 3,
      }, "morph-adultes")
      .to(q(".ch03-fille-adulte, .ch03-garcon-adulte"), {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 3,
      }, "morph-adultes")

      // ----- ROULEAU 2 : Kiyo à dix-huit ans -----
      .to(q(".ch03-rouleau-2a"), { scaleX: 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch03-rouleau-2a .ch03-ligne"), { opacity: 1, y: 0, duration: 1, stagger: 0.6 })
      .to(q(".ch03-rouleau-2a"), { scaleX: 1, duration: 5 })                          // pause
      .to(q(".ch03-rouleau-2a .ch03-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch03-rouleau-2a"), { scaleX: 0, transformOrigin: "right center", duration: 1.5, ease: "power2.inOut" })

      // ----- ROULEAU 2b : ce que Shin est devenu (même endroit) -----
      .to(q(".ch03-rouleau-2b"), { scaleX: 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch03-rouleau-2b .ch03-ligne"), { opacity: 1, y: 0, duration: 1, stagger: 0.8 })
      .to(q(".ch03-rouleau-2b"), { scaleX: 1, duration: 6 })                         // pause
      .to(q(".ch03-rouleau-2b .ch03-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch03-rouleau-2b"), { scaleX: 0, transformOrigin: "right center", duration: 1.5, ease: "power2.inOut" })
      .to(q(".ch03-fille-adulte, .ch03-garcon-adulte"), {
        opacity: 0,
        duration: 1,
      }, "sortie-personnages")
      .to(q(".ch03-background"), {
        opacity: 0,
        duration: 1,
      }, "sortie-personnages")
      .to(q(".ch03-pretendants"), {
        opacity: 1,
        duration: 3,
        ease: "power2.out",
      })

      // ----- ROULEAU 3 : les nobles arrivent -----
      .to(q(".ch03-rouleau-3"), { scaleX: 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch03-rouleau-3 .ch03-ligne"), { opacity: 1, y: 0, duration: 1, stagger: 0.8 })
      .to(q(".ch03-rouleau-3"), { scaleX: 1, duration: 6 })                          // pause
      .to(q(".ch03-rouleau-3 .ch03-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch03-rouleau-3"), { scaleX: 0, transformOrigin: "right center", duration: 1.5, ease: "power2.inOut" })
      .to(q(".ch03-pretendants"), {
        opacity: 0,
        duration: 2,
      }, "apparition-cinq-gars")
      .to(q(".ch03-cinq-gars"), {
        opacity: 1,
        duration: 2,
        ease: "power2.out",
      }, "apparition-cinq-gars")

      // ----- ROULEAU 4 : les épreuves impossibles, une par une -----
      .to(q(".ch03-rouleau-4"), { scaleX: 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch03-rouleau-4 .ch03-ligne"), { opacity: 1, y: 0, duration: 1, stagger: 1.2 })   // chaque épreuve arrive à son tour
      .to(q(".ch03-rouleau-4"), { scaleX: 1, duration: 8 })                          // pause plus longue : la fin du chapitre
      .to(q(".ch03-rouleau-4 .ch03-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch03-rouleau-4"), { scaleX: 0, transformOrigin: "right center", duration: 1.5, ease: "power2.inOut" });
  });
}