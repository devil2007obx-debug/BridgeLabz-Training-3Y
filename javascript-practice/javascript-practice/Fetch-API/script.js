// Q1 - Live search with jQuery AJAX (json-server full-text search: ?q=value)
$(function () {
  var API = "http://localhost:3001/products";
  var timer, lastReq;

  function render(list) {
    var $ul = $("#results").empty();
    if (!list.length) { $ul.append("<li>No products found</li>"); return; }
    $.each(list, function (_, p) {
      $ul.append($("<li>")
        .append($('<img class="thumb">').attr("src", p.image))
        .append($("<strong>").text(p.name))
        .append($("<span>").text("Rs " + p.price)));
    });
  }

  function search(q) {
    if (lastReq) lastReq.abort();            // cancel outdated request
    $("#loading").show();                    // loading indicator ON
    lastReq = $.ajax({ url: API, method: "GET", data: { q: q } })
      .done(render)
      .fail(function (xhr, status) {
        if (status !== "abort") $("#results").html('<li class="err">Could not reach the server.</li>');
      })
      .always(function () { $("#loading").hide(); });
  }

  // Fires on every keystroke (small debounce to avoid spamming the server)
  $("#search").on("input", function () {
    var v = $.trim($(this).val());
    clearTimeout(timer);
    timer = setTimeout(function () { search(v); }, 200);
  });

  search("");  // show all products on load
});
