document.addEventListener("DOMContentLoaded", function () {
  // AOS Animation
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 750,
      once: true,
    });
  }

  // Typing Animation
  var roles = [
    "PHP Laravel Developer",
    "Backend Developer",
    "Web Developer",
    "REST API Developer",
  ];

  var roleIndex = 0;
  var charIndex = 0;
  var deleting = false;
  var target = document.getElementById("typedRole");

  function typeRole() {
    if (!target) return;

    var currentRole = roles[roleIndex];

    target.textContent = currentRole.substring(0, charIndex);

    if (!deleting && charIndex < currentRole.length) {
      charIndex++;
      setTimeout(typeRole, 85);
    } else if (deleting && charIndex > 0) {
      charIndex--;
      setTimeout(typeRole, 40);
    } else {
      if (!deleting) {
        deleting = true;
        setTimeout(typeRole, 1200);
      } else {
        deleting = false;
        roleIndex++;

        if (roleIndex >= roles.length) {
          roleIndex = 0;
        }

        setTimeout(typeRole, 300);
      }
    }
  }

  typeRole();

  // Navbar, Scroll Progress and Back To Top
  var nav = document.getElementById("mainNav");
  var progress = document.getElementById("scrollProgress");
  var backTop = document.getElementById("backToTop");

  var navLinks = document.querySelectorAll("#navMenu .nav-link");

  var sections = [
    "home",
    "about",
    "skills",
    "experience",
    "projects",
    "education",
    "contact",
  ];

  // Set Active Navigation Link
  function setActiveLink(sectionId) {
    navLinks.forEach(function (link) {
      link.classList.remove("active");

      if (link.getAttribute("href") === "#" + sectionId) {
        link.classList.add("active");
      }
    });
  }

  // Navigation Link Click
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var sectionId = this.getAttribute("href").substring(1);

      setActiveLink(sectionId);

      // Close Mobile Navbar
      var menu = document.getElementById("navMenu");

      if (menu && menu.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Scroll Event
  function updateScrollUI() {
    var scrollPosition = window.scrollY;

    // Navbar Background
    if (nav) {
      if (scrollPosition > 25) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    }

    // Scroll Progress Bar
    if (progress) {
      var pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      var scrollPercentage = 0;

      if (pageHeight > 0) {
        scrollPercentage = (scrollPosition / pageHeight) * 100;
      }

      progress.style.width = scrollPercentage + "%";
    }

    // Back To Top Button
    if (backTop) {
      if (scrollPosition > 420) {
        backTop.classList.add("show");
      } else {
        backTop.classList.remove("show");
      }
    }

    // Active Navigation on Scroll
    var currentSection = "home";

    sections.forEach(function (id) {
      var section = document.getElementById(id);

      if (section) {
        var sectionPosition = section.getBoundingClientRect().top;

        if (sectionPosition <= 180) {
          currentSection = id;
        }
      }
    });

    setActiveLink(currentSection);
  }

  window.addEventListener("scroll", updateScrollUI);

  // Initial Page Load
  updateScrollUI();

  // Back To Top Click
  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // Current Year
  var year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // var downloadCV = document.getElementById("downloadCV");

  // if (downloadCV) {
  //   downloadCV.addEventListener("click", function (event) {
  //     event.preventDefault();

  //     var pdfUrl = "assets/Harshada-Kamble-Resume.pdf";

  //     fetch(pdfUrl)
  //       .then(function (response) {
  //         if (!response.ok) {
  //           throw new Error("PDF file not found");
  //         }

  //         return response.blob();
  //       })
  //       .then(function (blob) {
  //         var url = URL.createObjectURL(blob);

  //         var link = document.createElement("a");

  //         link.href = url;
  //         link.download = "Harshada-Kamble-Resume.pdf";

  //         document.body.appendChild(link);

  //         link.click();

  //         document.body.removeChild(link);

  //         URL.revokeObjectURL(url);
  //       })
  //       .catch(function (error) {
  //         console.log(error);
  //         alert("Unable to download CV. Please try again.");
  //       });
  //   });
  // }
});
