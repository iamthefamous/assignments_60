const contentGrid = document.querySelector('.content-grid');
const loading = document.querySelector('.loading');
let itemCount = 0;

function addContentItems(count) {
    for (let i = 0; i < count; i++) {
        itemCount++;
        const item = document.createElement('div');
        item.className = 'content-item';
        item.innerHTML = `
            <h3>Item ${itemCount}</h3>
            <p>This is sample content item ${itemCount} loaded dynamically.</p>
        `;
        contentGrid.appendChild(item);
    }
}

function loadMoreContent() {
    loading.classList.add('active');
    setTimeout(() => {
        addContentItems(6); // Load 6 items at a time
        loading.classList.remove('active');
    }, 1000); // Simulate loading delay
}

// Initial load
addContentItems(6);

// Scroll event listener
window.addEventListener('scroll', () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 && !loading.classList.contains('active')) {
        loadMoreContent();
    }
});