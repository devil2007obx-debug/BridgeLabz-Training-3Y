$(document).ready(function () {
  // 1. Click a manager -> highlight all direct reports (matched by data-manager)
  $(".manager .name").click(function () {
    var id = $(this).parent().data("id");
    $(".employee").removeClass("hl");
    $('.employee[data-manager="' + id + '"]').addClass("hl");
  });

  // 2. Hover employee -> show contact info using .next()
  $(".name").hover(
    function () { $(this).next(".contact").fadeIn(150); },
    function () { $(this).next(".contact").fadeOut(150); }
  );

  // 3. Click department -> colour all members using .children()
  $(".dept-title").click(function () {
    $(".employee").css("background", "");
    $(this).next().next(".members").children().css("background", "#cfe3ff");
  });

  // 4. Random employee -> highlight all of its siblings
  $("#random").click(function () {
    var all = $(".employee");
    var pick = all.eq(Math.floor(Math.random() * all.length));
    $(".employee").removeClass("sib hl").css("background", "");
    pick.siblings().addClass("sib");
    pick.addClass("hl");
  });

  // 5. Collapse/expand team using .parent() and .find()
  $(".toggle").click(function () {
    $(this).parent().find(".members").slideToggle(200);
  });
});
