// ===================
// File: js/main.JS
// Vintage Barbershop Project
// ===================

// ----- DOM Elements -----
const yearEL = document.getElementById("year");
const menuBtn = document.getElementById("menuBtn");
const siteHeader = document.querySelector(".site-header");
const mobileMenu = document.getElementById("mobileMenu");
const nav = document.getElementById("nav");
const ctaBtn = document.getElementById("ctaBtn");
const heading = document.getElementById("heroHeading");
const phoneLink = document.getElementById("phoneLink");
const callBtn = document.getElementById("callBtn");
const featureGrid = document.getElementById("featureGrid");
const hoursList = document.getElementById("hoursList");
const addressLink = document.getElementById("addressLink");
const emailLink = document.getElementById("emailLink");
// Add new DOM elements
const heroSubtext = document.getElementById("heroSubtext");
const ctaText = document.getElementById("ctaText");
// // Add in services Data Section
// ----- Services Data (array of Objects) ------
const services = [
  {
    id: 1,
    title: "Classic Haircut",
    image: "Assets/images/feature-1.jpg",
    alt: "Classic haircut",
    text: "Timeless cuts with modern precision-tailored to your style",
    price: 25,
    popular: true,
    details: [
      "Consultation with your barber before the cut begins.",
      "Hair sectioning and shape-up based on your preferred style.",
      "Professional clipper, trimmers, and shears used for precision.",
      "Neckline cleanup and finishing touches included.",
      "Light styling product applied for a clean final look",
    ],
  },
  {
    id: 2,
    title: "Beard Trim",
    image: "Assets/images/feature-4.jpeg",
    alt: "Beard trim",
    text: "Shape, line-up, and refine your beard for a clean finish.",
    price: 15,
    popular: false,
    details: [
      "Beard assessment and shaping based on face structure.",
      "Line-up around cheeks, jawline, and neckline.",
      "Trimmers and detail tools used for crisp edges.",
      "Conditioning beard product may be applied for softness.",
      "Final symmetry cheek for a polished finish.",
    ],
  },
  {
    id: 3,
    title: "Straight Razor Shave",
    image: "Assets/images/feature-3.jpg",
    alt: "Straight razor shave",
    text: "Hot towel, smooth shave, and classic barbershop experience.",
    price: 30,
    popular: true,
    details: [
      "Hot towel prep to soften facial hair and open pores.",
      "Premium shaving cream or lather applied to protect the skin.",
      "Straight razor shave preformed with careful detailing.",
      "Second hot towel may be used for comfort and cleanup.",
      "Aftershave or soothing skin product applied after service.",
    ],
  },
  {
    id: 4,
    title: "Fade & Style",
    image: "Assets/images/feature-2.jpg",
    alt: "Fade haircut",
    text: "A clean fade with finishing detail for a sharp, modern look.",
    price: 35,
    popular: false,
    details: [
      "Style consultation before clipper work begins.",
      "Fade blended to your preferred level and finish.",
      "Detailing around temples, neckline, and beard area if needed.",
      "Scissors and clipper-over-comb may be used for texture.",
      "Styling product added to complete the final look.",
    ],
  },
  {
    id: 5,
    title: "Kids Cuts",
    image: "Assets/images/feature-5.jpg",
    alt: "Kids haircut",
    text: "Clean, comfortable haircut service for younger clients.",
    price: 20,
    popular: false,
    details: [
      "Simple consultation with child and parent if needed.",
      "Age-appropriate haircut with comfort in mind.",
      "Careful clipper and scissor work for a clean finish.",
      "Light cleanup around the neckline and ears.",
      "Styled neatly before leaving the chair.",
    ],
  },
  {
    id: 6,
    title: "Head Shave",
    image: "Assets/images/images.jpeg",
    alt: "Head shave",
    text: "Smooth head shave with classic barbershop treatment.",
    price: 28,
    popular: true,
    details: [
      "Scalp prep with warm towel treatment.",
      "Protective shave product applied before razor work.",
      "Close shave preformed for a smooth finish.",
      "Scalp cleaned and checked for a even consistency.",
      "Moisturizing scalp product applied after shave.",
    ],
  },
 ];

// ----- Navigation Data (Array of objects) ------
const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#features" },
  { label: "Book", href: "#cta" },
  { label: "Contact", href: "#footer" },
];
// ---- Hours Data ----
// Add Business hours
const businessHours = [
  { day: "Monday", open: 9, close: 19 },
  { day: "Tuesday", open: 9, close: 19 },
  { day: "Wednesday", open: 9, close: 19 },
  { day: "Thursday", open: 9, close: 19 },
  { day: "Friday", open: 9, close: 19 },
  { day: "Saturday", open: 10, close: 17 },
  { day: "Sunday", open: 0, close: 0 },
];

// ---- Modal Elements ----
// Add modal elements
const serviceModal = document.getElementById("serviceModal");
const serviceModalOverlay = document.getElementById("serviceModalOverlay");
const serviceModalClose = document.getElementById("serviceModalClose");
const serviceModalTitle = document.getElementById("serviceModalTitle");
const serviceModalPrice = document.getElementById("serviceModalPrice");
const serviceModalList = document.getElementById("serviceModalList");

