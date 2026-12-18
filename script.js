(() => {
  "use strict";

  /*
   * PRODUCT IMAGE MANAGEMENT
   * Add your product photos to /images/products/ and name them:
   * product-01.jpg, product-02.jpg ... product-11.jpg
   * Then edit the product details below (name, category, description).
   * To add more products, copy one object and give it the next image filename.
   *
   * Supported image formats: .jpg, .jpeg, .png, .webp
   * If you use another extension, update the matching `image` path below.
   */
  const products = [
    {
      id: "set-01",
      name: "Ruby Jelly",
      subtitle: "Glossy · Translucent Red Almond",
      category: "bold",
      tag: "STATEMENT SET",
      image: "images/products/product-01-ruby-jelly.jpeg",
      description: "High-shine translucent ruby red almond press-on nails with a glassy jelly finish — made to catch the light at every angle."
    },
    {
      id: "set-02",
      name: "Ruby Velvet Cat-Eye",
      subtitle: "Velvet Shimmer · Deep Red Almond",
      category: "bold",
      tag: "BESTSELLER",
      image: "images/products/product-02-ruby-velvet-cateye.jpeg",
      description: "Rich crimson press-on nails with a magnetic cat-eye shimmer that shifts in the light for effortless evening glam."
    },
    {
      id: "set-03",
      name: "Celestial Cocoa",
      subtitle: "Magnetic Cat-Eye · Gold Charms",
      category: "classic",
      tag: "LIMITED LOOK",
      image: "images/products/product-03-celestial-cocoa.jpeg",
      description: "Warm espresso-cocoa shimmer nails accented with delicate gold moons, stars and celestial line details."
    },
    {
      id: "set-04",
      name: "Berry Heart French",
      subtitle: "Magenta Glitter · Hearts & Bow",
      category: "bold",
      tag: "NEW ARRIVAL",
      image: "images/products/product-04-berry-heart-french.jpeg",
      description: "Playful berry-magenta glitter and crisp French tips paired with milky pink bases, tiny hearts and golden bow accents."
    },
    {
      id: "set-05",
      name: "Blush Heart Mist",
      subtitle: "Soft Pink · Tiny White Hearts",
      category: "soft",
      tag: "SOFT & SWEET",
      image: "images/products/product-05-blush-heart-mist.jpeg",
      description: "Dreamy baby-pink almond nails dusted with subtle shimmer and hand-placed mini white hearts for an everyday sweet glow."
    },
    {
      id: "set-06",
      name: "Monochrome Polka",
      subtitle: "Glossy Black · Cream Dots",
      category: "classic",
      tag: "EVERYDAY CLASSIC",
      image: "images/products/product-06-monochrome-polka.jpeg",
      description: "Chic alternating jet-black glossy nails and creamy ivory polka-dot accents — timeless, crisp and endlessly wearable."
    },
    {
      id: "set-07",
      name: "Coquette Bow Dots",
      subtitle: "Pink & White · Bows & Hearts",
      category: "soft",
      tag: "COQUETTE EDIT",
      image: "images/products/product-07-coquette-bow-dots.jpeg",
      description: "Sweet berry-pink and crisp white almond nails decorated with hand-painted ribbons, dainty hearts and polka dots."
    },
    {
      id: "set-08",
      name: "Cherry Polka Blush",
      subtitle: "Sheer Pink · Burgundy Dots",
      category: "soft",
      tag: "SOFT & SWEET",
      image: "images/products/product-08-cherry-polka-blush.jpeg",
      description: "Playful sheer blush nails dotted with cherry-burgundy polka dots and a softly sparkling pink shimmer accent nail."
    },
    {
      id: "set-09",
      name: "Cherry Polka Blush (Flat Lay)",
      subtitle: "Sheer Pink · Shimmer Accent",
      category: "classic",
      tag: "ON-HAND VIEW",
      image: "images/products/product-09-cherry-polka-flatlay.jpeg",
      description: "Another close-up view of our handcrafted Cherry Polka Blush set, showing its glossy burgundy dots and rosy shimmer finish on hand."
    }
  ];

  const instagramUrl = "https://www.instagram.com/_stick_and_slay_/";
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  document.getElementById("year").textContent = new Date().getFullYear();

  const productGrid = document.getElementById("productGrid");
  const dialog = document.getElementById("productDialog");
  const dialogImage = document.getElementById("dialogImage");

  function renderProducts(filter = "all") {
    productGrid.innerHTML = "";
    products.filter(product => filter === "all" || product.category === filter).forEach(product => {
      const card = document.createElement("article");
      card.className = "product-card";
      const open = document.createElement("button");
      open.className = "product-open";
      open.type = "button";
      open.setAttribute("aria-label", `View ${product.name} details`);

      const imageWrap = document.createElement("span");
      imageWrap.className = "product-image";
      const image = document.createElement("img");
      image.src = product.image;
      image.alt = `${product.name} press-on nail set`;
      image.loading = "lazy";
      image.onerror = () => {
        image.onerror = null;
        image.src = "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80";
        image.alt = "Temporary nail photography placeholder — add your product photo";
      };
      const tag = document.createElement("span");
      tag.className = "product-tag";
      tag.textContent = product.tag;
      imageWrap.append(image, tag);

      const info = document.createElement("span");
      info.className = "product-info";
      const titleWrap = document.createElement("span");
      const title = document.createElement("b");
      title.textContent = product.name;
      const subtitle = document.createElement("small");
      subtitle.textContent = product.subtitle;
      titleWrap.append(title, subtitle);
      const arrow = document.createElement("span");
      arrow.className = "product-arrow";
      arrow.textContent = "↗";
      info.append(titleWrap, arrow);
      open.append(imageWrap, info);
      open.addEventListener("click", () => showProduct(product));
      card.append(open);
      productGrid.append(card);
    });
  }

  function showProduct(product) {
    document.getElementById("dialogTitle").textContent = product.name;
    document.getElementById("dialogDescription").textContent = product.description;
    dialogImage.src = product.image;
    dialogImage.alt = `${product.name} press-on nail set`;
    dialogImage.onerror = () => {
      dialogImage.onerror = null;
      dialogImage.src = "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=80";
    };
    document.getElementById("dialogEnquire").href = instagramUrl;
    if (typeof dialog.showModal === "function") dialog.showModal();
  }

  document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
    renderProducts(button.dataset.filter);
  }));

  document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  renderProducts();
})();