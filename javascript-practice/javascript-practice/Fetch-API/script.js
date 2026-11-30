// Q2 - XMLHttpRequest: GET all employees, PATCH on toggle with optimistic UI
var API = "http://localhost:3002/employees";
var list = document.getElementById("list");
var msg = document.getElementById("msg");

function showMsg(text, cls) { msg.textContent = text; msg.className = cls || ""; }

function render(employees) {
  list.innerHTML = "";
  employees.forEach(function (emp) {
    var li = document.createElement("li");
    li.innerHTML = '<span class="name"></span><span class="st"></span>' +
      '<label class="sw"><input type="checkbox"><span class="sl"></span></label>';
    li.querySelector(".name").textContent = emp.name;
    var box = li.querySelector("input");
    var st = li.querySelector(".st");
    box.checked = emp.status === "active";
    st.textContent = emp.status;

    box.addEventListener("change", function () {
      var newStatus = box.checked ? "active" : "inactive";
      st.textContent = newStatus;                       // update UI immediately
      patchStatus(emp.id, newStatus, function (ok) {
        if (!ok) {                                      // failed -> revert UI + error
          box.checked = !box.checked;
          st.textContent = box.checked ? "active" : "inactive";
          showMsg("Could not update " + emp.name + ". Please try again.", "err");
        } else {
          showMsg(emp.name + " is now " + newStatus, "ok");
        }
      });
    });
    list.appendChild(li);
  });
}

function patchStatus(id, status, done) {
  var xhr = new XMLHttpRequest();
  xhr.open("PATCH", API + "/" + id);
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.onload = function () { done(xhr.status >= 200 && xhr.status < 300); };
  xhr.onerror = function () { done(false); };
  xhr.send(JSON.stringify({ status: status }));
}

// GET all employees
var xhr = new XMLHttpRequest();
xhr.open("GET", API);
xhr.onload = function () {
  if (xhr.status === 200) render(JSON.parse(xhr.responseText));
  else showMsg("Failed to load employees.", "err");
};
xhr.onerror = function () { showMsg("Server not reachable.", "err"); };
xhr.send();
