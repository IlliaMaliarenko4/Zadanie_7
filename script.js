const noteInput = document.getElementById('note-input');
const addBtn = document.getElementById('add-btn');
const notesList = document.getElementById('notes-list');

let notes = JSON.parse(localStorage.getItem('myNotes')) || [];

function renderNotes() {
    notesList.innerHTML = '';
    notes.forEach((note, index) => {
        const li = document.createElement('li');
        li.textContent = note;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Usuń';
        deleteBtn.className = 'delete-btn';
        deleteBtn.onclick = function() {
            deleteNote(index);
        };
        
        li.appendChild(deleteBtn);
        notesList.appendChild(li);
    });
}

function addNote() {
    const newNote = noteInput.value.trim();
    if (newNote !== '') {
        notes.push(newNote);
        localStorage.setItem('myNotes', JSON.stringify(notes));
        noteInput.value = '';
        renderNotes();
    }
}

function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem('myNotes', JSON.stringify(notes));
    renderNotes();
}

addBtn.addEventListener('click', addNote);

noteInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addNote();
    }
});

renderNotes();
