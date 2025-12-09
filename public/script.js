
 // Auto-rotate slideshow
    document.addEventListener("DOMContentLoaded", () => {
      const slides = document.querySelectorAll(".slideshow img");
      let current = 0;

      function showSlide(index) {
        slides.forEach((img, i) => {
          img.classList.toggle("active", i === index);
        });
      }

      function nextSlide() {
        current = (current + 1) % slides.length;
        showSlide(current);
      }

      if (slides.length === 0) return;
      showSlide(current);
      setInterval(nextSlide, 5000); // change every 5 seconds
    });
// Language selector logic
const currentLang = document.getElementById("current-lang");
const langOptions = document.querySelectorAll(".language .dropdown-menu a");

langOptions.forEach(option => {
  option.addEventListener("click", e => {
    e.preventDefault();
    const img = option.querySelector("img");
    currentLang.src = img.src;
    currentLang.alt = img.alt;
    // Here you could also trigger page translation or redirect
    alert("Language changed to " + img.alt);
  });
});
document.addEventListener("DOMContentLoaded", function() {
  const dropbtns = document.querySelectorAll(".dropbtn");

  dropbtns.forEach(btn => {
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      const menu = this.nextElementSibling;

      // Close other dropdowns
      document.querySelectorAll(".dropdown-menu").forEach(m => {
        if (m !== menu) m.style.display = "none";
      });

      // Toggle current dropdown
      menu.style.display = (menu.style.display === "block") ? "none" : "block";
    });
  });

  // Close dropdown if clicked outside
  document.addEventListener("click", function(e) {
    if (!e.target.closest(".dropdown")) {
      document.querySelectorAll(".dropdown-menu").forEach(m => m.style.display = "none");
    }
  });
});
const languages = [
    { name: "English", flag: "flags/united-kingdom.png" },
    { name: "Français", flag: "flags/france.png" },
    { name: "Deutsch", flag: "flags/Flag_of_Germany.png" },
    { name: "Svenska", flag: "flags/sweden.png" }
  ];

  let current = 0; // start with English

  document.getElementById("language-switcher").addEventListener("click", () => {
    // move to next language
    current = (current + 1) % languages.length;

    // update flag and name
    document.getElementById("flag").src = languages[current].flag;
    document.getElementById("flag").alt = languages[current].name;
    document.getElementById("lang-name").textContent = languages[current].name;
  });


// Update tour info when "Enquiry" button is clicked
document.querySelectorAll(".btn.enquiry").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    const tourCard = btn.closest(".package, .trip");
    const title = tourCard.querySelector("h3")?.textContent || "Tour Enquiry";
    const description = tourCard.querySelector("p")?.textContent || "";

    document.getElementById("tour-title").textContent = title;
    document.getElementById("tour-description").textContent = description;

    // Scroll to enquiry section
    document.getElementById("enquiry").scrollIntoView({ behavior: "smooth" });
  });
});

// Handle form submission
document.getElementById("enquiryForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const enquiry = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    tour: document.getElementById("tour").value,
    message: document.getElementById("message").value,
  };

  const res = await fetch("http://localhost:5000/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(enquiry)
  });

  const data = await res.json();
  document.getElementById("responseMsg").textContent = data.message;
});
