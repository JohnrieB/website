function toggleReadMore(button) {
    const card = button.parentElement;
    card.classList.toggle('expanded');
    if (card.classList.contains('expanded')) {
        button.innerText = 'Read Less';
    } else {
        button.innerText = 'Read More';
    }
}

// Helper func, turn off navbar highlights
function clearActiveLinks() {
    document.getElementById('nav-home').classList.remove('active');
    document.getElementById('nav-about').classList.remove('active');
    document.getElementById('nav-announcements').classList.remove('active');
    document.getElementById('nav-services').classList.remove('active');
    document.getElementById('nav-contact').classList.remove('active');
}

function showHomeView(e) {
    if (e) e.preventDefault(); // stops the page from reloading
    document.getElementById('home-section').style.display = 'block';
    document.getElementById('about-detail-section').style.display = 'none';

    // Safety checks in case you haven't made these HTML elements yet
    if (document.getElementById('services-section')) document.getElementById('services-section').style.display = 'none';
    if (document.getElementById('contact-section')) document.getElementById('contact-section').style.display = 'none';

    clearActiveLinks();
    document.getElementById('nav-home').classList.add('active');
}

function showAnnouncementsView(e) {
    if (e) e.preventDefault()
    showHomeView();
    clearActiveLinks();
    const annNav = document.getElementById('nav-announcements');
    if (annNav) annNav.classList.add('active');
    setTimeout(() => {
        const announcementBlock = document.getElementById('announcements-section');
        if (announcementBlock) {
            announcementBlock.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 50);
}

function showAboutView(e) {
    e.preventDefault(); // stops the page from reloading
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('about-detail-section').style.display = 'block';

    if (document.getElementById('services-section')) document.getElementById('services-section').style.display = 'none';
    if (document.getElementById('contact-section')) document.getElementById('contact-section').style.display = 'none';

    clearActiveLinks();
    document.getElementById('nav-about').classList.add('active');

}

function showServicesView(e) {
    e.preventDefault(); // stops the page from reloading
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('about-detail-section').style.display = 'none';

    if (document.getElementById('services-section')) document.getElementById('services-section').style.display = 'block';
    if (document.getElementById('contact-section')) document.getElementById('contact-section').style.display = 'none';

    clearActiveLinks();
    document.getElementById('nav-services').classList.add('active');
}

function showContactView(e) {
    e.preventDefault(); // stops the page from reloading
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('about-detail-section').style.display = 'none';

    if (document.getElementById('services-section')) document.getElementById('services-section').style.display = 'none';
    if (document.getElementById('contact-section')) document.getElementById('contact-section').style.display = 'block';

    clearActiveLinks();
    document.getElementById('nav-contact').classList.add('active');
}

//slider
let currentSlideIndex = 0;

function moveSlider(direction) {
    const track = document.getElementById('office-track');
    const slides = document.querySelectorAll('.office-slide');
    const totalSlides = slides.length;

    if (!track || totalSlides === 0) return;

    currentSlideIndex += direction;

    //Loop logic

    if (currentSlideIndex >= totalSlides) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = totalSlides - 1;
    }

    track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
}
