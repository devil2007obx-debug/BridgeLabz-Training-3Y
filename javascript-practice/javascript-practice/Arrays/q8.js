$(document).ready(function () {
  var count = 5, $selected = null;

  function makePost(title, text, cls) {
    return $('<article class="post"></article>').addClass(cls || "")
      .append($("<h3>").text(title)).append($("<p>").text(text));
  }

  // 1. Add new post at the end
  $("#addPost").click(function () {
    count++;
    $("#posts").append(makePost("New Post " + count, "Fresh content for post " + count + "."));
  });

  // 2. Prepend featured post at the top
  $("#addFeatured").click(function () {
    count++;
    $("#posts").prepend(makePost("Featured Post " + count, "Do not miss this featured update!", "featured"));
  });

  // 3. Remove last post
  $("#removeLast").click(function () { $("#posts .post:last").remove(); });

  // Select a post (delegated so new posts work too)
  $("#posts").on("click", ".post", function () {
    $(".post").css("outline", "");
    $selected = $(this).css("outline", "3px solid #2f5bd8");
  });

  // 4. Add tag with .before() / .after()
  $("#addTag").click(function () {
    var text = $.trim($("#tagText").val());
    if (!$selected) { alert("Select a post first"); return; }
    if (!text) { alert("Enter a tag name"); return; }
    var $tag = $('<span class="tag"></span>').text("#" + text);
    var $p = $selected.find("p");
    if ($("#tagPos").val() === "before") $p.before($tag); else $p.after($tag);
    $("#tagText").val("");
  });

  // 5. Highlight posts containing a keyword
  function highlight() {
    var k = $.trim($("#keyword").val()).toLowerCase();
    $(".post").removeClass("kw");
    if (!k) return;
    $(".post").filter(function () {
      return $(this).text().toLowerCase().indexOf(k) !== -1;
    }).addClass("kw");
  }
  $("#hl").click(highlight);
  $("#keyword").keyup(highlight);
  $("#hlClear").click(function () { $("#keyword").val(""); highlight(); });
});
