import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useAnimation = () => {
  const fadeUp = (el: HTMLElement, delay = 0): gsap.core.Tween => {
    gsap.set(el, { y: 40, opacity: 0 });
    return gsap.to(el, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  };

  const parallax = (el: HTMLElement, trigger: HTMLElement): gsap.core.Tween =>
    gsap.fromTo(
      el,
      { yPercent: -5 },
      {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );

  return { fadeUp, parallax };
};
