// script.js

// Un objet pour gérer le menu de navigation
const Nav = {
  init: function() {
    this.menuToggleBtn = document.querySelector('.menu-btn');
    this.nav = document.querySelector('nav ul');
    this.menuToggleBtn.addEventListener('click', () => {
      this.nav.classList.toggle('active');
    });
  }
};

// Un objet pour le scroll lisse
const SmoothScroll = {
  init: function() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }
};

// Un objet pour la validation du formulaire
const ContactForm = {
  init: function() {
    this.form = document.getElementById('contact-form');
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.validate();
    });
  },

  validate: function() {
    const name = this.form.name.value.trim();
    const email = this.form.email.value.trim();
    const message = this.form.message.value.trim();

    if (!name || !email || !message) {
      alert('Veuillez remplir tous les champs.');
      return;
    }
    // tu peux faire une validation plus poussée (regex e-mail, longueur, etc.)

    this.send();
  },

  send: function() {
    // ici tu peux ajouter la logique d'envoi (par exemple fetch vers une API),
    // ou juste montrer un message de succès pour l’instant.
    alert('Merci pour votre message!');
    this.form.reset();
  }
};

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
  Nav.init();
  SmoothScroll.init();
  ContactForm.init();
});
