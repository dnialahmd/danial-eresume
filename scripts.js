/* Header */
var header = document.querySelector('.site-header');
var menuButton = document.querySelector('.menu-toggle');

function updateHeader() {
    header.classList.toggle('small-header', window.scrollY > 100);
}
window.addEventListener('scroll', updateHeader);
updateHeader();

function closeMenu() {
    header.classList.remove('show-menu');
    menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', function () {
    header.classList.toggle('show-menu');
    menuButton.setAttribute('aria-expanded', header.classList.contains('show-menu'));
});
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && header.classList.contains('show-menu')) {
        closeMenu();
        menuButton.focus();
    }
});
document.querySelectorAll('#main-nav a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
});

/* Gallery */
var gallery = document.querySelector('.gallery-track');
if (gallery) {
    var previousButton = document.querySelector('[data-gallery-prev]');
    var nextButton = document.querySelector('[data-gallery-next]');

    function moveGallery(direction) {
        var picture = gallery.querySelector('.gallery-item');
        var motion = 'smooth';
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            motion = 'instant';
        }
        gallery.scrollBy({
            left: direction * (picture.getBoundingClientRect().width + 22),
            behavior: motion
        });
    }
    previousButton.addEventListener('click', function () {
        moveGallery(-1);
    });
    nextButton.addEventListener('click', function () {
        moveGallery(1);
    });
    gallery.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            moveGallery(event.key === 'ArrowRight' ? 1 : -1);
        }
    });
}

/* Contact form */
var form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        var fields = ['name', 'email', 'subject', 'message'];
        var status = document.getElementById('form-status');
        for (var i = 0; i < fields.length; i++) {
            var field = document.getElementById(fields[i]);
            if (!field.value.trim()) {
                status.textContent = 'Please complete all fields.';
                field.focus();
                return;
            }
        }
        status.textContent = 'Your details are ready. Please use the email link above to send your message. This form does not send email.';
    });
}
