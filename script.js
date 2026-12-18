// ===== SOCIAL MEDIA LINKS =====

const SOCIAL_URLS = {

    instagram: 'https://www.instagram.com/ultimatetechnologies.store/',

    x: '',

    linkedin: '',

    email: 'https://mail.google.com/mail/u/0/#inbox?compose=new',

    youtube: 'https://www.youtube.com/@UltimateTechnologies.Store2000'

};


// Official contact email
// Replace with your real email address.

const CONTACT_EMAIL = 'YOUR-EMAIL@example.com';


// ===== CHANGING ROLES ANIMATION =====

const roles = [

    'GAME DEVELOPMENT',
    'WEBSITE DEVELOPMENT',
    'VIDEO EDITING',
    'GRAPHIC DESIGNING',
    'SOFTWARE ENGINEERING',
    'AI FLEET MANAGEMENT SYSTEM',
    'AI LEARNING MANAGEMENT SYSTEM'

];

let roleIndex = 0;

const roleNode = document.getElementById('changingRole');

if (roleNode) {

    setInterval(() => {

        roleNode.classList.add('role-out');

        window.setTimeout(() => {

            roleIndex = (roleIndex + 1) % roles.length;

            roleNode.textContent = roles[roleIndex];

            roleNode.classList.remove('role-out');

        }, 220);

    }, 2000);

}


// ===== AUTOMATIC FOOTER YEAR =====

const yearNode = document.getElementById('year');

if (yearNode) {

    yearNode.textContent = new Date().getFullYear();

}


// ===== MOBILE NAVIGATION =====

const menuToggle = document.getElementById('menuToggle');

const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {

    menuToggle.addEventListener('click', () => {

        const opened = mainNav.classList.toggle('open');

        menuToggle.setAttribute(
            'aria-expanded',
            String(opened)
        );

    });


    // Close menu after clicking a navigation link.

    mainNav.querySelectorAll('a.nav-link').forEach(link => {

        link.addEventListener('click', () => {

            mainNav.classList.remove('open');

            menuToggle.setAttribute(
                'aria-expanded',
                'false'
            );

        });

    });

}


// ===== ACTIVE NAVIGATION ON SCROLL =====

const navLinks = [...document.querySelectorAll('.nav-link')];

function setActiveNav(hash) {

    navLinks.forEach(link => {

        link.classList.toggle(
            'active',
            link.getAttribute('href') === hash
        );

    });

}


// Update active navigation when clicked.

navLinks.forEach(link => {

    link.addEventListener('click', () => {

        setActiveNav(link.getAttribute('href'));

    });

});


// Update active navigation while scrolling.

if ('IntersectionObserver' in window) {

    const sectionObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    setActiveNav(`#${entry.target.id}`);

                }

            });

        },

        {
            rootMargin: '-30% 0px -60% 0px'
        }

    );


    document.querySelectorAll('main section[id]').forEach(section => {

        sectionObserver.observe(section);

    });

}


// ===== SOCIAL MEDIA LINKS =====

document.querySelectorAll('[data-social]').forEach(link => {

    const platform = link.dataset.social;

    const url = SOCIAL_URLS[platform];


    if (url) {

        link.href = url;

        link.target = '_blank';

        link.rel = 'noopener noreferrer';

    }

    else {

        link.addEventListener('click', event => {

            event.preventDefault();

            alert(
                'Please add your ' +
                platform +
                ' profile URL in script.js first.'
            );

        });

    }

});


// ===== CONTACT FORM =====

const contactForm = document.getElementById('contactForm');

if (contactForm) {

    contactForm.addEventListener('submit', event => {

        event.preventDefault();


        const formData = new FormData(contactForm);


        const name = formData.get('name');

        const email = formData.get('email');

        const message = formData.get('message');

        const note = document.getElementById('formNote');


        if (CONTACT_EMAIL === 'YOUR-EMAIL@example.com') {

            if (note) {

                note.textContent =
                    'Please add your official email address in script.js to enable message sending.';

            }

            return;

        }


        const subject = encodeURIComponent(
            'Message for Ultimate Technologies'
        );


        const body = encodeURIComponent(

            `Name: ${name}

Email: ${email}

Message:
${message}`

        );


        // Open visitor's email application.

        window.location.href =

            `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    });

}


// ===== BRIGHT MODE / DARK MODE =====

const themeToggle = document.getElementById('themeToggle');


function setBrightMode(enabled) {

    document.body.classList.toggle(
        'bright-mode',
        enabled
    );


    if (themeToggle) {

        themeToggle.textContent = enabled

            ? '☾ DARK MODE'

            : '☀ BRIGHT MODE';


        themeToggle.setAttribute(

            'aria-label',

            enabled
                ? 'Switch to dark mode'
                : 'Switch to bright mode'

        );


        themeToggle.title = enabled

            ? 'Switch to dark mode'

            : 'Switch to bright mode';

    }

}


// Restore saved theme.

if (themeToggle) {

    try {

        const savedTheme =

            localStorage.getItem(
                'ultimateTechnologiesBrightMode'
            );


        setBrightMode(savedTheme === 'true');

    }

    catch (error) {

        setBrightMode(false);

        console.warn(
            'Theme preference could not be restored.'
        );

    }


    // Change theme when button is clicked.

    themeToggle.addEventListener('click', () => {

        const enabled =

            !document.body.classList.contains('bright-mode');


        setBrightMode(enabled);


        try {

            localStorage.setItem(

                'ultimateTechnologiesBrightMode',

                String(enabled)

            );

        }

        catch (error) {

            console.warn(
                'Theme preference could not be saved.'
            );

        }

    });

}