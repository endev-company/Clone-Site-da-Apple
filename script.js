document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersect Observer para animar elementos ao rolar a página
    const reveals = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    reveals.forEach(el => {
        revealOnScroll.observe(el);
    });

   
    setTimeout(() => {
        const topElements = document.querySelectorAll('.chapter-nav, .page-header');
        topElements.forEach(el => el.classList.add('active'));
    }, 100);
});