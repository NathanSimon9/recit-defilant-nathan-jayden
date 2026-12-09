// js/chapitres/ch-03.js
// Chapitre 3 : Les cinq prétendants

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <div class="ch03-scene" role="img" aria-label="Kiyo et Shin face aux prétendants, puis au bord de la rivière">
      <h3 class="ch03-intro-title ch03-title-morph">
        <span class="ch03-titre-jp" lang="ja">五人の求婚者</span>
        <span class="ch03-titre-fr">Les cinq prétendants</span>
      </h3>
      <img class="ch03-background" src="documentation/medias/chap-03/background_ch-3.webp" alt="">
      <img class="ch03-personnage ch03-fille-jeune" src="documentation/medias/chap-03/fille_jeune.webp" alt="Kiyo jeune">
      <img class="ch03-personnage ch03-garcon-jeune" src="documentation/medias/chap-03/garcon_jeune.webp" alt="Shin jeune">
      <img class="ch03-personnage ch03-fille-adulte" src="documentation/medias/chap-03/fille_adulte.webp" alt="Kiyo adulte">
      <img class="ch03-personnage ch03-garcon-adulte" src="documentation/medias/chap-03/garcon_adulte.webp" alt="Shin adulte">
      <img class="ch03-pretendants" src="documentation/medias/chap-03/5_pretendant.webp" alt="Les cinq prétendants">
      <img class="ch03-noble ch03-noble-jaune" src="documentation/medias/chap-03/jaune.webp" alt="">
      <img class="ch03-noble ch03-noble-mauve" src="documentation/medias/chap-03/mauve.webp" alt="">
      <img class="ch03-noble ch03-noble-rouge" src="documentation/medias/chap-03/rouge.webp" alt="">
      <img class="ch03-noble ch03-noble-verte" src="documentation/medias/chap-03/verte.webp" alt="">
      <img class="ch03-noble ch03-noble-bleu" src="documentation/medias/chap-03/bleu.webp" alt="">
      <img class="ch03-riviere ch03-riviere-seule" src="documentation/medias/chap-03/riviere_seul.webp" alt="">
      <img class="ch03-riviere ch03-riviere-ensemble" src="documentation/medias/chap-03/riviere_enssemble.webp" alt="">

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
          <span class="ch03-epreuve">
            <img class="ch03-objet" src="documentation/medias/chap-03/bol.webp" alt="">
            <span class="ch03-epreuve-texte">le bol de pierre de Bouddha</span>
          </span>
          <span class="ch03-epreuve">
            <img class="ch03-objet" src="documentation/medias/chap-03/branche.webp" alt="">
            <span class="ch03-epreuve-texte">une branche aux fruits de perles</span>
          </span>
          <span class="ch03-epreuve">
            <img class="ch03-objet" src="documentation/medias/chap-03/robe.webp" alt="">
            <span class="ch03-epreuve-texte">une robe en peau de rat de feu</span>
          </span>
          <span class="ch03-epreuve">
            <img class="ch03-objet" src="documentation/medias/chap-03/joyaux.webp" alt="">
            <span class="ch03-epreuve-texte">le joyau du cou d’un dragon</span>
          </span>
          <span class="ch03-epreuve">
            <img class="ch03-objet" src="documentation/medias/chap-03/coquillage.webp" alt="">
            <span class="ch03-epreuve-texte">le coquillage d’une hirondelle</span>
          </span>
        </p>
      </div>

      <div class="ch03-rouleau-position-riviere">
        <div class="ch03-rouleau ch03-rouleau-5">
          <p class="ch03-ligne">Kiyo se rendit au bord de la rivière.</p>
        </div>
      </div>

      <div class="ch03-rouleau-position-riviere">
        <div class="ch03-rouleau ch03-rouleau-6">
          <p class="ch03-ligne">Elle confia à Shin qu’aucun des prétendants ne la connaissait vraiment.</p>
        </div>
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
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      toggleClass: { targets: "html", className: "ch03-title-active" },
    });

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
    gsap.set(q(".ch03-noble"), { opacity: 0, y: "100vh" });
    gsap.set(q(".ch03-riviere"), { opacity: 0 });
    // Les rouleaux sont enroulés au départ (largeur 0, ils se dérouleront depuis la gauche)
    gsap.set(q(".ch03-rouleau"), { "--roll-progress": 0, "--roll-origin": "left center" });
    // Les lignes de texte sont cachées au départ
    gsap.set(q(".ch03-ligne"), { opacity: 0 });
    gsap.set(q(".ch03-epreuve"), { opacity: 0 });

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

    tl.to(q(".ch03-intro-title"), { opacity: 1, duration: 2 })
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
      .to(q(".ch03-rouleau-1"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })   // le rouleau se déroule
      .to(q(".ch03-rouleau-1 .ch03-ligne"), { opacity: 1, duration: 1, stagger: 0.6 })
      .to(q(".ch03-rouleau-1"), { "--roll-progress": 1, duration: 5 })                          // pause : le temps de lire
      .to(q(".ch03-rouleau-1 .ch03-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch03-rouleau-1"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })   // il s'enroule vers la droite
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
      .to(q(".ch03-rouleau-2a"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch03-rouleau-2a .ch03-ligne"), { opacity: 1, duration: 1, stagger: 0.6 })
      .to(q(".ch03-rouleau-2a"), { "--roll-progress": 1, duration: 5 })                          // pause
      .to(q(".ch03-rouleau-2a .ch03-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch03-rouleau-2a"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })

      // ----- ROULEAU 2b : ce que Shin est devenu (même endroit) -----
      .to(q(".ch03-rouleau-2b"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch03-rouleau-2b .ch03-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch03-rouleau-2b"), { "--roll-progress": 1, duration: 6 })                         // pause
      .to(q(".ch03-rouleau-2b .ch03-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch03-rouleau-2b"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })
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
      .to(q(".ch03-rouleau-3"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch03-rouleau-3 .ch03-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch03-rouleau-3"), { "--roll-progress": 1, duration: 6 })                          // pause
      .to(q(".ch03-rouleau-3 .ch03-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch03-rouleau-3"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })
      .to(q(".ch03-pretendants"), { opacity: 0, duration: 2 }, "apparition-nobles")
      .to(q(".ch03-background"), {
        opacity: 1,
        duration: 2,
        ease: "power2.out",
      }, "apparition-nobles")
      .to(q(".ch03-noble-jaune"), {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "power2.out",
      })
      .to(q(".ch03-noble-mauve"), {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "power2.out",
      })
      .to(q(".ch03-noble-rouge"), {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "power2.out",
      })
      .to(q(".ch03-noble-verte"), {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "power2.out",
      })
      .to(q(".ch03-noble-bleu"), {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "power2.out",
      })

      // ----- ROULEAU 4 : les épreuves impossibles, une par une -----
      .to(q(".ch03-rouleau-4"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch03-rouleau-4 .ch03-ligne"), { opacity: 1, duration: 1 })
      .to(q(".ch03-epreuve"), { opacity: 1, duration: 1, stagger: 1.2 })
      .to(q(".ch03-rouleau-4"), { "--roll-progress": 1, duration: 8 })                          // pause plus longue : la fin du chapitre
      .to(q(".ch03-rouleau-4 .ch03-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch03-rouleau-4"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })
      .to(q(".ch03-epreuve"), { opacity: 0, duration: 1, stagger: 0.1 }, "<")
      .to(q(".ch03-noble"), {
        y: "100vh",
        duration: 1,
        stagger: 1,
        ease: "power2.in",
      })
      .to(q(".ch03-background, .ch03-personnage, .ch03-pretendants, .ch03-noble"), {
        opacity: 0,
        duration: 1.5,
      }, "arrivee-riviere")
      .to(q(".ch03-riviere-seule"), {
        opacity: 1,
        duration: 2,
        ease: "power2.out",
      }, "arrivee-riviere")
      .to(q(".ch03-rouleau-5"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch03-rouleau-5 .ch03-ligne"), { opacity: 1, duration: 1 })
      .to(q(".ch03-rouleau-5"), { "--roll-progress": 1, duration: 5 })
      .to(q(".ch03-rouleau-5 .ch03-ligne"), { opacity: 0, duration: 1 }, "transition-riviere-ensemble")
      .to(q(".ch03-rouleau-5"), {
        "--roll-progress": 0, "--roll-origin": "right center",
        duration: 1.5,
        ease: "power2.inOut",
      }, "transition-riviere-ensemble")
      .to(q(".ch03-riviere-seule"), {
        opacity: 0,
        duration: 2,
      }, "transition-riviere-ensemble")
      .to(q(".ch03-riviere-ensemble"), {
        opacity: 1,
        duration: 2,
        ease: "power2.out",
      }, "transition-riviere-ensemble")
      .to(q(".ch03-rouleau-6"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch03-rouleau-6 .ch03-ligne"), { opacity: 1, duration: 1 })
      .to(q(".ch03-rouleau-6"), { "--roll-progress": 1, duration: 6 })
      .to(q(".ch03-rouleau-6 .ch03-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch03-rouleau-6"), {
        "--roll-progress": 0, "--roll-origin": "right center",
        duration: 1.5,
        ease: "power2.inOut",
      });
  });
}