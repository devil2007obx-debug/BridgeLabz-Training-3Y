// Q3 - jQuery AJAX with query parameters and PATCH
$(function () {
  var API = "http://localhost:3003/tasks";

  function load() {
    var f = $("#filter").val(), params = {};
    if (f === "completed") params.completed = true;       // /tasks?completed=true
    else if (f !== "all") params.priority = f;            // /tasks?priority=high
    $.getJSON(API, params)
      .done(render)
      .fail(function () { $("#msg").text("Could not load tasks."); });
  }

  function render(tasks) {
    var $ul = $("#tasks").empty();
    if (!tasks.length) { $ul.append("<li>No tasks found</li>"); return; }
    $.each(tasks, function (_, t) {
      $ul.append($("<li>").toggleClass("done", t.completed).attr("data-id", t.id)
        .append($('<input type="checkbox">').prop("checked", t.completed))
        .append($('<span class="t">').text(t.title))
        .append($('<span class="badge">').text(t.priority)));
    });
  }

  // Checkbox click -> PATCH completed (delegated: works for re-rendered rows)
  $("#tasks").on("change", "input", function () {
    var $li = $(this).closest("li"), box = this, done = box.checked;
    $.ajax({ url: API + "/" + $li.data("id"), method: "PATCH",
             contentType: "application/json", data: JSON.stringify({ completed: done }) })
      .done(function () { $li.toggleClass("done", done); if ($("#filter").val() !== "all") load(); })
      .fail(function () { box.checked = !done; $("#msg").text("Update failed."); });
  });

  $("#filter").on("change", load);
  load();
});
