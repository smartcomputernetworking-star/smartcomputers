/**
 * Smart Computer & Networking
 * Core Configuration & Functional Script
 */

// ==========================================
// 1. CENTRAL CONFIGURATION
// ==========================================
const CONFIG = {
  // Use country code without + or dashes (e.g., 91 for India)
  whatsappNumber: "918149406634",
  businessName: "Smart Computer & Networking",
  defaultCurrency: "₹"
};

// ==========================================
// 2. PRODUCT INVENTORY DATA
// ==========================================
const PRODUCTS = [
  {
    id: "p1",
    name: "Bloom wiredled mouse",
    category: "laptops",
    price: "₹600",
    oldPrice: "₹1200",
    description: "1m click, 1000 dots per inch, 1.8MTR special Grey Cable",
    image: "images/mouse.png"
  },
  {
    id: "p2",
    name: "Dell Latitude Business Laptop",
    category: "laptops",
    price: "₹54,500",
    oldPrice: "₹60,000",
    description: "Intel Core i5 13th Gen, 16GB RAM, 512GB SSD, Anti-Glare FHD Display.",
    image: "images/laptop.png"
  },
  {
    id: "p3",
    name: "Zebronics",
    category: "computers",
    price: "₹2889",
    oldPrice: "₹3000",
    description: "zebronics 19 inch.",
    image: "images/monitor.png"
  },
  {
    id: "p4",
    name: "TP-Link AX3000 Wi-Fi 6 Router",
    category: "networking",
    price: "₹3000",
    oldPrice: "₹5,499",
    description: "Dual-Band Gigabit speeds, 4 external antennas, OFDMA & MU-MIMO support.",
    image: "images/router.jpeg"
  },
  {
    id: "p5",
    name: "Samsung 980 Pro 1TB NVMe SSD",
    category: "storage",
    price: "₹8,499",
    oldPrice: "₹10,200",
    description: "PCIe 4.0 read speeds up to 7,000 MB/s. Heatsink edition for endurance.",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "p6",
    name: "Hikvision 4MP IP CCTV Camera",
    category: "cctv",
    price: "₹2,850",
    oldPrice: "₹3,400",
    description: "Full Night Vision, Motion Detection, Weatherproof IP67 enclosure.",
    image: "images/cctv.png"
  },
  {
    id: "p7",
    name: "Logitech MX Master 3S Mouse",
    category: "accessories",
    price: "₹8,995",
    oldPrice: "₹9,995",
    description: "Quiet clicks, 8K DPI tracking on glass, ergonomic thumb rest & MagSpeed wheel.",
    image: "images/keyboard.png"
  },
  {
    id: "p8",
    name: "D-Link 4-Port POE Switch",
    category: "networking",
    price: "₹3,500",
    oldPrice: "₹4,500",
    description: "Plug and play rack-mountable unmanaged metal switch for office networks.",
    image: "images/d link.jpeg"
  },
  {
    id: "p9",
    name: "Gaming console D-PAD",
    category: "gaming",
    price: "₹450",
    oldPrice: "₹799",
    description: "Gaming console d pad ENTER",
    image: "images/console.png"
    

  }
];

// ==========================================
// 3. WHATSAPP REDIRECTION ENGINE
// ==========================================
/**
 * Triggers WhatsApp chat with pre-filled product or general inquiry.
 */
function sendWhatsAppEnquiry(product = null) {
  let message = "";
  
  if (product) {
    message = `Hello ${CONFIG.businessName},\n\nI am interested in purchasing/enquiring about the following product:\n\n` +
              `📌 *Product:* ${product.name}\n` +
              `💰 *Price:* ${product.price}\n` +
              `📂 *Category:* ${product.category.toUpperCase()}\n\n` +
              `Please share availability, warranty, and payment/delivery details.`;
  } else {
    message = `Hello ${CONFIG.businessName},\n\nI need assistance regarding computer sales, repair, or networking solutions. Please get in touch with me.`;
  }

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;

  // Open WhatsApp in a new tab/window
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

// ==========================================
// 4. DYNAMIC PRODUCT RENDERING & FILTERS
// ==========================================
const productsGrid = document.getElementById("productsGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("productSearch");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentCategory = "all";
let currentSearchQuery = "";

function renderProducts() {
  productsGrid.innerHTML = "";

  const filtered = PRODUCTS.filter(item => {
    const matchesCategory = (currentCategory === "all" || item.category === currentCategory);
    const matchesSearch = item.name.toLowerCase().includes(currentSearchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(currentSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");

    filtered.forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card glass-panel";
      card.setAttribute("data-id", product.id);

      card.innerHTML = `
        <div class="product-img-wrapper">
          <span class="product-category-tag">${product.category}</span>
          <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" />
        </div>
        <div class="product-info">
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-pricing">
            <span class="product-price">${product.price}</span>
            ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice}</span>` : ""}
          </div>
          <button class="btn btn-whatsapp whatsapp-product-btn" type="button">
            <i class="fa-brands fa-whatsapp"></i> Enquire on WhatsApp
          </button>
        </div>
      `;

      // Handle card click (entire card + CTA)
      card.addEventListener("click", () => {
        sendWhatsAppEnquiry(product);
      });

      productsGrid.appendChild(card);
    });
  }
}

// Search listener
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    currentSearchQuery = e.target.value.trim();
    renderProducts();
  });
}

// Category filter button listeners
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.getAttribute("data-category");
    renderProducts();
  });
});

// ==========================================
// 5. NAVBAR & MOBILE MENU
// ==========================================
const navbar = document.getElementById("navbar");
const hamburgerBtn = document.getElementById("hamburgerBtn");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

// Sticky blur header effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Mobile menu toggle
if (hamburgerBtn) {
  hamburgerBtn.addEventListener("click", () => {
    hamburgerBtn.classList.toggle("active");
    navMenu.classList.toggle("open");
  });
}

// Close mobile menu on nav link click
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    hamburgerBtn.classList.remove("active");
    navMenu.classList.remove("open");
  });
});

// Active section highlight in Navbar
window.addEventListener("scroll", () => {
  let currentSection = "";
  const sections = document.querySelectorAll("section");

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});

// ==========================================
// 6. GLOBAL WHATSAPP BUTTON LISTENERS
// ==========================================
document.querySelectorAll(".whatsapp-general-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    sendWhatsAppEnquiry();
  });
});

// ==========================================
// 7. ANIMATED STATS COUNTER & SCROLL REVEAL
// ==========================================
function initScrollObserver() {
  // Elements to reveal
  const reveals = document.querySelectorAll(".reveal-on-scroll");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => revealObserver.observe(el));

  // Stats number increment animation
  const statsSection = document.getElementById("statsSection");
  if (statsSection) {
    let counted = false;
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
          counted = true;
          const counters = document.querySelectorAll(".stat-number");
          counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            let count = 0;
            const speed = target / 50;

            const updateCount = () => {
              count += speed;
              if (count < target) {
                counter.innerText = Math.ceil(count);
                requestAnimationFrame(updateCount);
              } else {
                counter.innerText = target;
              }
            };
            updateCount();
          });
        }
      });
    }, { threshold: 0.4 });

    statsObserver.observe(statsSection);
  }
}

// ==========================================
// 8. BACK TO TOP BUTTON
// ==========================================
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Initial Product Render & Scroll Observer
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  initScrollObserver();
});