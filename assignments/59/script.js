const translations = {
    en: {
        title: "Welcome to Our Website",
        description: "This is a simple multilingual website. Use the dropdown above to switch between English and Spanish."
    },
    es: {
        title: "Bienvenido a Nuestro Sitio Web",
        description: "Este es un sitio web multilingüe sencillo. Usa el menú desplegable de arriba para cambiar entre inglés y español."
    }
};

const languageSelect = document.getElementById('language');
const title = document.getElementById('title');
const description = document.getElementById('description');

function updateContent(lang) {
    document.documentElement.lang = lang;
    title.textContent = translations[lang].title;
    description.textContent = translations[lang].description;
}

languageSelect.addEventListener('change', (e) => {
    updateContent(e.target.value);
});

// Initialize with default language
updateContent('en');
