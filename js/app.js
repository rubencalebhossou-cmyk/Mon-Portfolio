/*
  app.js - Validation et interactions du formulaire contact
  
  Je fais tout en 3 partie pour me repérer plus facilement dans le code :
  Partie 1 : Récupération des éléments du DOM
  Partie 2 : Fonctions de validation
  Partie 3 : Évenement soumission du formulaire
*/

// PARTIE 1 : Récupération des éléments 
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formFeedback = document.getElementById('formFeedback');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (nameInput) {
  nameInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      emailInput.focus();
    }
  });
}

if (emailInput) {
  emailInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      messageInput.focus();
    }
  });
}

if (messageInput) {
  messageInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      contactForm.requestSubmit();
    }
  });
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', function () {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  });

  const navLinks = siteNav.querySelectorAll('a');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.forEach(function (item) {
        item.classList.remove('active');
      });
      link.classList.add('active');

      if (siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

// PARTIE 2 : Fonctions de validation 

/**
 * Affiche une erreur pour un champ du formulaire
 * @param {HTMLElement} input - Élément input ou textarea
 * @param {string} message - Message d'erreur à afficher
 */
function afficherErreur(input, message) {
  const errorElement = input.parentElement.querySelector('.error-message');
  if (errorElement) {
    input.setAttribute('aria-invalid', 'true');
    errorElement.textContent = message;
  }
}

/**
 * Efface l'erreur affichée pour un champ
 * @param {HTMLElement} input - Élément input ou textarea
 */
function effacerErreur(input) {
  const errorElement = input.parentElement.querySelector('.error-message');
  if (errorElement) {
    input.removeAttribute('aria-invalid');
    errorElement.textContent = '';
  }
}

/**
 * Valide le format d'une adresse email
 * @param {string} email - Adresse email à vérifier
 * @returns {boolean} true si email valide, false sinon
 */
function estEmailValide(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// PARTIE 3 : Événement soumission formulaire 

if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    // Initialisation : variable de contrôle
    let formulaireValide = true;

    // Validation du nom
    if (nameInput.value.trim() === '') {
      afficherErreur(nameInput, 'Le nom complet est requis.');
      formulaireValide = false;
    } else {
      effacerErreur(nameInput);
    }

    // Validation de l'email
    if (emailInput.value.trim() === '') {
      afficherErreur(emailInput, 'L\'adresse email est requise.');
      formulaireValide = false;
    } else if (!estEmailValide(emailInput.value.trim())) {
      afficherErreur(emailInput, 'Veuillez saisir une adresse email valide (ex: exemple@domaine.com).');
      formulaireValide = false;
    } else {
      effacerErreur(emailInput);
    }

    // Validation du message
    if (messageInput.value.trim() === '') {
      afficherErreur(messageInput, 'Le message est requis.');
      formulaireValide = false;
    } else if (messageInput.value.trim().length < 10) {
      afficherErreur(messageInput, 'Le message doit contenir au moins 10 caractères.');
      formulaireValide = false;
    } else {
      effacerErreur(messageInput);
    }

    // Gestion du feedback utilisateur 
    if (!formulaireValide) {
      formFeedback.textContent = 'Veuillez corriger les erreurs ci-dessus avant d\'envoyer.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    // Succès : le formulaire est valide
    formFeedback.textContent = '✓ Merci ! Votre message a bien été reçu. Je vous répondrai dès que possible.';
    formFeedback.className = 'form-feedback success';

    // Réinitialisation du formulaire
    contactForm.reset();

    // Optionnel : enlever le message de succès après 5 secondes
    setTimeout(function () {
      formFeedback.textContent = '';
      formFeedback.className = 'form-feedback';
    }, 5000);
  });
}