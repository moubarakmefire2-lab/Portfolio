function toggleDarkMode() {
      document.body.classList.toggle("dark");

      // Changer l'icône du bouton
      const btn = document.querySelector(".dark-toggle");
      if (document.body.classList.contains("dark")) {
        btn.textContent = "☀️";
      } else {
        btn.textContent = "🌙";
      }
    }