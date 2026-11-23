$(document).ready(function () {
  // Pick greeting from current hour (Morning / Afternoon / Evening)
  function timeGreeting() {
    var h = new Date().getHours();
    if (h < 12) return "Good Morning";
    if (h < 17) return "Good Afternoon";
    return "Good Evening";
  }
  var quotes = [
    "Push yourself, because no one else will do it for you.",
    "Great things never come from comfort zones.",
    "Dream it. Wish it. Do it.",
    "Success is the sum of small efforts repeated daily.",
    "Don't stop when you're tired. Stop when you're done."
  ];

  // 1. On page load -> personalised greeting
  var name = "Visitor";
  $("#greeting").text(timeGreeting() + ", " + name + "!");
  $("#clock").text("Local time: " + new Date().toLocaleTimeString());

  // 2. Change Greeting -> random motivational quote
  $("#changeBtn").click(function () {
    $("#greeting").text(quotes[Math.floor(Math.random() * quotes.length)]);
  });

  // Extra: reset to time-based greeting
  $("#resetBtn").click(function () {
    $("#greeting").text(timeGreeting() + ", " + name + "!");
  });

  // 3. Toggle visibility of welcome message
  $("#toggleBtn").click(function () {
    $("#welcome").toggle();
  });

  // 4. Alert when greeting is clicked
  $("#greeting").click(function () {
    alert("You clicked: " + $(this).text());
  });
});
