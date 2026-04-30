// NAVIGATION
function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// THEME
function toggleTheme(){
  document.body.classList.toggle("light");
}

// TASKS
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask(){
  let text = taskInput.value;
  let pr = priority.value;

  tasks.push({text, pr, done:false});
  localStorage.setItem("tasks", JSON.stringify(tasks));

  renderTasks();
}

function renderTasks(){
  taskList.innerHTML="";
  tasks.forEach((t,i)=>{
    taskList.innerHTML+=`
      <li>
      <input type="checkbox" ${t.done?"checked":""} onchange="toggleTask(${i})">
      ${t.text} (${t.pr})
      <button onclick="deleteTask(${i})">❌</button>
      </li>`;
  });

  taskCount.innerText = tasks.length;
}

function toggleTask(i){
  tasks[i].done = !tasks[i].done;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(i){
  tasks.splice(i,1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// ATTENDANCE
let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

function addAttendance(){
  let s = subjectName.value;
  let t = total.value;
  let a = attended.value;

  let percent = (a/t)*100;

  attendance.push({s, percent});
  localStorage.setItem("attendance", JSON.stringify(attendance));

  renderAttendance();
}

function renderAttendance(){
  attendanceList.innerHTML="";
  attendance.forEach(a=>{
    attendanceList.innerHTML+=`<li>${a.s}: ${a.percent.toFixed(1)}%</li>`;
  });

  let avg = attendance.reduce((x,y)=>x+y.percent,0)/attendance.length || 0;
  attendanceDisplay.innerText = avg.toFixed(1)+"%";
}

// PROGRESS
let topics = JSON.parse(localStorage.getItem("topics")) || [];

function addTopic(){
  topics.push({name:topic.value, done:false});
  localStorage.setItem("topics", JSON.stringify(topics));
  renderTopics();
}

function renderTopics(){
  topicList.innerHTML="";
  topics.forEach((t,i)=>{
    topicList.innerHTML+=`
      <li>
      <input type="checkbox" onchange="toggleTopic(${i})">
      ${t.name}
      </li>`;
  });

  let done = topics.filter(t=>t.done).length;
  let percent = (done/topics.length)*100 || 0;
  progressDisplay.innerText = percent.toFixed(1)+"%";
}

function toggleTopic(i){
  topics[i].done=!topics[i].done;
  localStorage.setItem("topics", JSON.stringify(topics));
  renderTopics();
}

// REMINDERS
let reminders = [];

function addReminder(){
  let text = reminderText.value;
  let time = reminderTime.value;

  reminders.push({text,time});

  setTimeout(()=>{
    alert("Reminder: "+text);
  }, new Date(time) - new Date());

  renderReminders();
}

function renderReminders(){
  reminderList.innerHTML="";
  reminders.forEach(r=>{
    reminderList.innerHTML+=`<li>${r.text}</li>`;
  });
}

// ANALYTICS CHART
function loadChart(){
  new Chart(document.getElementById("analyticsChart"),{
    type:"bar",
    data:{
      labels:["Tasks","Attendance","Progress"],
      datasets:[{
        data:[
          tasks.length,
          parseFloat(attendanceDisplay.innerText)||0,
          parseFloat(progressDisplay.innerText)||0
        ]
      }]
    }
  });
}

// LOAD
window.onload = ()=>{
  renderTasks();
  renderAttendance();
  renderTopics();
  loadChart();
}