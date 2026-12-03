
// Automatically update the footer year

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Log that the website has loaded

console.log("NUSODA FASHION website loaded successfully!");
