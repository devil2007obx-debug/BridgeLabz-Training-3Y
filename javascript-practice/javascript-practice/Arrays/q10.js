$(document).ready(function () {
  // Emails that already exist (simulated database)
  var registered = ["admin@site.com", "john@example.com", "sara@example.com", "test@test.com", "demo@demo.com"];
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // 5. Mark field invalid/valid dynamically with .css()
  function setState($field, msg) {
    $("#e-" + $field.attr("id")).text(msg);
    $field.css("border", msg ? "2px solid red" : "2px solid green");
    return !msg;
  }

  function checkName() {                       // 1. not empty
    return setState($("#name"), $.trim($("#name").val()) ? "" : "Name is required");
  }
  function checkEmail() {                      // 2. format + uniqueness
    var v = $.trim($("#email").val()).toLowerCase();
    if (!emailRe.test(v)) return setState($("#email"), "Enter a valid email address");
    if ($.inArray(v, registered) !== -1) return setState($("#email"), "This email is already registered");
    return setState($("#email"), "");
  }
  function checkPassword() {                   // 3. min 8 characters
    return setState($("#password"), $("#password").val().length >= 8 ? "" : "Password must be at least 8 characters");
  }

  // Live validation when leaving a field
  $("#name").blur(checkName);
  $("#email").blur(checkEmail);
  $("#password").blur(checkPassword);

  $("#regForm").submit(function (e) {
    e.preventDefault();
    var a = checkName(), b = checkEmail(), c = checkPassword();   // run all checks
    if (a && b && c) {
      // 4. Success message
      registered.push($.trim($("#email").val()).toLowerCase());
      $("#ok").text("Registration successful! Welcome, " + $.trim($("#name").val()) + ".").fadeIn();
      this.reset();
      $("input").css("border", "");
    } else {
      $("#ok").hide();
    }
  });
});
