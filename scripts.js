/* Header */
var header = document.querySelector('.site-header');
var menuButton = document.querySelector('.menu-toggle');

function updateHeader() {
    if (header) {
        header.classList.toggle('small-header', window.scrollY > 100);
    }
}

window.addEventListener('scroll', updateHeader);
updateHeader();

function closeMenu() {
    if (header && menuButton) {
        header.classList.remove('show-menu');
        menuButton.setAttribute('aria-expanded', 'false');
    }
}

if (header && menuButton) {
    menuButton.addEventListener('click', function () {
        header.classList.toggle('show-menu');

        menuButton.setAttribute(
            'aria-expanded',
            header.classList.contains('show-menu')
        );
    });

    document.addEventListener('keydown', function (event) {
        if (
            event.key === 'Escape' &&
            header.classList.contains('show-menu')
        ) {
            closeMenu();
            menuButton.focus();
        }
    });
}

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

        if (!picture) {
            return;
        }

        var motion = 'smooth';

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            motion = 'instant';
        }

        gallery.scrollBy({
            left: direction * (picture.getBoundingClientRect().width + 22),
            behavior: motion
        });
    }

    if (previousButton) {
        previousButton.addEventListener('click', function () {
            moveGallery(-1);
        });
    }

    if (nextButton) {
        nextButton.addEventListener('click', function () {
            moveGallery(1);
        });
    }

    gallery.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            moveGallery(event.key === 'ArrowRight' ? 1 : -1);
        }
    });
}

/* Contact form */
var contactForm = document.getElementById('email-contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async function (event) {
        event.preventDefault();

        var button = contactForm.querySelector('button[type="submit"]');
        var status = document.getElementById('form-status');

        if (button.disabled) {
            return;
        }

        if (!contactForm.reportValidity()) {
            return;
        }

        var fields = ['name', 'email', 'subject', 'message'];

        for (var i = 0; i < fields.length; i++) {
            var field = document.getElementById(fields[i]);

            if (!field.value.trim()) {
                status.textContent = 'Please complete all fields.';
                field.focus();
                return;
            }
        }

        button.disabled = true;
        button.textContent = 'Sending…';
        status.textContent = 'Sending your message…';

        try {
            var response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                status.textContent =
                    'Message sent. Thank you for getting in touch!';

                contactForm.reset();
            } else {
                status.textContent =
                    'Unable to send. Please try again or use the email link above.';
            }
        } catch (error) {
            status.textContent =
                'Connection problem. Please try again or use the email link above.';
        } finally {
            button.disabled = false;
            button.textContent = 'Send Message';
        }
    });
}