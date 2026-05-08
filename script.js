function showSlide(id) {
    
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => {
        p.classList.remove('active');
    });

  
    const target = document.getElementById(id);
    if (target) {
        target.classList.add('active');
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}


document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") showSlide('menu');
});