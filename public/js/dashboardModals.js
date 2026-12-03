const openButtons = document.querySelectorAll('[data-modal-open]');
const closeButtons = document.querySelectorAll('[data-modal-close]');
const deleteButtons = document.querySelectorAll('[data-delete-open]');

const deleteModal = document.getElementById('deleteConfirmModal');
const deleteMessage = document.getElementById('deleteMessage');
const confirmDeleteButton = document.getElementById('confirmDeleteButton');

let selectedForm = null;

openButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = document.getElementById(button.dataset.modalOpen);

        if (modal) {
            modal.showModal();
        };
    });
});

closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = document.getElementById(button.dataset.modalClose);

        if (modal) {
            modal.close();
        };
    });
});

deleteButtons.forEach(button => {
    button.addEventListener('click', () => {
        selectedForm = button.closest('form');
        deleteMessage.textContent = selectedForm.dataset.confirm;
        deleteModal.showModal();
    });
});

confirmDeleteButton.addEventListener('click', () => {
    if (selectedForm) {
        const form = selectedForm;
        deleteModal.close();
        form.requestSubmit();
    };
});

deleteModal.addEventListener('close', () => {
    selectedForm = null;
});