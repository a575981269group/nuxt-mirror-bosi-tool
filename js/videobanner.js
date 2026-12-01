  var myVar;
 var mainswiper = new Swiper(".swiper-renewal-main", {
        swiperPerView: 1,
        slidesPerGroup: 1,
		
       pagination: {
                el:".main_slide_handler",
                el: ".swiper-pagination",                                       
               clickable: true,
              // type: "fraction"
             },
             navigation: {
               nextEl: ".swiper-button-next",
               prevEl: ".swiper-button-prev"
             },
             on: {
               slideChange: function () {
                 $('.swiper-pagination2 ul li').removeClass('active');
                 $('.swiper-pagination2 ul li').eq(this.realIndex).addClass('active');
              						 
                 },                     
    
               transitionStart: function () {
				     clearTimeout(myVar); 
                 var videos = document.querySelectorAll('.swiper-renewal-main .swiper-slide video')
  
                 if (videos !== null || videos !== undefined) {
                   videos.forEach(function (video) {
                     video.pause()
                   })
                 }
               },
               transitionEnd: function () {
                 var activeIndex = this.activeIndex
                 var activeSlide = document.querySelectorAll('.swiper-renewal-main .swiper-slide')[activeIndex]
                 var activeVideo = activeSlide.getElementsByTagName('video')[0]

                 if (activeVideo !== undefined) {
                 activeVideo.play()
                 activeVideo.addEventListener('ended', function(){
                    mainswiper.slideNext()
                 })
                 }  else {
myVar = setTimeout(function () {
					mainswiper.slideNext()
				}, 5000);
                 }
               },              
               
             },
             loop: true,
             // loopedSlides: secondSlide.length
         } 
         );
         
function topBannerHeight() {
    headHeight = $(".headmain").height();
      $(".renewal-main .swiper-renewal-main ").css(
        "max-height",
        "calc(100vh - " + headHeight + "px )"
      );
    }
	    topBannerHeight();