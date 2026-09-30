// =============================================
// PAGE NAVIGATION (SPA)
// =============================================
document.addEventListener('DOMContentLoaded', function() {

    // সব পেজের রেফারেন্স
    const pages = {
        home: document.getElementById('page-home'),
        about: document.getElementById('page-about'),
        research: document.getElementById('page-research'),
        projects: document.getElementById('page-projects'),
        blog: document.getElementById('page-blog'),
        contact: document.getElementById('page-contact')
    };

    // =============================================
    // FUNCTION: PAGE CHANGE
    // =============================================
    function showPage(pageId) {

        // সব পেজ লুকান
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Target page দেখান
        if (pages[pageId]) {
            pages[pageId].classList.add('active');
        }

        // সব nav link থেকে active remove
        document.querySelectorAll(
            '.nav-links a, .nav-cta, .nav-logo'
        ).forEach(link => {
            link.classList.remove('active');
        });

        // সংশ্লিষ্ট nav link active
        document.querySelectorAll(
            `[data-page="${pageId}"]`
        ).forEach(link => {
            link.classList.add('active');
        });

        // Page এর উপরে scroll
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }


    // =============================================
    // DATA-PAGE CLICK
    // =============================================
    document.querySelectorAll('[data-page]').forEach(element => {

        element.addEventListener('click', function(e) {

            e.preventDefault();

            const pageId = this.getAttribute('data-page');

            if (pageId && pages[pageId]) {
                showPage(pageId);
            }

        });

    });


    // Default Home
    showPage('home');


    // =============================================
    // CERTIFICATE IMAGE - CACHE BUSTING
    // =============================================
    //
    // Same filename দিয়ে নতুন image replace করলে
    // browser যেন পুরোনো cached image না দেখায়
    //
    document.querySelectorAll('.achievement-card img').forEach(img => {

        const originalSrc = img.getAttribute('src');

        if (originalSrc) {

            // পুরোনো query parameter remove
            const cleanSrc = originalSrc.split('?')[0];

            // Timestamp add
            img.src = cleanSrc + '?v=' + Date.now();

        }

    });


    // =============================================
    // CERTIFICATE CARD CLICK
    // =============================================
    //
    // Certificate card এ click করলে
    // certificate-এর full-size image নতুন tab-এ open হবে
    //
    document.querySelectorAll('.achievement-card').forEach(card => {

        card.style.cursor = 'pointer';

        card.addEventListener('click', function(e) {

            // যদি card-এর ভিতরে future-এ কোনো link/button থাকে,
            // সেটা click করলে card event কাজ করবে না
            if (e.target.closest('a, button')) {
                return;
            }

            const image = card.querySelector('img');

            if (image) {

                const imageSrc = image.getAttribute('src');

                if (imageSrc) {

                    // Cache busting
                    const cleanSrc = imageSrc.split('?')[0];

                    const freshImage =
                        cleanSrc + '?v=' + Date.now();

                    // নতুন tab-এ certificate open
                    window.open(
                        freshImage,
                        '_blank'
                    );

                }

            }

        });

    });

});


// =============================================
// NAVBAR SCROLL EFFECT
// =============================================
document.addEventListener('scroll', function() {

    const navbar = document.querySelector('.navbar');

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.classList.add('scrolled');

    } else {

        navbar.classList.remove('scrolled');

    }

});


// =============================================
// SCROLL ANIMATION
// =============================================
const animateElements = document.querySelectorAll(
    '.research-card, .project-card, .blog-card, .stat, .badge-img, .skill-tag'
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = '1';

            entry.target.style.transform =
                'translateY(0)';

        }

    });

}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});


animateElements.forEach(el => {

    el.style.opacity = '0';

    el.style.transform =
        'translateY(20px)';

    el.style.transition =
        'all 0.6s ease';

    observer.observe(el);

});