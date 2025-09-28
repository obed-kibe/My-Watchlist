document.addEventListener('DOMContentLoaded', () => {
    const movieList = document.querySelector('#movie-list ul');
    const addForm = document.querySelector('#add-movie');

    movieList.addEventListener('click', (e) => {
        const deleteBtn = e.target.closest('.delete');
        if (deleteBtn) {
            const li = deleteBtn.closest('li');
            li.remove();
        }

        const editBtn = e.target.closest('.edit');
        if (editBtn) {
            const li = editBtn.closest('li');
            const nameSpan = li.querySelector('.name');
            const newName = prompt("Edit movie name:", nameSpan.textContent);
            if (newName && newName.trim() !== '') {
                nameSpan.textContent = newName.trim();
            }
        }
    });

    addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = addForm.querySelector('input');
        const movieName = input.value.trim();
        if (movieName === '') return;

        const li = document.createElement('li');

        const nameSpan = document.createElement('span');
        nameSpan.className = 'name';
        nameSpan.textContent = movieName;

        const editSpan = document.createElement('span');
        editSpan.className = 'edit';
        editSpan.innerHTML = '<i class="fa-solid fa-file-pen"></i>';

        const deleteSpan = document.createElement('span');
        deleteSpan.className = 'delete';
        deleteSpan.innerHTML = '<i class="fa-solid fa-trash"></i>';

        li.appendChild(nameSpan);
        li.appendChild(editSpan);
        li.appendChild(deleteSpan);

        movieList.appendChild(li);
        input.value = '';
    });
});
