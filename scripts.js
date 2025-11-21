const grumpyCat = document.getElementById('grumpyCat');
const noMessage = document.getElementById('noMessage');

grumpyCat.addEventListener('click', function() {
    // Show "NO!" message
    noMessage.textContent = 'NO!';
    noMessage.classList.add('show');
    
    // Remove the show class after animation to allow it to animate again
    setTimeout(() => {
        noMessage.classList.remove('show');
    }, 500);
});

