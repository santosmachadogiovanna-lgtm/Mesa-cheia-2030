$(document).ready(function() {
  $('#mobile_btn').on('click', function () {
    $('#mobile_menu').toggleClass('active');
    $('#mobile_btn').find('i').toggleClass('fa-x');
  });

  const sections = $('section');
  const navItems = $('.nav-item');

  $(window).on('scroll', function () {
    const header = $('header');
    const scrollPosition = $(window).scrollTop() - header.outerHeight();

    let activeSectionIndex = 0;

    if (scrollPosition <= 0) {
      header.css('box-shadow', 'none');
    } else {
      header.css('box-shadow', '0 2px 6px rgba(0,0,0,0.1)');
    }

    sections.each(function(i) {
      const section = $(this);
      const sectionTop = section.offset().top - 96;
      const sectionBottom = sectionTop + section.outerHeight();

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        activeSectionIndex = i;
        return false;
      }
    });

    navItems.removeClass('active');
    $(navItems[activeSectionIndex]).addClass('active');
  });

  // ScrollReveal animações
  ScrollReveal().reveal('#home h1, #home p, #home img', { duration: 1000, origin: 'bottom', distance: '50px' });
  ScrollReveal().reveal('#about h2, #about p, .team-grid div', { duration: 1000, origin: 'left', distance: '50px', interval: 100 });
  ScrollReveal().reveal('#donation h2, #donation p, #donation ul', { duration: 1000, origin: 'right', distance: '50px', interval: 100 });
  ScrollReveal().reveal('#nutricionista h2, .nutri-card, .faq p', { duration: 1000, origin: 'bottom', distance: '50px', interval: 100 });
  ScrollReveal().reveal('#receitas h2, #receitas article', { duration: 1000, origin: 'top', distance: '50px', interval: 100 });
});
$(document).ready(function() { 
    // Botão do menu mobile
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $(this).find('i').toggleClass('fa-x'); // muda o ícone (hambúrguer ↔ X)
    });

    // Fechar menu ao clicar em um link
    $('#mobile_menu a').on('click', function() {
        $('#mobile_menu').removeClass('active');
        $('#mobile_btn i').removeClass('fa-x').addClass('fa-bars');
    });

    const sections = $('section');
    const navItems = $('.nav-item');

    // Scroll + destaque no menu
    $(window).on('scroll', function () {
        const header = $('header');
        const scrollPosition = $(window).scrollTop() - header.outerHeight();

        let activeSectionIndex = 0;

        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none');
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1)');
        }

        sections.each(function(i) {
            const section = $(this);
            const sectionTop = section.offset().top - 96;
            const sectionBottom = sectionTop + section.outerHeight();

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false;
            }
        });

        navItems.removeClass('active');
        $(navItems[activeSectionIndex]).addClass('active');
    });

    // Animações com ScrollReveal
    ScrollReveal().reveal('#cta, .dish, #testimonial_chef, .feedback', {
        duration: 1500,
        distance: '20%',
        easing: 'ease-in-out',
        reset: true
    });
});