// -- Main Shop Object----
const shopInfo = {
  name: "Vintage Barbershop",
  address: "123 Main St, Your City",
  phoneDisplay: "(555) 123-4567",
  phoneRaw: "5551234567",
  email: "hello@vintagebarbershop.com",
};

// ---- Open / Closed Logic ----
// Add open/closed logic
const checkIfOpen = () => {
  const now = new Date();
  const currentDay = now.getDay();
  const currentHour = now.getHours();

  let schedule;

  if (currentDay === 0) {
    schedule = businessHours[6];
  } else {
    schedule = businessHours[currentDay - 1];
  }

  if (schedule.open === 0 && schedule.close === 0) {
    updateSubtext("We are closed today. Book now for your next sharp look.");
    return;
  }

  if (currentHour >= schedule.open && currentHour < schedule.close) {
    updateSubtext(
      "We're open right now - walk-ins welcome, appointments recommended.",
    );
  } else {
    updateSubtext(
      "We're currently closed, but you can still book your next appointment.",
    );
  }
};

// ---- Modal Logic ----
// Add modal logic
const openServiceModal = (serviceId) => {
  if (
    !serviceModal ||
    !serviceModalTitle ||
    !serviceModalPrice ||
    !serviceModalList
  )
    return;
  const selectedService = services.find(
    (service) => service.id === Number(serviceId),
  );
  if (!selectedService) return;
  serviceModalTitle.textContent = selectedService.title;
  serviceModalPrice.textContent = `$${selectedService.price}`;
  serviceModalList.innerHTML = selectedService.details
    .map((detail) => `<li>${detail}</li>`)
    .join("");
  serviceModal.classList.add("is-open");
  serviceModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};
const closeServiceModal = () => {
  if (!serviceModal) return;
  serviceModal.classList.remove("is-open");
  serviceModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

// ----- Helpers / Functions -----
// Update footer year automatically
const setCurrentYear = () => {
  const now = new Date();
  yearEL.textContent = now.getFullYear();
};
// Add hour formatting
const formatHour = (hour) => {
  if (hour === 0) return "Closed";
  if (hour === 12) return "12pm";
  if (hour > 12) return `${hour - 12}pm`;
  return `${hour}am`;
};
// Header Scroll
const handleHeaderOnScroll = () => {
  if (!siteHeader) return;

  if (window.scrollY > 10) {
    siteHeader.classList.add("is-scrolled");
  } else {
    siteHeader.classList.remove("is-scrolled");
  }
};
// Toggle mobile menu open/closed
let isMenuOpen = false;
const toggleMobileMenu = () => {
  if (!mobileMenu) return;
  if (isMenuOpen === false) {
    mobileMenu.classList.add("is-open");
    isMenuOpen = true;
    menuBtn?.setAttribute("aria-expanded", "true");
  } else {
    mobileMenu.classList.remove("is-open");
    isMenuOpen = false;
    menuBtn?.setAttribute("aria-expanded", "false");
  }
};
// Close mobile menu (used when a link is clicked)
const closeMobileMenu = () => {
  if (!mobileMenu) return;
  mobileMenu.classList.remove("is-open");
  isMenuOpen = false;
  menuBtn?.setAttribute("aria-expanded", "false");
};
// Reusable function with parameters (practice pattern)
const updateHeadingText = (newText) => {
  if (!heading) return;
  heading.textContent = newText;
};
// Add update subtext function
const updateSubtext = (newText) => {
  if (!heroSubtext) return;
  heroSubtext.textContent = newText;
};
// Add other helper functions
if (featureGrid) {
  featureGrid.addEventListener("click", (event) => {
    const clickedButton = event.target.closest(".service-details-btn");
    if (!clickedButton) return;
    const serviceId = clickedButton.dataset.serviceId;
    openServiceModal(serviceId);
  });
}
if (serviceModalClose) {
  serviceModalClose.addEventListener("click", closeServiceModal);
}
if (serviceModalOverlay) {
  serviceModalOverlay.addEventListener("click", closeServiceModal);
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeServiceModal();
  }
});
 
// ----- Event Listeners -----
// 1) set year on page load
setCurrentYear();
// 2) Hamburger menu toggle
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    toggleMobileMenu();
  });
}
// 3) Close mobile menu when a mobile link is clicked (event delegation)
if (mobileMenu) {
  mobileMenu.addEventListener("click", (event) => {
    // If they clicked an <a> inside the menu, close it
    if (event.target.closest("a")) {
      closeMobileMenu();
    }
  });
}
//4) CTA Button: "Book Now" (Placeholder behavior)
// Update cta button

if (ctaBtn) {
  ctaBtn.addEventListener("click", () => {
    const bookingSection = document.getElementById("cta");

    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }

    updateHeadingText("Choose your date and time below!");
  });
}
// 5) Call Button: try to use the phone number in the footer
// Update cta button
if (callBtn) {
  callBtn.addEventListener("click", () => {
    window.location.href = `tel:${shopInfo.phoneRaw}`;
    // If you later set phoneLink href to tell, this will work perfectly.
    // For now, this is a beginner-friendly placeholder.
    // if (phoneLink) {
    //   updateHeadingText("Call us at " + phoneLink.textContent);
    // } else {
    //   updateHeadingText("Call feature coming next!");
    // }
  });
}
// 6) Window Listens for scroll
window.addEventListener("scroll", handleHeaderOnScroll);
// Run once on page load in case user refreshes mid-scroll
handleHeaderOnScroll();

