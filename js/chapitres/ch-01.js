// Chapitre 1 : la tige de lumière

export function createMedia(chapter) {
  const rideauBambous = Array.from({ length: 30 }, (_, index) => {
    const positionGauche = index * (50 / 30);
    const positionDroit = 50 + index * (50 / 30);
    const profondeur = ["rideau-loin", "rideau-milieu", "rideau-proche"][index % 3];
    return `
      <img class="ch01-rideau-bambou ${profondeur} rideau-gauche" style="left: ${positionGauche}%;" src="documentation/medias/chap-01/Bambo_decouper.webp" alt="">
      <img class="ch01-rideau-bambou ${profondeur} rideau-droit" style="left: ${positionDroit}%;" src="documentation/medias/chap-01/Bambo_decouper.webp" alt="">
    `;
  }).join("");

  return `
    <!-- Les textes posés sur le papier vide : simple fondu.
         Les textes posés sur une image : rouleau de papier (classe « ch01-rouleau »),
         chaque phrase (.ch01-ligne) apparaît l'une après l'autre. -->

    <!-- Scène 3 : la tige qui brille (texte à gauche, dans le papier vide) -->
    <div class="ch01-texte-final">
      Une tige brillait d’une douce lumière, comme si la lune s’y était cachée. Le souffle court, Shin l’ouvrit avec son petit couteau.
    </div>
    <!-- Scène 2 : le rideau de bambous est fermé (au centre) -->
    <div class="ch01-rouleau ch01-texte-fermeture">
      <p class="ch01-ligne">Un jour, en jouant un peu trop loin, Shin s’enfonça seul entre les bambous…</p>
    </div>
    <div class="ch01-scene" role="img" aria-label="Un père et son fils dans une forêt de bambous">
      <h3 class="ch01-intro-title ch01-title-morph">
        <span class="ch01-titre-jp" lang="ja">光の竹</span>
        <span class="ch01-titre-fr">La tige de lumière</span>
      </h3>
      <img class="ch01-lumineux" src="documentation/medias/chap-01/lumineux.webp" alt="">
      <img class="ch01-decoupe ch01-fille-lumiere" src="documentation/medias/chap-01/fille_lumiere.webp" alt="Une fille lumineuse dans la forêt">
      <img class="ch01-decoupe ch01-garcon-fille" src="documentation/medias/chap-01/garcon_fille.webp" alt="Shin avec la fille lumineuse">
      <div class="ch01-halo" aria-hidden="true"></div>
      <img class="ch01-sol" src="documentation/medias/chap-01/sol.webp" alt="">
      <img class="ch01-bambou-decor" src="documentation/medias/chap-01/bambou_decord.webp" alt="">
      <img class="ch01-bambou-arriere" src="documentation/medias/chap-01/bambou_arriere.webp" alt="">
      <!-- Scène 1 : Shin et son père (texte à droite de l'image, dans le papier vide) -->
      <p class="ch01-texte">
        Shin avait sept ans. Chaque matin, il suivait son père, coupeur de bambou, dans la forêt où la brume flottait entre les tiges vertes.
      </p>
      <!-- Scène 4 : la fille apparaît au centre ; le texte est coupé en deux, de chaque côté d'elle -->
      <p class="ch01-texte-fille">
        Quand la lumière s’éteignit, une fille se tenait là. Ses cheveux d’argent tombaient jusqu’à ses chevilles.
      </p>
      <p class="ch01-texte-fille-droite">
        Son kimono blanc était noué d’un ruban corail, et ses pieds nus touchaient à peine le sol.
      </p>
      <!-- Scène 5 : les enfants se regardent (en haut au centre, entre les deux) -->
      <div class="ch01-rouleau ch01-texte-rencontre">
        <p class="ch01-ligne">Elle avait exactement sa taille.</p>
        <p class="ch01-ligne">Elle le regardait sans rien dire… et Shin, lui, n’osait plus respirer.</p>
      </div>

      <img class="ch01-personnage ch01-pere" src="documentation/medias/chap-01/pere_marche.webp" alt="Le père">
      <img class="ch01-personnage ch01-fils" src="documentation/medias/chap-01/garcon_marche.webp" alt="Le fils">
      <div class="ch01-rideau" aria-hidden="true">
        ${rideauBambous}
      </div>
    </div>
  `;
}

