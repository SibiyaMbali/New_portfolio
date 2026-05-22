
// if (form) {
//   form.addEventListener("submit", function (e) {
//     e.preventDefault();
//     alert("Thank you for your message! Mbali will get back to you soon 😊");
//     form.reset();
//   });
document.addEventListener("DOMContentLoaded", () => {
  const typingEl = document.getElementById("typing-text");
  if (!typingEl) return;

  const text = "IT Student | Aspiring Software Developer";
  let index = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!isDeleting) {
      typingEl.textContent = text.slice(0, index++);
      if (index > text.length) {
        setTimeout(() => (isDeleting = true), 1200);
      }
    } else {
      typingEl.textContent = text.slice(0, index--);
      if (index < 0) {
        isDeleting = false;
        index = 0;
      }
    }

    setTimeout(typeLoop, isDeleting ? 50 : 90);
  }

  typeLoop();
});
//Image s
// const aboutImg = document.querySelector(".about-img");

// if (aboutImg) {
//   // Floating animation
//   let floatAngle = 0;

//   function floatImage() {
//     floatAngle += 0.05;
//     const y = Math.sin(floatAngle) * 6;
//     aboutImg.style.transform = `translateY(${y}px)`;
//     requestAnimationFrame(floatImage);
//   }

//   floatImage();

  // Mouse interaction
  // aboutImg.addEventListener("mousemove", (e) => {
  //   const rect = aboutImg.getBoundingClientRect();
  //   const x = e.clientX - rect.left;
  //   const y = e.clientY - rect.top;

  //   const centerX = rect.width / 2;
  //   const centerY = rect.height / 2;

  //   const rotateX = ((y - centerY) / centerY) * -10;
  //   const rotateY = ((x - centerX) / centerX) * 10;

  //   aboutImg.style.transform = `
  //     perspective(600px)
  //     rotateX(${rotateX}deg)
  //     rotateY(${rotateY}deg)
  //     scale(1.05)
  //   `;
  // });

//   aboutImg.addEventListener("mouseleave", () => {
//     aboutImg.style.transform = `
//       perspective(600px)
//       rotateX(0deg)
//       rotateY(0deg)
//       scale(1)
//     `;
//   });
// }
const img = document.querySelector(".about-img");

if (img) {
  img.addEventListener("mousemove", (e) => {
    const rect = img.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;

    const shadowX = ((x - centerX) / centerX) * 20;
    const shadowY = ((y - centerY) / centerY) * 20;

    img.style.transform = `
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.08)
    `;

    img.style.boxShadow = `
      ${-shadowX}px ${-shadowY}px 60px rgba(30,58,138,0.35)
    `;
  });

  img.addEventListener("mouseleave", () => {
    img.style.transform = `
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;
    img.style.boxShadow = "0 25px 50px rgba(0,0,0,0.25)";
  });
}
const aboutImg = document.querySelector(".about-img");

if (aboutImg) {
  let t = 0;

  function animateImage() {
    t += 0.01;

    const rotateX = Math.sin(t) * 6;
    const rotateY = Math.cos(t) * 6;
    const translateY = Math.sin(t * 1.2) * 8;
    const scale = 1 + Math.sin(t * 0.8) * 0.015;

    aboutImg.style.transform = `
      perspective(900px)
      translateY(${translateY}px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(${scale})
    `;

    requestAnimationFrame(animateImage);
  }

  animateImage();
}




// 
const form = document.getElementById("contactForm");
const status = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xreezyvv", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        status.textContent = "Message sent successfully 😊";
        status.style.color = "green";
        form.reset();
      } else {
        status.textContent = "Something went wrong. Please try again.";
        status.style.color = "red";
      }

    } catch (error) {
      status.textContent = "Network error. Please try again.";
      status.style.color = "red";
    }
  });
}

//  ===== SCROLL SPY (NAV HIGHLIGHT) ===== 
 const sections = document.querySelectorAll('section');
 const navLinks = document.querySelectorAll('.nav-links a');

 window.addEventListener('scroll', () => {
   let current = '';

   sections.forEach(section => {
     const sectionTop = section.offsetTop - 150;
     if (scrollY >= sectionTop) {
       current = section.getAttribute('id');
     }
   });

   navLinks.forEach(link => {
     link.classList.remove('active');
     if (link.getAttribute('href') === `#${current}`) {
       link.classList.add('active');
     }
  });
  });

/* ===== FADE-IN ON SCROLL ===== */
 const faders = document.querySelectorAll('.fade-up');

 const revealOnScroll = () => {
   const trigger = window.innerHeight * 0.85;

   faders.forEach(el => {
     const top = el.getBoundingClientRect().top;
    if (top < trigger) {
       el.classList.add('show');
     }
  });
 };



//  window.addEventListener('scroll', revealOnScroll);
//  window.addEventListener('load', revealOnScroll);

// // /* ===== SMOOTH SCROLL ===== */
//  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//    anchor.addEventListener('click', function (e) {
//      e.preventDefault();
//      document.querySelector(this.getAttribute('href')).scrollIntoView({
//        behavior: 'smooth'
//      });
//    });
//  });

