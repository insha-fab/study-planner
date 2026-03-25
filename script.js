function calculatePlan() {
  let topics = parseFloat(document.getElementById("topics").value);
  let dateValue = document.getElementById("examDate").value;
  let timeValue = document.getElementById("examTime").value;

  let today = new Date();

  // ✅ Validation
  if (!topics || !dateValue || !timeValue) {
    alert("Please fill all fields");
    return;
  }

  if (topics <= 0) {
    alert("Enter a valid number of topics");
    return;
  }

  // Combine date + time
  let examDate = new Date(dateValue + "T" + timeValue);

  let timeDiff = examDate - today;

  if (timeDiff <= 0) {
    document.getElementById("result").innerHTML =
      "⚠️ Exam date & time must be in the future";
    return;
  }

  let daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  let output = "";


  document.addEventListener("mousemove", (e) => {
  const glow = document.querySelector(".cursor-glow");
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
  });

  // 🔥 If 1 day or less → hour-based planning
  if (daysLeft <= 1) {
    let hoursLeft = Math.ceil(timeDiff / (1000 * 60 * 60));
    let hoursPerTopic = hoursLeft / topics;

    let hrs = Math.floor(hoursPerTopic);
    let mins = Math.round((hoursPerTopic - hrs) * 60);

    // ✅ Smart message
    let message = "";
    if (hoursPerTopic < 2) {
      message = "⚠️ Fast pace! Stay consistent.";
    } else if (hoursPerTopic <= 5) {
      message = "✅ Balanced plan. You can manage this well.";
    } else {
      message = "😌 You have enough time. Plan comfortably.";
    }

    output = `
      ⏳ Hours Left: ${hoursLeft} <br>
      ⚡ Time per topic: ${hrs} hr ${mins} min <br><br>
      🧠 Suggestion: Study 1 topic every ${hrs} hr ${mins} min <br><br>
      ${message}
    `;
  } 
  
  // 📅 Otherwise → day-based planning
  else {
    let topicsPerDay = topics / daysLeft;

    // ✅ Smart message
    let message = "";
    if (topicsPerDay > 5) {
      message = "⚠️ Heavy workload ahead! Plan wisely.";
    } else if (topicsPerDay >= 2) {
      message = "✅ Balanced pace. Stay consistent.";
    } else {
      message = "😌 Light schedule. Revise regularly.";
    }

    output = `
      📅 Days Left: ${daysLeft} <br>
      📖 Study per day: ${topicsPerDay.toFixed(2)} topics <br><br>
      🧠 Suggestion: Complete at least ${Math.ceil(topicsPerDay)} topics daily <br><br>
      ${message}
    `;
  }

  document.getElementById("result").innerHTML = output;
}