

document.addEventListener('DOMContentLoaded', () => {

    // ==================== HEADER ICONS & MENUS ====================
    const menuBtn      = document.querySelector('#menu-btn');
    const navbar       = document.querySelector('.navbar');
    const searchBtn    = document.querySelector('#search-btn');
    const searchForm   = document.querySelector('.search-form');
    const loginBtn     = document.querySelector('#login-btn');
    const loginForm    = document.querySelector('.login-form');
    const infoBtn      = document.querySelector('#info-btn');
    const contactInfo  = document.querySelector('.contact-info');
    const closeInfoBtn = document.querySelector('#close-contact-info');

    function closeAll() {
        navbar?.classList.remove('active');
        searchForm?.classList.remove('active');
        loginForm?.classList.remove('active');
        contactInfo?.classList.remove('active');
    }

    menuBtn?.addEventListener('click', e => { e.stopPropagation(); closeAll(); navbar.classList.toggle('active'); });
    searchBtn?.addEventListener('click', e => { e.stopPropagation(); closeAll(); searchForm.classList.add('active'); });
    loginBtn?.addEventListener('click', e => { e.stopPropagation(); closeAll(); loginForm.classList.add('active'); });
    infoBtn?.addEventListener('click', e => { e.stopPropagation(); closeAll(); contactInfo.classList.add('active'); });
    closeInfoBtn?.addEventListener('click', e => { e.stopPropagation(); contactInfo.classList.remove('active'); });

    document.addEventListener('click', e => {
        if (!e.target.closest('.header') && !e.target.closest('.contact-info')) closeAll();
    });

    document.querySelector('.header')?.addEventListener('click', e => e.stopPropagation());
    window.addEventListener('scroll', closeAll);

    // ==================== HEADER SCROLL EFFECT ====================
    window.addEventListener('scroll', () => {
        document.querySelector('.header')?.classList.toggle('scrolled', window.scrollY > 50);
    });

    // ==================== HOME SLIDER ====================
    if (document.querySelector('.home-slider')) {
        new Swiper('.home-slider', {
            loop: true,
            grabCursor: true,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev'
            },
            autoplay: { delay: 5000, disableOnInteraction: false }
        });
    }

    // ==================== REVIEWS SLIDER – SMOOTH & CLEAN (EK HI SLIDE) ====================
    if (document.querySelector('.reviews-slider')) {
        new Swiper('.reviews-slider', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            centeredSlides: true,
            grabCursor: true,
            speed: 800,                        // smooth transition
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.reviews-slider .swiper-button-next',
                prevEl: '.reviews-slider .swiper-button-prev',
            },
            effect: 'slide',                   // simple slide (no coverflow/fade jump)
            // Remove all breakpoints → hamesha 1 slide dikhega
        });
    }

    // ==================== BLOG SLIDER (Manual) ====================
    const blogSlides = document.querySelectorAll('.blogs-section .slide');
    if (blogSlides.length > 0) {
        let current = 0;
        const container = document.getElementById('slideContainer');
        setInterval(() => {
            current = (current + 1) % blogSlides.length;
            container.style.transition = 'transform 0.8s ease';
            container.style.transform = `translateX(-${current * 100}%)`;
        }, 5000);
    }

});