$(function () {

    // Header Scroll
    $(window).scroll(function () {
        if ($(window).scrollTop() >= 60) {
            $("header").addClass("fixed-header");
        } else {
            $("header").removeClass("fixed-header");
        }
    });


    // Featured Owl Carousel
    $('.featured-projects-slider .owl-carousel').owlCarousel({
        center: true,
        loop: true,
        margin: 30,
        nav: false,
        dots: false,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: false,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            1000: {
                items: 3
            },
            1200: {
                items: 4
            }
        }
    })


    // Count
    $('.count').each(function () {
		$(this).prop('Counter', 0).animate({
			Counter: $(this).text()
		}, {
			duration: 1000,
			easing: 'swing',
			step: function (now) {
				$(this).text(Math.ceil(now));
			}
		});
	});


    // ScrollToTop
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    const btn = document.getElementById("scrollToTopBtn");
    btn.addEventListener("click", scrollToTop);

    window.onscroll = function () {
        const btn = document.getElementById("scrollToTopBtn");
        if (document.documentElement.scrollTop > 100 || document.body.scrollTop > 100) {
            btn.style.display = "flex";
        } else {
            btn.style.display = "none";
        }
    };


    // Aos
    // Contact form: open user's mail client with prefilled email
    (function () {
        const contactForm = document.querySelector('.get-in-touch form');
        if (!contactForm) return;
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const nameInput = contactForm.querySelector('input[type="text"]');
            const emailInput = contactForm.querySelector('input[type="email"]');
            const messageInput = contactForm.querySelector('textarea');
            const name = nameInput ? nameInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const message = messageInput ? messageInput.value.trim() : '';
            // Basic validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                if (emailInput) emailInput.focus();
                return;
            }
            if (!message) {
                alert('Please enter a message.');
                if (messageInput) messageInput.focus();
                return;
            }
            const subject = 'Contact from website';
            const bodyLines = [];
            if (name) bodyLines.push('Name: ' + name);
            bodyLines.push('Email: ' + email);
            bodyLines.push('');
            bodyLines.push('Message:');
            bodyLines.push(message);
            const mailto = 'mailto:procuremax0@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyLines.join('\n'));
            // UX: indicate we're opening the mail client
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            let originalText = null;
            if (submitBtn) {
                const span = submitBtn.querySelector('.btn-text');
                if (span) {
                    originalText = span.textContent;
                    span.textContent = 'Opening mail client...';
                } else {
                    originalText = submitBtn.textContent;
                    submitBtn.textContent = 'Opening mail client...';
                }
                submitBtn.disabled = true;
            }
            // open mail client
            window.location.href = mailto;
            // re-enable after a short delay in case mail client didn't open
            setTimeout(function () {
                if (submitBtn) {
                    if (submitBtn.querySelector('.btn-text')) submitBtn.querySelector('.btn-text').textContent = originalText;
                    else submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            }, 3000);
        });
    })();

    AOS.init({
        once: true,
    });

});

