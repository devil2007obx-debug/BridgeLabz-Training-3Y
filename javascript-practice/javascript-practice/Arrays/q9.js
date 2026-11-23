// 5. jQuery.noConflict(true) hands back each version so both work together.
// The newest loaded copy (3.7.1) is released first, which restores 1.12.4 to window.jQuery;
// the second call then releases 1.12.4 as well.
var $v2 = jQuery.noConflict(true); // jQuery 3.7.1 (modals + tooltips)
var $v1 = jQuery.noConflict(true); // jQuery 1.12.4 (carousel + active widget)

$v1(function ($) {          // $ is jQuery 1.12.4 inside this function
  // 1. Version 1 -> carousel rotation
  var slides = $(".cslide"), i = 0;
  slides.eq(0).show();
  setInterval(function () {
    slides.eq(i).fadeOut(400, function () {
      i = (i + 1) % slides.length;
      slides.eq(i).fadeIn(400);
    });
  }, 3000);

  // 3. Version 1 -> highlight active widget
  $(".widget").on("click", function () {
    $(".widget").removeClass("active");
    $(this).addClass("active");
  });
});

$v2(function ($) {          // $ is jQuery 3.7.1 inside this function
  $("#versions").text("Carousel uses jQuery " + $v1.fn.jquery + " | Modals & tooltips use jQuery " + $v2.fn.jquery);

  // 2. Version 2 -> modal popups for notifications
  $(".notify").on("click", function (e) {
    e.stopPropagation();
    $("#modalText").text($(this).data("msg"));
    $("#overlay").fadeIn(150);
  });
  $("#closeModal, #overlay").on("click", function () { $("#overlay").fadeOut(150); });
  $("#modal").on("click", function (e) { e.stopPropagation(); });

  // 4. Version 2 -> tooltips on hover
  $(".tt").on("mouseenter", function () {
    var o = $(this).offset();
    $("#tip").text($(this).data("tip")).css({ top: o.top - 30, left: o.left }).show();
  }).on("mouseleave", function () { $("#tip").hide(); });
});
