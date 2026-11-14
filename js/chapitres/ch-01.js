// Chapitre 1 : la lumière du bambou

export function createMedia(chapter) {
  const rideauBambous = Array.from({ length: 30 }, (_, index) => {
    const positionGauche = index * (50 / 30);
    const positionDroit = 50 + index * (50 / 30);
    const profondeur = ["rideau-loin", "rideau-milieu", "rideau-proche"][index % 3];
    return `
      <img class="ch01-rideau-bambou ${profondeur} rideau-gauche" style="left: ${positionGauche}%;" src="documentation/medias/Bambo_decouper.png" alt="">
      <img class="ch01-rideau-bambou ${profondeur} rideau-droit" style="left: ${positionDroit}%;" src="documentation/medias/Bambo_decouper.png" alt="">
    `;
  }).join("");

  return `
    <h3 class="ch01-intro-title">La lumière du bambou</h3>
    <div class="ch01-texte-final">Il trouve un bambou lumineux.</div>
    <div class="ch01-scene" role="img" aria-label="Un père et son fils dans une forêt de bambous">
      <img class="ch01-lumineux" src="documentation/medias/lumineux.png" alt="">
      <div class="ch01-halo" aria-hidden="true"></div>
      <img class="ch01-sol" src="documentation/medias/sol.png" alt="">
      <img class="ch01-bambou-decor" src="documentation/medias/bambou_decord.png" alt="">
      <img class="ch01-bambou-arriere" src="documentation/medias/bambou_arriere.png" alt="">
      <p class="ch01-texte">Shin marche avec son père dans la forêt.</p>
      <img class="ch01-personnage ch01-pere" src="documentation/medias/pere_marche.png" alt="Le père">
      <img class="ch01-personnage ch01-fils" src="documentation/medias/garcon_marche.png" alt="Le fils">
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
    gsap.to(q(".ch01-intro-title"), {
      textShadow:
        "0 0 1.5rem rgba(255, 255, 215, 1), 0 0 4rem rgba(255, 240, 145, 1), 0 0 8rem rgba(255, 224, 110, 0.9)",
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: q(".ch01-scene"),
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: 1,
        toggleClass: {
          targets: "html",
          className: "ch01-background-pinned",
        },
      },
    });

    tl.set(q(".ch01-halo"), { opacity: 0, scale: 0 })
      .to(q(".ch01-intro-title"), { opacity: 0, scale: 0.85, duration: 1 })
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
        duration: 1,
      })
      .to(q(".ch01-texte-final"), {
        opacity: 0,
        duration: 1,
        delay: 1,
      });
  });
}