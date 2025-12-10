/* =====================================================
   Resume section tabs and tab contents
===================================================== */

/* =====================================================
   Service modal open/close function
===================================================== */

const serviceCardWithModals = document.querySelectorAll(".service-container .card-with-modal");

serviceCardWithModals.forEach((serviceCardWithModals)=> {

const serviceCard = serviceCardWithModals.querySelector(".service-card");
const serviceBackDrop = serviceCardWithModals.querySelector(".service-modal-backdrop");
const modalCloseBtn = serviceCardWithModals.querySelector(".modal-close-btn");
const serviceModal = serviceCardWithModals.querySelector(".service-modal");

   serviceCard.addEventListener("click", () => {
      serviceBackDrop.style.display = "flex";

      setTimeout(() => {
         serviceBackDrop.classList.add("active");
      }, 100);

      setTimeout(() => {
         serviceModal.classList.add("active");
      }, 300);
   });

   modalCloseBtn.addEventListener("click", () => {
      setTimeout(() => {
         serviceBackDrop.style.display = "none";
      }, 500);

      setTimeout(() => {
         serviceBackDrop.classList.remove("active");
         serviceModal.classList.remove("active");
      }, 100);
   });
});






/* =====================================================
   Portfolio modals, tabs and cards
===================================================== */

// Filter portfolio cards according to portfolio tabs.
document.addEventListener("DOMContentLoaded", () => {
   const portfolioTabs = document.querySelector(".portfolio-tabs");

   // FIX: Select ALL tab buttons
   const portfolioTabBtns = portfolioTabs.querySelectorAll(".tabs-btn");

   const cardsWithModals = document.querySelectorAll(".portfolio-container .card-with-modal");

   portfolioTabBtns.forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
         const filter = tabBtn.getAttribute("data-filter");

         cardsWithModals.forEach((card) => {
            if (filter === "all" || card.classList.contains(filter)) {
               card.classList.remove("hidden");

               setTimeout(() =>{
                  card.style.opacity = "1";
                  card.style.transition = ".5s ease";
               }, 1);

            } else {
               card.classList.add("hidden"); 
               
               setTimeout(() =>{
                  card.style.opacity = "0";
                  card.style.transition = ".5s ease";
               }, 1);
            }
         });

         portfolioTabBtns.forEach((tabBtn) => tabBtn.classList.remove("active"));
         tabBtn.classList.add("active")
      });
   });
});


// Open/Close Portfolio modals.


const portfolioCardsWithModals = document.querySelectorAll(".portfolio-container .card-with-modal");

portfolioCardsWithModals.forEach((portfolioCardWithModal) => {
   const portfolioCard = portfolioCardWithModal.querySelector(".portfolio-card");
   const portfolioBackdrop = portfolioCardWithModal.querySelector(".portfolio-modal-backdrop");
   const modalCloseBtn = portfolioCardWithModal.querySelector(".modal-close-btn");
   const portfolioModal = portfolioCardWithModal.querySelector(".portfolio-modal");

   // Open modal
   portfolioCard.addEventListener("click", () => {
      setTimeout(() => {
         portfolioBackdrop.style.display = "flex";
      }, 300);

      setTimeout(() => {
         portfolioBackdrop.classList.add("active");
         portfolioModal.classList.add("active");
      }, 300);

   });

   // Close modal
   modalCloseBtn.addEventListener("click", () => {
      setTimeout(() => {
         portfolioBackdrop.style.display = "none";
      }, 500);

      setTimeout(() => {
         portfolioBackdrop.classList.remove("active");
         portfolioModal.classList.remove("active");
      }, 100);
      
   });

});


/* =====================================================
   Testimonial Swiper
===================================================== */

/* =====================================================
   Send/Receive emails from contact form - EmailJS
===================================================== */




/* =====================================================
   Shrink the height of the header on scroll
===================================================== */

window.addEventListener("scroll", () =>{
   const obievahHeader = document.querySelector(".obievah-header");

   obievahHeader.classList.toggle("shrink", window.scrollY > 0);

});


