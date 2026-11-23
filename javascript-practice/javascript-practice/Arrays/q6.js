$(document).ready(function () {
  // 5. Success message dynamically inserted into the DOM
  function notify(text) {
    var $m = $('<div id="msg"></div>').text(text);
    $("#msgBox").empty().append($m);
    $m.fadeIn(200).delay(1800).fadeOut(300, function () { $(this).remove(); });
  }

  // Attach .on() click handlers to one topic row (used for old + new topics)
  function bindTopic($li) {
    var name = $li.find(".label").text();
    // 1. Subscribe -> enable notifications
    $li.find(".sub").on("click", function () {
      $li.addClass("on").find(".status").text("Notifications ON");
      notify("Subscribed to " + name);
    });
    // 2. Unsubscribe -> disable notifications
    $li.find(".unsub").on("click", function () {
      $li.removeClass("on").find(".status").text("Off");
      notify("Unsubscribed from " + name);
    });
    // 4. Remove -> detach the handlers with .off(), then remove the row
    $li.find(".remove").on("click", function () {
      $li.find(".sub, .unsub").off("click").prop("disabled", true);
      notify("Removed " + name);
      $li.fadeOut(300, function () { $(this).remove(); });
    });
  }

  $(".topic").each(function () { bindTopic($(this)); });

  // 3. Dynamically add a new topic and attach events with .on()
  $("#add").click(function () {
    var name = $.trim($("#newTopic").val());
    if (!name) { notify("Please enter a topic name"); return; }
    var $li = $('<li class="topic"><span class="label"></span><span class="status">Off</span>' +
      '<button class="sub">Subscribe</button><button class="unsub">Unsubscribe</button>' +
      '<button class="remove">Remove</button></li>');
    $li.find(".label").text(name);
    $("#topics").append($li);
    bindTopic($li);
    $("#newTopic").val("");
    notify("Added topic " + name);
  });
});
