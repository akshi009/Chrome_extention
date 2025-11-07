const setTimer = document.getElementById("setTimer");
const addTask = document.getElementById("addTask");
const progress = document.getElementById("progress");
let timerInterval = null;
const topTimer = document.getElementById("topTimer");
const page = document.createElement("div");
const reset = document.createElement("button");
reset.textContent = "Reset Dream Timer";

// setTimer.addEventListener("click", () => {
page.innerHTML = "";
const heading = document.createElement("h3");
heading.textContent = "Set your Dream Timer!";
page.appendChild(heading);

const options = document.createElement("div");
// options.style.display = "flex";
// options.style.flexDirection = "column";
// options.style.gap = "10px";

const todayDiv = document.createElement("div");
const todayLabel = document.createElement("label");
todayLabel.textContent = "Start Date: ";
const todayInput = document.createElement("input");
todayInput.type = "date";

const today = new Date().toISOString().split("T")[0];
todayInput.value = today;

todayDiv.appendChild(todayLabel);
todayDiv.appendChild(todayInput);

const manualDiv = document.createElement("div");
const manualLabel = document.createElement("label");
manualLabel.textContent = "End date: ";
const manualInput = document.createElement("input");
manualInput.type = "date";

manualDiv.appendChild(manualLabel);
manualDiv.appendChild(manualInput);

const start = document.createElement("button");
start.textContent = "Start Dream Run";
start.addEventListener("click", () => {
  startInput = todayInput.value || localStorage.getItem("startDate");
  endInput = manualInput.value || localStorage.getItem("endDate");

  if (!startInput || !endInput) {
    alert("Please select both start and end dates.");
    return;
  }

  if (endInput <= startInput) {
    alert("End date must be after start date.");
    return;
  }
  localStorage.setItem("startDate", startInput);
  localStorage.setItem("endDate", endInput);
  alert(`Dream Run started from ${startInput} to ${endInput}! Good luck!`);
  startcountDown(startInput, endInput);
});

options.appendChild(todayDiv);
options.appendChild(manualDiv);
options.appendChild(start);
page.appendChild(options);
window.addEventListener("DOMContentLoaded", () => {
  const savedStart = localStorage.getItem("startDate");
  const savedEnd = localStorage.getItem("endDate");

  if (savedStart && savedEnd) {
    todayInput.value = savedStart;
    manualInput.value = savedEnd;
    // Resume the countdown with saved dates
    startcountDown(savedStart, savedEnd);
  }
});
// });
// addTask.addEventListener("click", () => {
//   page.innerHTML = "add task!";
// });
// progress.addEventListener("click", () => {
//   page.innerHTML = "progress!";
// });

// page.style.backgroundColor = "lightblue";
// page.style.padding = "10px";
// page.style.marginTop = "10px";
document.querySelector(".container").appendChild(page);
function startcountDown(start, end) {
  if (timerInterval) clearInterval(timerInterval);

  // Convert string dates to Date objects
  const endDate = new Date(end).getTime();

  timerInterval = setInterval(() => {
    const now = new Date().getTime(); // Get CURRENT time every second
    const distance = endDate - now; // Calculate from NOW to end date

    if (distance <= 0) {
      clearInterval(timerInterval);
      topTimer.innerHTML =
        '<span><span class="emoji">🎉</span>Dream Day Reached!</span>';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    topTimer.innerHTML = `
    <span>
      <span class="emoji"></span>
      <span style="font-size: 20px; margin-bottom: 3px; display: inline-block;">
        ${days}d ${hours}h ${minutes}m ${seconds}s
      </span>
      <br> left to your Dream Day!
    </span>
  `;  
  }, 1000);

}
if (localStorage.getItem("startDate") && localStorage.getItem("endDate")) {
  options.innerHTML = "";
  heading.textContent = "";
  options.appendChild(reset);
  reset.addEventListener("click", () => {
    options.innerHTML = "";
    options.appendChild(todayDiv);
    options.appendChild(manualDiv);
    options.appendChild(start);
  });
}
