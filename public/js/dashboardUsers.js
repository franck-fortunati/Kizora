const deleteForms = document.querySelectorAll('.delete-user-form');

deleteForms.forEach(form => {
    form.addEventListener('submit', event => {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ? Cette action est irréversible.')) {
            event.preventDefault();
        };
    });
});