/* =====================================================
   Bottom navigation menu
===================================================== */

// Each bottom navigation menu items active on page scroll.

window.addEventListener("scroll", () => {
   const navMenuSections = document.querySelectorAll(".nav-menu-section");
   const scrollY = window.pageYOffset;

   navMenuSections.forEach((navMenuSection) => {
      let sectionHeight = navMenuSection.offsetHeight;
      let sectionTop = navMenuSection.offsetTop - 50;
      let id = navMenuSection.getAttribute("id");


      if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
         document.querySelector(".bottom-nav .menu li a[href*=" + id + "]").classList.add("current");
      }else{
         document.querySelector(".bottom-nav .menu li a[href*=" + id + "]").classList.remove("current");
      }

   });   

});

// Javascript to show bottom navigation menu on home(page load).

window.addEventListener("DOMContentLoaded", () => {
   const bottomNav = document.querySelector(".bottom-nav");

   bottomNav.classList.toggle("active", window.scrollY < 10);
});


// Javascript to show/hide bottom navigation menu on home(scroll).
const bottomNav = document.querySelector(".bottom-nav");
const menuHideBtn = document.querySelector(".menu-hide-btn");
const menuShowBtn = document.querySelector(".menu-show-btn");
var navTimeout;

window.addEventListener("scroll", () => {
   bottomNav.classList.add("active");
   menuShowBtn.classList.remove("active");

   if(window.scrollY < 10){
      menuHideBtn.classList.remove("active");

      function scrollStopped(){
         bottomNav.classList.add("active");
      };
      clearTimeout(navTimeout);
      navTimeout = setTimeout(scrollStopped, 1500);
   };

   if(window.scrollY > 10){
      menuHideBtn.classList.add("active");

      function scrollStopped(){
         bottomNav.classList.remove("active");
         menuShowBtn.classList.add("active");
      };
      clearTimeout(navTimeout);
      navTimeout = setTimeout(scrollStopped, 1500);
   };
});

// Hide bottom navigation menu on click menu-hide-btn.
menuHideBtn.addEventListener("click", () => {
   bottomNav.classList.toggle("active");
   menuHideBtn.classList.toggle("active");
   menuShowBtn.classList.toggle("active");
});


// Show bottom navigation menu on click menu-show-btn.
menuShowBtn.addEventListener("click", () => {
   bottomNav.classList.toggle("active");
   menuHideBtn.classList.add("active");
   menuShowBtn.classList.toggle("active");
});

/* =====================================================
   To-top-button with scroll indicator bar
===================================================== */

/* =====================================================
   Customized cursor on mousemove
===================================================== */

// Cursor effects on hover website elements.

/* =====================================================
   Website dark/light theme
===================================================== */

// Change theme and save current theme on click the theme button.

const themeBtn = document.querySelector(".theme-btn");

themeBtn.addEventListener("click", () => {
   // Toggle icon and theme
   themeBtn.classList.toggle("active-sun-icon");
   document.body.classList.toggle("light-theme");

   // Save states
   const icon = themeBtn.classList.contains("active-sun-icon") ? "sun" : "moon";
   const theme = document.body.classList.contains("light-theme") ? "light" : "dark";

   localStorage.setItem("obievah-saved-icon", icon);
   localStorage.setItem("obievah-saved-theme", theme);
});

// Load saved states
document.addEventListener("DOMContentLoaded", () => {
   const savedIcon = localStorage.getItem("obievah-saved-icon");
   const savedTheme = localStorage.getItem("obievah-saved-theme");

   if (savedIcon === "sun") {
      themeBtn.classList.add("active-sun-icon");
   } else {
      themeBtn.classList.remove("active-sun-icon");
   }

   if (savedTheme === "light") {
      document.body.classList.add("light-theme");
   } else {
      document.body.classList.remove("light-theme");
   }
});

/* =====================================================
   ScrollReveal JS animations
===================================================== */

// Common reveal options to create reveal animations.

// Target elements and specify options to create reveal animations.