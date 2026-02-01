document.addEventListener('DOMContentLoaded', function() {
// Initialize Howler.js sounds
const sounds = {
launch: new Howl({
src: ['https://assets.codepen.io/3364143/rocket-launch.mp3'],
volume: 0.7
}),
space: new Howl({
src: ['https://assets.codepen.io/3364143/space-ambience.mp3'],
loop: true,
volume: 0.4
}),
discovery: new Howl({
src: ['https://assets.codepen.io/3364143/discovery.mp3'],
volume: 0.6
}),
whoosh: new Howl({
src: ['https://assets.codepen.io/3364143/whoosh.mp3'],
volume: 0.5
}),
ending: new Howl({
src: ['https://assets.codepen.io/3364143/epic-ending.mp3'],
volume: 0.8
}),
pulse: new Howl({
src: ['https://assets.codepen.io/3364143/sci-fi-pulse.mp3'],
volume: 0.3
})
};

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Initialize particles.js
const particlesConfig = {
particles: {
number: { value: 80, density: { enable: true, value_area: 800 } },
color: { value: "#0ff0fc" },
shape: { type: "circle" },
opacity: { value: 0.5, random: true },
size: { value: 3, random: true },
line_linked: { enable: true, distance: 150, color: "#0ff0fc", opacity: 0.2, width: 1 },
move: { enable: true, speed: 2, direction: "none", random: true, straight: false, out_mode: "out" }
},
interactivity: {
detect_on: "canvas",
events: {
onhover: { enable: true, mode: "repulse" },
onclick: { enable: true, mode: "push" }
}
}
};

// Load particles.js if available
if(typeof particlesJS !== 'undefined') {
particlesJS('particles-js', particlesConfig);
}

// Typing animation with enhanced effects
document.querySelectorAll('.typing-text').forEach((element) => {
const text = element.textContent;
element.textContent = '';

ScrollTrigger.create({
trigger: element.closest('section'),
start: "top center",
onEnter: () => {
element.closest('section').classList.add('active');
let i = 0;
const typing = setInterval(() => {
if (i < text.length) {
element.textContent += text.charAt(i);
i++;
sounds.pulse.play();
} else {
clearInterval(typing);
element.style.borderRight = 'none';
}
}, 50);
},
onLeaveBack: () => {
element.closest('section').classList.remove('active');
},
once: false
});
});

// Progress bar animation
window.addEventListener('scroll', () => {
const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
const scrolled = (winScroll / height) * 100;
document.getElementById('progressBar').style.width = scrolled + '%';
});

// Scroll hint functionality
document.getElementById('scrollHint').addEventListener('click', () => {
gsap.to(window, { duration: 1.5, scrollTo: "#scene2", ease: "power2.inOut" });
});

document.getElementById('returnHint').addEventListener('click', () => {
gsap.to(window, { duration: 1.5, scrollTo: 0, ease: "power2.inOut" });
});

// Scene 1: Title screen
gsap.to("#scene1 .bg", {
scrollTrigger: {
trigger: "#scene1",
start: "top top",
end: "bottom top",
scrub: true,
onEnter: () => {
document.body.style.backgroundColor = "#0a0e17";
sounds.space.fade(0, 0.4, 2000);
},
onLeaveBack: () => {
sounds.space.fade(0.4, 0, 1000);
}
},
opacity: 0.7
});

// Scene 2: The Launch
gsap.to("#astronaut", {
scrollTrigger: {
trigger: "#scene2",
start: "top center",
end: "bottom center",
scrub: true,
onEnter: () => {
sounds.launch.play();
document.body.style.backgroundColor = "#1a1a2e";
document.querySelector("#scene2 .bg").classList.add("active");
sounds.space.fade(0.4, 0.2, 1000);
},
onLeaveBack: () => {
document.querySelector("#scene2 .bg").classList.remove("active");
}
},
x: "+=400",
y: "-=100",
scale: 1.2,
rotation: 5,
ease: "power1.out"
});

// Scene 3: Into the Void
gsap.to("#astronaut2", {
scrollTrigger: {
trigger: "#scene3",
start: "top center",
end: "bottom center",
scrub: true,
onEnter: () => {
sounds.whoosh.play();
document.body.style.backgroundColor = "#16213e";
document.querySelector("#scene3 .bg").classList.add("active");
document.querySelector("#scene2 .bg").classList.remove("active");
sounds.space.fade(0.2, 0.3, 1000);
},
onLeaveBack: () => {
document.querySelector("#scene3 .bg").classList.remove("active");
}
},
x: "+=500",
y: "-=200",
scale: 0.8,
rotation: -3
});

// Scene 4: Alien Encounter
gsap.to("#spaceship", {
scrollTrigger: {
trigger: "#scene4",
start: "top center",
end: "bottom center",
scrub: true,
onEnter: () => {
sounds.discovery.play();
document.body.style.backgroundColor = "#1f1f39";
document.querySelector("#scene4 .bg").classList.add("active");
document.querySelector("#scene3 .bg").classList.remove("active");
sounds.space.fade(0.3, 0.1, 1000);
},
onLeaveBack: () => {
document.querySelector("#scene4 .bg").classList.remove("active");
}
},
x: "-=500",
y: "-=100",
rotation: -20,
ease: "back.out(1.7)"
});

gsap.to("#planet", {
scrollTrigger: {
trigger: "#scene4",
start: "top center",
end: "bottom center",
scrub: true
},
scale: 1.2,
y: -100,
rotation: 10
});

// Scene 5: The Revelation
ScrollTrigger.create({
trigger: "#scene5",
start: "top center",
onEnter: () => {
sounds.ending.play();
document.body.style.backgroundColor = "#0f3460";
document.querySelector("#scene5 .bg").classList.add("active");
document.querySelector("#scene4 .bg").classList.remove("active");
sounds.space.fade(0.1, 0.4, 2000);
},
onLeaveBack: () => {
document.querySelector("#scene5 .bg").classList.remove("active");
}
});

// Scene 6: The Return
ScrollTrigger.create({
trigger: "#scene6",
start: "top center",
onEnter: () => {
sounds.space.fade(0.4, 0, 3000);
document.body.style.backgroundColor = "#000428";
document.querySelector("#scene5 .bg").classList.remove("active");
}
});

// Advanced parallax effects
document.querySelectorAll('.bg').forEach(bg => {
gsap.to(bg, {
scrollTrigger: {
trigger: bg.parentElement,
start: "top bottom",
end: "bottom top",
scrub: true
},
y: 150,
scale: 1.15,
ease: "none"
});
});

// Dynamic glow effects
gsap.to(".glow-1", {
scrollTrigger: {
trigger: "body",
start: "top top",
end: "bottom bottom",
scrub: true
},
x: 100,
y: 100,
scale: 1.2,
opacity: 0.7
});

gsap.to(".glow-2", {
scrollTrigger: {
trigger: "body",
start: "top top",
end: "bottom bottom",
scrub: true
},
x: -100,
y: -100,
scale: 1.3,
opacity: 0.6
});

// Scroll hint animation
gsap.to(".scroll-hint", {
opacity: 0,
scrollTrigger: {
trigger: "#scene1",
start: "top top",
end: "bottom top",
scrub: true
}
});

// Mouse move parallax effect
document.addEventListener('mousemove', (e) => {
const x = e.clientX / window.innerWidth;
const y = e.clientY / window.innerHeight;

gsap.to(".content", {
x: (x - 0.5) * 20,
y: (y - 0.5) * 20,
duration: 1,
ease: "power1.out"
});
});
});
