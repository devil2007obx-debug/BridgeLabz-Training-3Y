$(document).ready(function () {
  // 4. Attribute selector: products that have a data-discount attribute get a badge
  $(".product[data-discount]").each(function () {
    $(this).prepend('<strong style="color:#e08a00">' + $(this).attr("data-discount") + ' OFF</strong>');
  });

  // 1 + 5. Click product -> highlight; alert if out of stock (data attribute)
  $(".product").click(function () {
    $(this).toggleClass("highlight");
    if ($(this).data("stock") === 0) {
      alert($(this).find("h3").text() + " is out of stock!");
    }
  });

  // 2. Hover -> show additional details
  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  // 3. Favourite icon toggles the "selected" class
  $(".fav").click(function (e) {
    e.stopPropagation(); // don't trigger the product click
    $(this).toggleClass("selected");
    $(this).html($(this).hasClass("selected") ? "&#9829;" : "&#9825;");
  });
});
