// Chapitre 1 : la lumière du bambou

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
    <h3 class="ch01-intro-title ch01-title-morph">
      <span class="ch01-titre-jp" lang="ja">竹の光</span>
      <span class="ch01-titre-fr">La lumière du bambou</span>
    </h3>
    <div class="ch01-texte-final">
      Il trouve un bambou lumineux.
    </div>
    <div class="ch01-texte-fermeture">
      Shin s’éloigne un peu dans la forêt.
    </div>
    <div class="ch01-scene" role="img" aria-label="Un père et son fils dans une forêt de bambous">
      <img class="ch01-lumineux" src="documentation/medias/chap-01/lumineux.webp" alt="">
      <img class="ch01-decoupe ch01-fille-lumiere" src="documentation/medias/chap-01/fille_lumiere.webp" alt="Une fille lumineuse dans la forêt">
      <img class="ch01-decoupe ch01-garcon-fille" src="documentation/medias/chap-01/garcon_fille.webp" alt="Shin avec la fille lumineuse">
      <div class="ch01-halo" aria-hidden="true"></div>
      <img class="ch01-sol" src="documentation/medias/chap-01/sol.webp" alt="">
      <img class="ch01-bambou-decor" src="documentation/medias/chap-01/bambou_decord.webp" alt="">
      <img class="ch01-bambou-arriere" src="documentation/medias/chap-01/bambou_arriere.webp" alt="">
      <p class="ch01-texte">
        Shin marche avec son père dans la forêt.
      </p>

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
      .to(q(".ch01-texte-fermeture"), { opacity: 1, duration: 1 })
      .to(q(".ch01-texte-fermeture"), { opacity: 0, duration: 1, delay: 1 })
      .to(q(".ch01-texte"), { opacity: 0, duration: 0.2 })
      .set(q(".ch01-sol"), { autoAlpha: 0 })
      .set(q(".ch01-bambou-decor"), { autoAlpha: 0 })
      .set(q(".ch01-bambou-arriere"), { autoAlpha: 0 })
      .set(q(".ch01-intro-title"), { opacity: 0 })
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
      .to(q(".ch01-texte-final"), {
        opacity: 1,
        duration: 4,
      })
      .to(q(".ch01-texte-final"), {
        opacity: 1,
        duration: 12,
      })
      .to(q(".ch01-texte-final"), {
        opacity: 0,
        duration: 3,
      })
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
      });
  });
}