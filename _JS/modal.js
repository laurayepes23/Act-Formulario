export function showModal() {
    const modal = document.getElementById('modal-success');
    modal.classList.remove('hidden');
} //para q esconder las funciones//

export function hideModal() {
    const modal = document.getElementById('modal-success');
    modal.classList.add('hidden');
}