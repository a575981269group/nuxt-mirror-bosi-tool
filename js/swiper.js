$(window).on('scroll', function (event) {
    var scroll = $(window).scrollTop();
    if (scroll < 50) {
        $('.header').removeClass('sticky');
    } else {
        $('.header').addClass('sticky');
    }
});

$(".tf-btn").click(function () {
    $(".lang-close").css("display", "block");
    $(".lang_cont").css("display", "block");
});
$(".lang-close").click(function () {
    $(".lang_cont").css("display", "none");
    $(".lang-close").css("display", "none");
});

// ===== 回到顶部（稳定版，绝对可用）=====
$(window).scroll(function () {
    if ($(this).scrollTop() > 200) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
});

$(document).on("click", ".back-to-top", function () {
    $("html, body").animate({ scrollTop: 0 }, 700);
    return false;
});
// ==========================================

$(".header-search").click(function () {
    $(".offcanvas-search").css("display", "block");
    $(".offcanvas-search").css("opacity", "1");
});
$(".btn-close-search").click(function () {
    $(".offcanvas-search").css("display", "none");
    $(".offcanvas-search").css("opacity", "0");
});

new Swiper('.s-box-portfolio .swiper', {
    speed: 1500,
    slidesPerView: 4,
    spaceBetween: 30,
    loop: true,
    autoplay: true,
    navigation: {
        nextEl: '.s-box-portfolio .next',
        prevEl: '.s-box-portfolio .prev',
    },
    breakpoints: {
        767: { slidesPerView: 1, spaceBetween: 20 },
        1000: { slidesPerView: 2, spaceBetween: 30 },
        1500: { slidesPerView: 3, spaceBetween: 30 }
    }
});

new Swiper('.s-project .swiper', {
    speed: 1500,
    slidesPerView: 3,
    spaceBetween: 30,
    loop: true,
    autoplay: true,
    navigation: {
        nextEl: '.s-project .next',
        prevEl: '.s-project .prev',
    },
    breakpoints: {
        767: { slidesPerView: 1, spaceBetween: 20 },
        1000: { slidesPerView: 2, spaceBetween: 30 },
        1500: { slidesPerView: 3, spaceBetween: 30 }
    }
});

new Swiper('.s-blog-post .swiper', {
    speed: 1500,
    slidesPerView: 3,
    spaceBetween: 30,
    loop: true,
    autoplay: true,
    navigation: {
        nextEl: '.s-blog-post .next',
        prevEl: '.s-blog-post .prev',
    },
    breakpoints: {
        767: { slidesPerView: 1, spaceBetween: 20 },
        1000: { slidesPerView: 2, spaceBetween: 30 },
        1500: { slidesPerView: 3, spaceBetween: 30 }
    }
});