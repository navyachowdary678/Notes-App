// Select DOM elements
const addNoteBtn = document.getElementById('addNoteBtn');
const noteModal = document.getElementById('noteModal');
const saveNoteBtn = document.getElementById('saveNoteBtn');
const cancelBtn = document.getElementById('cancelBtn');
const noteText = document.getElementById('noteText');
const notesContainer = document.getElementById('notesContainer');
const searchInput = document.getElementById('searchInput');
const modalTitle = document.getElementById('modalTitle');

let notes = JSON.parse(localStorage.getItem('notes')) || [];
let editIndex = null;

// Functions
function saveNotesToStorage() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

function renderNotes(filter = "") {
    notesContainer.innerHTML = "";
    notes.forEach((note, index) => {
        if (!note.text.toLowerCase().includes(filter.toLowerCase())) return;

        const noteCard = document.createElement('div');
        noteCard.className = 'note-card';

        const noteContent = document.createElement('div');
        noteContent.className = 'note-text';
        noteContent.innerText = note.text;

        const actions = document.createElement('div');
        actions.className = 'note-actions';

        const editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.innerText = 'Edit';
        editBtn.onclick = () => openModal(index);

        const deleteBtn = document.createElement('button');
        deleteBtn.innerText = 'Delete';
        deleteBtn.onclick = () => {
            notes.splice(index, 1);
            saveNotesToStorage();
            renderNotes(searchInput.value);
        }

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);
        noteCard.appendChild(noteContent);
        noteCard.appendChild(actions);
        notesContainer.appendChild(noteCard);
    });
}

function openModal(index = null) {
    editIndex = index;
    if (index !== null) {
        noteText.value = notes[index].text;
        modalTitle.innerText = "Edit Note";
    } else {
        noteText.value = "";
        modalTitle.innerText = "Add Note";
    }
    noteModal.style.display = "flex";
}

function closeModal() {
    noteModal.style.display = "none";
}

// Event Listeners
addNoteBtn.addEventListener('click', () => openModal());
cancelBtn.addEventListener('click', closeModal);

saveNoteBtn.addEventListener('click', () => {
    const text = noteText.value.trim();
    if (text === "") return alert("Note cannot be empty!");

    if (editIndex !== null) {
        notes[editIndex].text = text;
    } else {
        notes.push({ text });
    }

    saveNotesToStorage();
    renderNotes(searchInput.value);
    closeModal();
});

searchInput.addEventListener('input', () => {
    renderNotes(searchInput.value);
});

// Initial render
renderNotes();
