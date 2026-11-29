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

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch03-scene"),
        start: "top top",
        end: "+=600%",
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
      .to(q(".ch03-pretendants"), {
        opacity: 0,
        duration: 2,
      }, "apparition-cinq-gars")
      .to(q(".ch03-cinq-gars"), {
        opacity: 1,
        duration: 2,
        ease: "power2.out",
      }, "apparition-cinq-gars");
  });
}