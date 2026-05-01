// ---------- PAGE SWITCH ----------
function showPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ---------- STORAGE ----------
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];
let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

// ---------- TASKS ----------
function addTask() {
  let input = document.getElementById("taskInput");

  if (!input.value) return;

  tasks.push({
    text: input.value,
    done: false,
    priority: "medium"
  });

  input.value = "";
  saveAll();
}

function loadTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((t, i) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span class="${t.priority}">
        ${t.done ? "✔" : "⬜"} ${t.text}
      </span>
    `;

    li.onclick = () => {
      t.done = !t.done;
      saveAll();
    };

    list.appendChild(li);
  });
}

// ---------- ATTENDANCE ----------
function addAttendance() {
  let name = document.getElementById("subjectName").value;
  let total = +document.getElementById("totalClasses").value;
  let attended = +document.getElementById("attendedClasses").value;

  if (!name) return;

  attendance.push({ name, total, attended });
  saveAll();
}

function loadAttendance() {
  let list = document.getElementById("attendanceList");
  list.innerHTML = "";

  attendance.forEach(a => {
    let percent = Math.round((a.attended / a.total) * 100);
    let li = document.createElement("li");
    li.textContent = `${a.name}: ${percent}%`;
    list.appendChild(li);
  });
}

// ---------- SUBJECTS ----------
function addSubject() {
  let input = document.getElementById("subjectInput");
  if (!input.value) return;

  subjects.push({ name: input.value });
  input.value = "";
  saveAll();
}

function loadSubjects() {
  let list = document.getElementById("subjectList");
  list.innerHTML = "";

  subjects.forEach(s => {
    let li = document.createElement("li");
    li.textContent = s.name;
    list.appendChild(li);
  });
}

// ---------- ANALYTICS ----------
let analyticsChart;

function loadAnalytics() {
  let completed = tasks.filter(t => t.done).length;
  let pending = tasks.length - completed;

  if (analyticsChart) analyticsChart.destroy();

  analyticsChart = new Chart(document.getElementById("analyticsChart"), {
    type: "bar",
    data: {
      labels: ["Completed", "Pending"],
      datasets: [{
        data: [completed, pending],
        backgroundColor: ["#22c55e", "#ef4444"]
      }]
    }
  });
}

// ---------- DASHBOARD ----------
let taskChart;

function initCharts() {
  new Chart(document.getElementById("attendanceChart"), {
    type: "doughnut",
    data: {
      labels: ["Present", "Absent"],
      datasets: [{
        data: [80, 20],
        backgroundColor: ["#22c55e", "#ef4444"]
      }]
    }
  });

  taskChart = new Chart(document.getElementById("taskChart"), {
    type: "doughnut",
    data: {
      labels: ["Done", "Remaining"],
      datasets: [{
        data: [0, 100],
        backgroundColor: ["#3b82f6", "#1e293b"]
      }]
    }
  });
}

function updateDashboard() {
  let done = tasks.filter(t => t.done).length;
  let total = tasks.length;

  let percent = total ? Math.round((done / total) * 100) : 0;

  document.getElementById("productivity").textContent = percent + "%";

  taskChart.data.datasets[0].data = [percent, 100 - percent];
  taskChart.update();
}

// ---------- SAVE ----------
function saveAll() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("attendance", JSON.stringify(attendance));
  localStorage.setItem("subjects", JSON.stringify(subjects));

  loadAll();
}

function loadAll() {
  loadTasks();
  loadAttendance();
  loadSubjects();
  loadAnalytics();
  updateDashboard();
}

// ---------- INIT ----------
initCharts();
loadAll();