// script.js - Add simple interactivity

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Dark mode toggle
const toggleBtn = document.createElement('button');
toggleBtn.textContent = 'Toggle Dark Mode';
toggleBtn.style.position = 'fixed';
toggleBtn.style.bottom = '20px';
toggleBtn.style.right = '20px';
toggleBtn.style.padding = '10px';
toggleBtn.style.background = '#333';
toggleBtn.style.color = '#fff';
toggleBtn.style.border = 'none';
toggleBtn.style.borderRadius = '5px';
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Add dark-mode CSS dynamically
const style = document.createElement('style');
style.textContent = `
.dark-mode {
    background-color: #222;
    color: #ddd;
}
.dark-mode header, .dark-mode footer {
    background: #111;
}
.dark-mode a { color: #4dabf7; }
`;
document.head.appendChild(style);
