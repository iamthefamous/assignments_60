const availableList = document.getElementById('available');
const selectedList = document.getElementById('selected');
let draggedItem = null;

function handleDragStart(e) {
    draggedItem = e.target;
    draggedItem.setAttribute('aria-grabbed', 'true');
    availableList.setAttribute('aria-dropeffect', 'move');
    selectedList.setAttribute('aria-dropeffect', 'move');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd() {
    draggedItem.setAttribute('aria-grabbed', 'false');
    availableList.setAttribute('aria-dropeffect', 'none');
    selectedList.setAttribute('aria-dropeffect', 'none');
    draggedItem = null;
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function handleDrop(e) {
    e.preventDefault();
    if (draggedItem && e.target.closest('.list')) {
        e.target.closest('.list').appendChild(draggedItem);
    }
}

function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        draggedItem = e.target;
        draggedItem.setAttribute('aria-grabbed', 'true');
        availableList.setAttribute('aria-dropeffect', 'move');
        selectedList.setAttribute('aria-dropeffect', 'move');
    }
    if (e.key === 'ArrowRight' && draggedItem) {
        selectedList.appendChild(draggedItem);
        handleDragEnd();
    }
    if (e.key === 'ArrowLeft' && draggedItem) {
        availableList.appendChild(draggedItem);
        handleDragEnd();
    }
}

document.querySelectorAll('.item').forEach(item => {
    item.addEventListener('dragstart', handleDragStart);
    item.addEventListener('dragend', handleDragEnd);
    item.addEventListener('keydown', handleKeyDown);
});

[availableList, selectedList].forEach(list => {
    list.addEventListener('dragover', handleDragOver);
    list.addEventListener('drop', handleDrop);
});