// ----- Render Features using forEach method -----
 const renderFeatures = () => {
    if (!featureGrid) return;
    const servicesHTML = services.map((service) => {
      let badgeHTML = "";
      if (service.popular) {
        badgeHTML = `<p class="service-badge">Popular Choice</p>`;
      } else {
        badgeHTML = `<p class="service-badge alt-badge">Barber Favorite</p>`;
      }
      return ` <article class="feature-card"> <img src="${service.image}" alt="${service.alt}" class="feature-img" /> <h3 class="feature-title">${service.title}</h3> <p class="feature-text">${service.
        text}</p> ${badgeHTML} <p class="service-price">$${service.price}</p> <div class="service-actions"> <button class="service-details-btn" type="button" data-service-id="${service.id}" > View
        Details </button> </div> </article> `;
    })
    .join("");
    featureGrid.innerHTML = servicesHTML;
  };
//Render features with map() (teaching)
// const renderFeaturesMap = () => {
//   const cardsHTML = services
//     .map((service) => {
//       return `
//         <article class="feature-card">
//         <img src="${service.image}" alt="${service.title}" class="feature-img" />
//         <h3 class="feature-title">${service.title}</h3>
//         <p class="feature-text">${service.text}</p>
//         </article>
//         `;
//     })
//     .join(""); // Join the array of strings into a single string
//   featureGrid.innerHTML = cardsHTML;
// };

// Add hours render
const renderHours = () => {
  if (!hoursList) return;
  const hoursHTML = businessHours.map((items) => {
    if (items.open === 0 && items.close === 0) {
      return `<li>${items.day}: Closed</li>`;
    }
    return `<li>${items.day}: ${formatHour(items.open)} - ${formatHour(items.close)}</li>`;
  })
  .join("");
  hoursList.innerHTML = hoursHTML;
};
// Add contact render
const renderContactInfo = () => {
  if (phoneLink) {
    phoneLink.textContent = shopInfo.phoneDisplay;
    phoneLink.href = `tel:${shopInfo.phoneRaw}`;
  }
  if (addressLink) {
    addressLink.textContent = shopInfo.address;
    addressLink.href = "https://www.google.com/maps/search/?api=1&query=123+Main+St,+Your+City";
    addressLink.target = "_blank";
    addressLink.rel = "noopener";
  }
  if (emailLink) {
    emailLink.textContent = shopInfo.email;
    emailLink.href = `mailto:${shopInfo.email}`;
  }
};
// ------ Render Navigation using map() -----
// Add Navigation render
const renderNavigation = () => {
  // Desktop Nav
  if (nav) {
    const navHTML = navLinks
      .map((link) => {
        return ` <a href="${link.href}" class="nav-link"> ${link.label} </a> `;
      })
      .join("");

    nav.innerHTML = navHTML;
  }

  // Mobile Nav
  if (mobileMenu) {
    const mobileHTML = navLinks
      .map((link) => {
        return ` <a href="${link.href}" class="mobile-link"> ${link.label} </a> `;
      })
      .join("");

    mobileMenu.innerHTML = mobileHTML;
  }
};

// Optional scroll shift effect
// const setupScrollShiftCards = () => {
//   if (!featureGrid) return;
//   let lastScrollY = window.scrollY;
//   let currentX = 0;
//   let ticking = false;
//   const getVisibleWidth = () => {
//     const parent = featureGrid.parentElement;
//     return parent ? parent.clientWidth : window.innerWidth;
//   };
//   const getMaxShift = () => {
//     return Math.max(0, featureGrid.scrollWidth - getVisibleWidth());
//   };
//   const updateCardTrack = () => {
//     const currentScrollY = window.scrollY;
//     const scrollDelta = currentScrollY - lastScrollY;
//     if (scrollDelta === 0) {
//       ticking = false;
//       return;
//     }
//     currentX -= scrollDelta * 0.5;
//     const maxShift = getMaxShift();
//     if (currentX < -maxShift) currentX = -maxShift;
//     if (currentX > 0) currentX = 0;
//     featureGrid.style.transform = `translateX(${currentX}px)`;
//     lastScrollY = currentScrollY;
//     ticking = false;
//   };
//   window.addEventListener("scroll", () => {
//     if (!ticking) {
//       window.requestAnimationFrame(updateCardTrack);
//       ticking = true;
//     }
//   });
//   window.addEventListener("resize", () => {
//     const maxShift = getMaxShift();
//     if (currentX < -maxShift) currentX = -maxShift;
//     if (currentX > 0) currentX = 0;
//     featureGrid.style.transform = `translateX(${currentX}px)`;
//   });
// };
 
renderFeatures();
renderNavigation();
renderHours();
checkIfOpen();
renderContactInfo();
