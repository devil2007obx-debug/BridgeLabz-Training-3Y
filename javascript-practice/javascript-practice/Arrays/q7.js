$(document).ready(function () {
  // keep original titles so highlight can be reset
  $(".course h3").each(function () { $(this).data("orig", $(this).text()); });

  function filter() {
    var term = $.trim($("#search").val()).toLowerCase();
    var matched = 0;

    $(".course").each(function () {
      var $title = $(this).find("h3");
      var orig = $title.data("orig");
      var hit = orig.toLowerCase().indexOf(term) !== -1 ||
                $(this).find("p").text().toLowerCase().indexOf(term) !== -1;

      // 3. Toggle visibility of non-matching courses
      $(this).toggle(hit);
      if (hit) matched++;

      // 2. Highlight matched text using .css()
      $title.text(orig);
      if (term && orig.toLowerCase().indexOf(term) !== -1) {
        var i = orig.toLowerCase().indexOf(term);
        $title.empty()
          .append(document.createTextNode(orig.slice(0, i)))
          .append($("<span>").text(orig.slice(i, i + term.length)).css({ background: "yellow" }))
          .append(document.createTextNode(orig.slice(i + term.length)));
      }
    });

    // 4. Dynamic count
    $("#count").text(matched + " of " + $(".course").length + " courses matched");
    $("#none").toggle(matched === 0);
  }

  // 1. Real-time filter with .keyup()
  $("#search").keyup(filter);

  // 5. Clear -> reset list
  $("#clear").click(function () { $("#search").val("").focus(); filter(); });

  filter();
});
