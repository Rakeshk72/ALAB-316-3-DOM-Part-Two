// DOM Manipulation Part Two
// ===============================

// Menu Data

const menuLinks = [

  {
    text: "about",
    href: "/about"
  },

  {
    text: "catalog",
    href: "#",

    subLinks: [

      {
        text: "all",
        href: "/catalog/all"
      },

      {
        text: "top selling",
        href: "/catalog/top"
      },

      {
        text: "search",
        href: "/catalog/search"
      }

    ]
  },

  {
    text: "orders",
    href: "#",

    subLinks: [

      {
        text: "new",
        href: "/orders/new"
      },

      {
        text: "pending",
        href: "/orders/pending"
      },

      {
        text: "history",
        href: "/orders/history"
      }

    ]
  },

  {
    text: "account",
    href: "#",

    subLinks: [

      {
        text: "profile",
        href: "/account/profile"
      },

      {
        text: "sign out",
        href: "/account/signout"
      }

    ]
  }

];

// Select Elements

const topMenuEl = document.getElementById("top-menu");

const subMenuEl = document.getElementById("sub-menu");

const mainEl = document.getElementById("main");

// ===============================
// Create Top Menu Links
// ===============================

menuLinks.forEach(function (link) {

  const a = document.createElement("a");

  a.href = link.href;

  a.textContent = link.text;

  topMenuEl.appendChild(a);

});

// Select All Top Menu Links

const topMenuLinks = topMenuEl.querySelectorAll("a");

// ===============================
// Build Submenu Function
// ===============================

function buildSubmenu(subLinks) {

  // Clear old submenu

  subMenuEl.innerHTML = "";

  // Create submenu links

  subLinks.forEach(function (link) {

    const a = document.createElement("a");

    a.href = link.href;

    a.textContent = link.text;

    subMenuEl.appendChild(a);

  });

}

// ===============================
// Top Menu Click Event
// ===============================

topMenuEl.addEventListener("click", function (event) {

  event.preventDefault();

  // Check if clicked element is a link

  if (event.target.tagName !== "A") {
    return;
  }

  const clickedLink = event.target;

  const clickedText = clickedLink.textContent;

  // Find clicked object

  const linkObject = menuLinks.find(function (link) {

    return link.text === clickedText;

  });

  // Check active status

  const alreadyActive = clickedLink.classList.contains("active");

  // Remove active class from all links

  topMenuLinks.forEach(function (link) {

    link.classList.remove("active");

  });

  // Hide submenu if active

  if (alreadyActive) {

    subMenuEl.style.top = "0";

    return;

  }

  // Add active class

  clickedLink.classList.add("active");

  // Show submenu

  if (linkObject.subLinks) {

    buildSubmenu(linkObject.subLinks);

    subMenuEl.style.top = "60px";

  }

  else {

    subMenuEl.style.top = "0";

    mainEl.innerHTML = "<h1>About</h1>";

  }

});

// ===============================
// Submenu Click Event
// ===============================

subMenuEl.addEventListener("click", function (event) {

  event.preventDefault();

  // Check if clicked element is a link

  if (event.target.tagName !== "A") {
    return;
  }

  // Hide submenu

  subMenuEl.style.top = "0";

  // Remove active class

  topMenuLinks.forEach(function (link) {

    link.classList.remove("active");

  });

  // Change main content

  mainEl.innerHTML = `<h1>${event.target.textContent}</h1>`;

});