
// MOBILE NAVIGATION MENU

const menu = document.getElementById('menu');
const links = document.getElementById('links');

menu.addEventListener('click', function () {

    const opened = links.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(opened));

});


// NAVIGATION BUTTONS

// Highlight the selected navigation link.
// Close the mobile menu after selecting a section.

const navLinks = links.querySelectorAll('a');

navLinks.forEach(function (link) {

    link.addEventListener('click', function () {

        navLinks.forEach(function (item) {

            item.classList.remove('active');

        });

        link.classList.add('active');

        links.classList.remove('open');

        menu.setAttribute('aria-expanded', 'false');

    });

});


// DISPLAY PERSONAL PHOTOGRAPHS

// Show a photograph only when its PNG file is available.

document.querySelectorAll('.photo img').forEach(function (img) {

    function showPhoto() {

        img.hidden = false;

        img.previousElementSibling.hidden = true;

    }

    img.addEventListener('load', showPhoto);

    if (img.complete && img.naturalWidth > 0) {

        showPhoto();

    }

});
