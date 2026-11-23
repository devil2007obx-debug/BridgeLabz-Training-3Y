$(document).ready(function () {
  // 1. Click question -> toggle its answer
  $(".question").click(function () {
    $(this).next(".answer").slideToggle(200);
  });

  // 2. Hover -> change question colour
  $(".question").hover(
    function () { $(this).css("color", "#2f5bd8"); },
    function () { $(this).css("color", ""); }
  );

  // 3. Double-click -> collapse all answers
  $(".question").dblclick(function () {
    $(".answer").slideUp(200);
  });

  // 4. Focus on answer input -> highlight parent FAQ item
  $(".answer input").focus(function () {
    $(this).closest(".faq-item").css("background", "#fff3b0");
  });

  // 5. Blur -> reset background colour
  $(".answer input").blur(function () {
    $(this).closest(".faq-item").css("background", "");
  });
});
