<script>
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.asosiy-nav');
        header.classList.toggle("skrol-boldi", window.scrollY > 50);

        const sections = document.querySelectorAll('section, header');
        const navLinks = document.querySelectorAll('.nav-link');

        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('faol');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('faol');
            }
        });
    });

    document.querySelectorAll('.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: 'smooth'
            });
        });
    });
</script>