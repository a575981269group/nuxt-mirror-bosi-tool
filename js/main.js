(function ($) {
    ("use strict");

    // 防止重复执行
    var isInited = false;

    var openNavMobile = () => {
        if (isInited) return;
        isInited = true;

        if ($(".header").hasClass("header")) {
            // 先清空旧事件
            $(".mobile-button, .overlay-mobile-nav, .mobile-nav-close").off().on("click", () => {
                $(".mobile-nav-wrap").toggleClass("active");
                $("body").toggleClass("no-scroll");
            });

            $(document).off("click", ".menu-item-has-children-mobile").on(
                "click",
                ".menu-item-has-children-mobile",
                function () {
                    var args = { duration: 200 };
                    if ($(this).hasClass("active")) {
                        $(this).children(".sub-menu-mobile").slideUp(args);
                        $(this).removeClass("active");
                    } else {
                        $(".sub-menu-mobile").slideUp(args);
                        $(this).children(".sub-menu-mobile").slideDown(args);
                        $(".menu-item-has-children-mobile").removeClass("active");
                        $(this).addClass("active");
                    }
                }
            );
        }
    };

    var footer = function () {
        var args = { duration: 250 };
        $(".footer-title-mobile").off().on("click", function () {
            $(this).parent(".footer-col-block").toggleClass("open");
            if (!$(this).parent(".footer-col-block").is(".open")) {
                $(this).next().slideUp();
            } else {
                $(this).next().slideDown();
            }
        });
    };

    // Dom Ready
    $(function () {
        openNavMobile();
        footer();
    });
})(jQuery);