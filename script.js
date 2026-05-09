gsap.registerPlugin(ScrollTrigger);
function toggleCode() {
 const card = document.getElementById("codeCard");
 if (!card){
    console.error("XcodeCard not found");
    return;
 }
 card.classList.toggle("active");
 console.log(" toggleCode ran");
 
}

gsap.from(".reveal", {
y:120,
opacity:0,
duration:1.2,
ease:"power4.out"
});

gsap.from(".fade", {
opacity:0,
y:40,
duration:1,
delay:.4
});

gsap.from(".hero-img img", {
scale:1.4,
duration:1.5,
ease:"power4.out"
});

gsap.utils.toArray(".title").forEach(el=>{
gsap.from(el,{
scrollTrigger:{trigger:el,start:"top 80%"},
y:80,
opacity:0,
duration:1
})
});

gsap.from(".box",{
scrollTrigger:{trigger:".skills",start:"top 70%"},
y:60,
opacity:0,
stagger:.15
});

gsap.from(".project-card",{
scrollTrigger:{
trigger:".projects",
start:"top 70%"
},
y:60,
opacity:0,
duration:0.8,
stagger:0.2,
ease:"power4.out"
});
const skillCards = document.querySelectorAll(".skill-card");

const observer = new IntersectionObserver(
   (entries) => {
      entries.forEach(entry => {
         if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
         }
      });
   },
   { threshold: 0.2,}
);
skillCards.forEach((card) => observer.observe(card));
const animatedItems = document.querySelectorAll(".animate");
const animateObserver = new IntersectionObserver(
   (entries) => {
      entries.forEach((entry) => {
         if (entry.isIntersecting) {
            entry.target.classList.add("show");
            animateObserver.unobserve(entry.target);
         }
      });
   },
   { threshold: 0.2}
);
animatedItems.forEach((item) => animateObserver.observe(item));

const cards = document.querySelectorAll(".skill-card");
const observers = new IntersectionObserver(
   entries => {
      entries.forEach(entry => {
         if (entry.isIntersecting) {
            entry.target.computedStyleMap.opacity = "1";
            entry.target.computedStyleMap.transform = "translateY(0)";
         }
      });
   },
   { threshold: 0.2 }
) ;
cards.forEach(card => observers.observes(card));