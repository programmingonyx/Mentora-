const navToggler = document.getElementById('nav-toggler');
const closeBtn = document.getElementById('close');
const navSection = document.getElementById('navigation')

navToggler.addEventListener('click',()=>{
  navSection.classList.add('open');
  navToggler.classList.add('close');
  closeBtn.classList.add('open');
}
)
closeBtn.addEventListener('click',()=>{
  navSection.classList.remove('open');
  navToggler.classList.remove('close');
  closeBtn.classList.remove('open');
})
gsap.registerPlugin(TextPlugin);
function scrambleLoop() {
  gsap.to("#scramble", {
    duration: 4,
    text: {
      value: "Welcome to Mentora your AI-powered guide to smarter, personalized learning.",
      scrambleText: {
        chars: "abcdefghijklmnopqrstuvwxyz",
        speed: 0.8
      }
    },
    ease: "none",
    onComplete: () => {
      gsap.to("#scramble", {
        delay: 1,
        duration: 1,
        text: "",
        onComplete: scrambleLoop
      });
    }
  });
}

scrambleLoop();

