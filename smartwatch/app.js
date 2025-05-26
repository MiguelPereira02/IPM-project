window.onload = (event) => {
  loadContentIntoDiv('home/home.html', '.main')
}

function loadContentIntoDiv(url, targetSelector) {
  // fetch retorna um ficheiro (neste caso estamos a usar localmente)
  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return response.text()
    })
    .then(html => {
      // Se tudo estiver bem, encontrar o target com class=targetSelector
      const targetDiv = document.querySelector(targetSelector)

      // Se tudo estiver bem, substituir o conteúdo do div com class=targetSelector pelo html
      if (targetDiv) {
        targetDiv.innerHTML = html
      }
    })
    .catch(error => {
      console.error('Error loading content:', error)
    })
}

//--------------------------------
// Watering
//---------------------------------

document.querySelectorAll('.watering button').forEach(button => {
  button.addEventListener('click', function () {
    this.parentElement.remove(); // Remove o elemento pai (o <div class="watering">)
  });
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('.main').addEventListener('click', (e) => {
    if (e.target.classList.contains('switch')) {
      const currentState = e.target.getAttribute('data-state');
      const newState = currentState === 'desligado' ? 'ligado' : 'desligado';
      if( newState === 'ligado' ) {
        e.target.style.backgroundColor = '#1fc600';
      }
      else {
        e.target.style.backgroundColor = '#e30202';
      }
      e.target.setAttribute('data-state', newState);
      e.target.textContent = `${e.target.textContent.split(':')[0]}: ${newState.toUpperCase()}`
    }
  });
});