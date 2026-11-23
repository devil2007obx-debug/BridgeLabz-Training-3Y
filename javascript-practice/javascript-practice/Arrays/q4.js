$(document).ready(function () {
  // 1. Hide / 2. Show
  $("#hide").click(function () { $(".banner").not(".slide").hide(); });
  $("#show").click(function () { $(".banner").not(".slide").show(); });

  // 3. Slide up / down
  $("#slideUp").click(function () { $(".banner").not(".slide").slideUp(400); });
  $("#slideDown").click(function () { $(".banner").not(".slide").slideDown(400); });

  // 4. Fade out / in gradually
  $("#fadeOut").click(function () { $(".banner").not(".slide").fadeOut(600); });
  $("#fadeIn").click(function () { $(".banner").not(".slide").fadeIn(600); });

  // 5. Auto-rotate banners every 5 seconds with fadeOut/fadeIn
  var slides = $("#rotator .slide"), current = 0;
  slides.eq(0).show();
  setInterval(function () {
    slides.eq(current).fadeOut(500, function () {
      current = (current + 1) % slides.length;
      slides.eq(current).fadeIn(500);
    });
  }, 5000);
});