export function animate(section, chapter) {
  const q = gsap.utils.selector(section);
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      toggleClass: { targets: "html", className: "ch01-title-active" },
    });

    const titleMorph = { t: 0 };
    const flouTitre = (value) => (value <= 0 ? 20 : Math.min(8 / value - 8, 20));

    function appliquerMorphTitre() {
      gsap.set(q(".ch01-titre-jp"), {
        filter: `blur(${flouTitre(1 - titleMorph.t)}px)`,
        opacity: 1 - titleMorph.t,
      });
      gsap.set(q(".ch01-titre-fr"), {
        filter: `blur(${flouTitre(titleMorph.t)}px)`,
        opacity: titleMorph.t,
      });
    }

    gsap.set(q(".ch01-titre-jp"), { opacity: 1, filter: "blur(0px)" });
    gsap.set(q(".ch01-titre-fr"), { opacity: 0, filter: "blur(20px)" });
    // Les rouleaux sont enroulés au départ (largeur 0, ils se dérouleront depuis la gauche)
    gsap.set(q(".ch01-rouleau"), { "--roll-progress": 0, "--roll-origin": "left center" });
    // Les lignes de texte sont cachées au départ
    gsap.set(q(".ch01-ligne"), { opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch01-scene"),
        start: "top top",
        end: "+=1200%",
        pin: true,
        scrub: 2,
        toggleClass: {
          targets: "html",
          className: "ch01-background-pinned",
        },
      },
    });

    tl.set(q(".ch01-halo"), { opacity: 0, scale: 0 })
      .set(q(".ch01-garcon-fille"), { opacity: 0 })
      .set(titleMorph, { t: 0, onUpdate: appliquerMorphTitre })
      .to(titleMorph, { t: 1, duration: 4, ease: "power2.inOut", onUpdate: appliquerMorphTitre })
      .to(q(".ch01-intro-title"), { opacity: 1, duration: 8 })
      .to(q(".ch01-intro-title"), { opacity: 0, duration: 3 })
      .set(q(".ch01-scene"), { zIndex: 1 })
      .from(q(".ch01-sol"), { opacity: 0, scale: 0.9, duration: 1.5 })
      .from(q(".ch01-bambou-decor"), { opacity: 0, scale: 0.95, duration: 1.5 })
      .from(q(".ch01-bambou-arriere"), { opacity: 0, scale: 0.95, duration: 1.5 })
      .from(q(".ch01-pere"), { y: 80, opacity: 0, duration: 1 })
      .from(q(".ch01-fils"), { y: 80, opacity: 0, duration: 1 })
      // Scène 1 : le texte descend en apparaissant
      .from(q(".ch01-texte"), { y: -30, opacity: 0, duration: 1 })
      .set(q(".ch01-rideau"), { opacity: 1 })
      .add("rideau-debut")
      .fromTo(q(".rideau-gauche"),
        { x: () => -window.innerWidth },
        {
          x: 0,
          duration: 4,
          stagger: {
            each: 0.1,
            from: "end",
          },
        },
        "rideau-debut")
      .fromTo(q(".rideau-droit"),
        { x: () => window.innerWidth },
        {
          x: 0,
          duration: 4,
          stagger: {
            each: 0.1,
            from: "start",
          },
        },
        "rideau-debut")
      // Scène 2 : rouleau au centre, sur le rideau fermé
      .to(q(".ch01-texte-fermeture"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch01-texte-fermeture .ch01-ligne"), { opacity: 1, duration: 1 })
      .to(q(".ch01-texte-fermeture"), { "--roll-progress": 1, duration: 4 })   // pause
      .to(q(".ch01-texte-fermeture .ch01-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch01-texte-fermeture"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" })
      .to(q(".ch01-texte"), { opacity: 0, duration: 0.2 })   // le texte de la scène 1 part (caché derrière le rideau)
      .set(q(".ch01-sol"), { autoAlpha: 0 })
      .set(q(".ch01-bambou-decor"), { autoAlpha: 0 })
      .set(q(".ch01-bambou-arriere"), { autoAlpha: 0 })
      .set(q(".ch01-pere"), { autoAlpha: 0 })
      .set(q(".ch01-fils"), { autoAlpha: 0 })
      .set(q(".ch01-lumineux"), { opacity: 1 })
      .add("rideau-ouverture")
      .to(q(".rideau-gauche"), {
        x: () => -window.innerWidth,
        duration: 4,
        stagger: {
          each: 0.1,
          from: "end",
        },
      }, "rideau-ouverture")
      .to(q(".rideau-droit"), {
        x: () => window.innerWidth,
        duration: 4,
        stagger: {
          each: 0.1,
          from: "start",
        },
      }, "rideau-ouverture")
      .set(q(".ch01-halo"), { opacity: 0.55, scale: 0.22 })
      .to(q(".ch01-halo"), {
        opacity: 0.85,
        scale: 1.5,
        duration: 8,
        ease: "power2.in",
      })
      // Scène 3 : le texte à gauche de la tige qui brille
      .to(q(".ch01-texte-final"), { opacity: 1, duration: 4 })
      .to(q(".ch01-texte-final"), { opacity: 1, duration: 12 })   // pause : le temps de lire
      .to(q(".ch01-texte-final"), { opacity: 0, duration: 3 })
      .set(q(".ch01-scene"), { zIndex: 13 })
      .set(q(".ch01-halo"), { filter: "blur(0.2rem) brightness(1)" })
      .to(q(".ch01-halo"), {
        opacity: 1,
        scale: 10,
        filter: "blur(0.2rem) brightness(1.5)",
        duration: 4,
        ease: "power2.in",
      })
      .set(q(".ch01-lumineux"), { opacity: 0 })
      .set(q(".ch01-fille-lumiere"), {
        opacity: 1,
      })
      .to(q(".ch01-halo"), {
        opacity: 0,
        scale: 0.1,
        duration: 5,
        ease: "power2.out",
      })
      // Scène 4 : la première moitié apparaît à gauche, puis la deuxième à droite
      .to(q(".ch01-texte-fille"), { opacity: 1, duration: 2 })
      .to(q(".ch01-texte-fille"), { opacity: 1, duration: 4 })          // pause : le temps de lire
      .to(q(".ch01-texte-fille-droite"), { opacity: 1, duration: 2 })
      .to(q(".ch01-texte-fille-droite"), { opacity: 1, duration: 6 })   // pause : les deux restent affichés
      // Les deux moitiés disparaissent en même temps (même étiquette)
      .add("fille-fin")
      .to(q(".ch01-texte-fille"), { opacity: 0, duration: 2 }, "fille-fin")
      .to(q(".ch01-texte-fille-droite"), { opacity: 0, duration: 2 }, "fille-fin")
      .set(q(".ch01-halo"), { filter: "blur(0.2rem) brightness(1)", scale: 0.1 })
      .to(q(".ch01-halo"), {
        opacity: 1,
        scale: 10,
        filter: "blur(0.2rem) brightness(1.5)",
        duration: 4,
        ease: "power2.in",
      })
      .set(q(".ch01-fille-lumiere"), { opacity: 0 })
      .set(q(".ch01-garcon-fille"), { opacity: 1 })
      .to(q(".ch01-halo"), {
        opacity: 0,
        scale: 0.1,
        duration: 5,
        ease: "power2.out",
      })
      .set(q(".ch01-halo"), {
        opacity: 0,
        scale: 0.1,
      })
      // Scène 5 : les enfants se regardent
      .to(q(".ch01-texte-rencontre"), { "--roll-progress": 1, duration: 2, ease: "power2.inOut" })
      .to(q(".ch01-texte-rencontre .ch01-ligne"), { opacity: 1, duration: 1, stagger: 0.8 })
      .to(q(".ch01-texte-rencontre"), { "--roll-progress": 1, duration: 8 })   // pause : le temps de lire
      .to(q(".ch01-texte-rencontre .ch01-ligne"), { opacity: 0, duration: 1 })
      .to(q(".ch01-texte-rencontre"), { "--roll-progress": 0, "--roll-origin": "right center", duration: 1.5, ease: "power2.inOut" });
  });
}