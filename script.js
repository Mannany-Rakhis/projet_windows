// Variables globales
let currentSlide = 0;
const totalSlides = 5;

// Sélection des éléments
const slides = document.querySelectorAll('.slide');
const navButtons = document.querySelectorAll('.nav-btn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentSlideSpan = document.getElementById('currentSlide');
const totalSlidesSpan = document.getElementById('totalSlides');

// Initialisation
function init() {
    totalSlidesSpan.textContent = totalSlides;
    updateSlide();
    setupEventListeners();
}

// Mettre à jour l'affichage
function updateSlide() {
    // Masquer toutes les slides
    slides.forEach(slide => slide.classList.remove('active'));
    
    // Afficher la slide courante
    slides[currentSlide].classList.add('active');
    
    // Mettre à jour les boutons de navigation
    navButtons.forEach((btn, index) => {
        btn.classList.toggle('active', index === currentSlide);
    });
    
    // Mettre à jour le compteur
    currentSlideSpan.textContent = currentSlide + 1;
    
    // Mettre à jour l'état des boutons précédent/suivant
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;
    
    prevBtn.style.opacity = currentSlide === 0 ? '0.5' : '1';
    nextBtn.style.opacity = currentSlide === totalSlides - 1 ? '0.5' : '1';
}

// Navigation vers une slide spécifique
function goToSlide(slideIndex) {
    if (slideIndex >= 0 && slideIndex < totalSlides) {
        currentSlide = slideIndex;
        updateSlide();
    }
}

// Slide suivante
function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlide();
    }
}

// Slide précédente
function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlide();
    }
}

// Configuration des événements
function setupEventListeners() {
    // Boutons de navigation dans la navbar
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const slideIndex = parseInt(btn.dataset.slide);
            goToSlide(slideIndex);
        });
    });
    
    // Boutons précédent/suivant
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Navigation clavier
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        }
    });
}

// Démarrer l'application
document.addEventListener('DOMContentLoaded', init);