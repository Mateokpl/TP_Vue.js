// Fonction pour charger la navbar
function loadNavbar() {
  fetch('navbar.html')
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.text();
    })
    .then(data => {
      document.getElementById('navbar-placeholder').innerHTML = data;
      // Après chargement, mettre à jour le lien actif
      updateActiveNavLink();
    })
    .catch(error => {
      console.error('Erreur lors du chargement de la navbar:', error);
      document.getElementById('navbar-placeholder').innerHTML =
        '<div class="alert alert-danger">Erreur de chargement de la navigation</div>';
    });
}

// Fonction pour mettre à jour le lien actif dans la navbar
function updateActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

// Charger la navbar quand le DOM est prêt
document.addEventListener('DOMContentLoaded', function() {
  loadNavbar();
});
