const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];

$("#year").textContent = new Date().getFullYear();

const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
$$(".main-nav a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Keep the admissions checklist on this device.
const checklistKey = "nsc-admissions-checklist-v1";
const checklist = $$(".checklist input");
try {
  const saved = JSON.parse(localStorage.getItem(checklistKey) || "[]");
  checklist.forEach((box, i) => box.checked = Boolean(saved[i]));
  checklist.forEach(box => box.addEventListener("change", () => {
    localStorage.setItem(checklistKey, JSON.stringify(checklist.map(item => item.checked)));
  }));
} catch (_) { /* Local storage may be unavailable; checklist still works for this visit. */ }

// GPA calculator. Grade-point mappings are common examples, not a substitute for a school's regulations.
const rows = $("#courseRows");
const scale = $("#gradeScale");
const result = $("#gpaResult");
const gradeOptions = {
  5: [["A",5],["B",4],["C",3],["D",2],["E",1],["F",0]],
  4: [["A",4],["B",3],["C",2],["D",1],["F",0]]
};
function addCourse(name="", units="3", grade="A") {
  const row = document.createElement("div");
  row.className = "course-row";
  const nameInput = document.createElement("input");
  nameInput.type = "text"; nameInput.placeholder = "Course code"; nameInput.value = name; nameInput.setAttribute("aria-label","Course name or code");
  const unitInput = document.createElement("input");
  unitInput.type = "number"; unitInput.min = "1"; unitInput.max = "30"; unitInput.step = "1"; unitInput.value = units; unitInput.setAttribute("aria-label","Credit units");
  const gradeSelect = document.createElement("select");
  gradeSelect.setAttribute("aria-label","Course grade");
  const remove = document.createElement("button");
  remove.type = "button"; remove.className = "remove-course"; remove.textContent = "×"; remove.setAttribute("aria-label","Remove course");
  function fillGrades() {
    const previous = gradeSelect.value || grade;
    gradeSelect.replaceChildren();
    gradeOptions[scale.value].forEach(([letter]) => {
      const option = document.createElement("option"); option.value = letter; option.textContent = letter; gradeSelect.append(option);
    });
    gradeSelect.value = gradeOptions[scale.value].some(([letter]) => letter === previous) ? previous : "A";
  }
  fillGrades();
  scale.addEventListener("change", fillGrades);
  remove.addEventListener("click", () => { row.remove(); });
  row.append(nameInput, unitInput, gradeSelect, remove);
  rows.append(row);
}
function showMessage(title, message) {
  result.innerHTML = "";
  const label = document.createElement("span"); label.className = "result-label"; label.textContent = title;
  const strong = document.createElement("strong"); strong.textContent = "—";
  const small = document.createElement("small"); small.textContent = message;
  result.append(label, strong, small);
}
function calculate() {
  const currentScale = Number(scale.value);
  const currentGrades = Object.fromEntries(gradeOptions[currentScale]);
  let qualityPoints = 0, totalUnits = 0;
  const courseRows = $$(".course-row", rows);
  if (!courseRows.length) return showMessage("CHECK YOUR ENTRIES", "Add at least one course.");
  for (const row of courseRows) {
    const units = Number($('input[type="number"]', row).value);
    const grade = $("select", row).value;
    if (!Number.isInteger(units) || units < 1 || units > 30 || !(grade in currentGrades)) {
      return showMessage("CHECK YOUR ENTRIES", "Enter a valid credit unit (1–30) and grade for every course.");
    }
    qualityPoints += units * currentGrades[grade];
    totalUnits += units;
  }
  const previousPoints = Number($("#previousPoints").value || 0);
  const previousUnits = Number($("#previousUnits").value || 0);
  if (!Number.isFinite(previousPoints) || previousPoints < 0 ||
      !Number.isInteger(previousUnits) || previousUnits < 0 ||
      ((previousPoints === 0) !== (previousUnits === 0))) {
    return showMessage("CHECK PREVIOUS RESULTS", "Enter both previous totals, or leave both at zero.");
  }
  const combinedPoints = qualityPoints + previousPoints;
  const combinedUnits = totalUnits + previousUnits;
  const cgpa = combinedPoints / combinedUnits;
  result.innerHTML = "";
  const label = document.createElement("span"); label.className = "result-label"; label.textContent = "YOUR CUMULATIVE CGPA";
  const strong = document.createElement("strong"); strong.textContent = `${cgpa.toFixed(2)} / ${currentScale.toFixed(1)}`;
  const small = document.createElement("small"); small.textContent = `${combinedUnits} total credit units · ${combinedPoints.toFixed(1)} total quality points`;
  result.append(label, strong, small);
}
$("#addCourse").addEventListener("click", () => addCourse());
$("#calculateGpa").addEventListener("click", calculate);
$("#resetCourses").addEventListener("click", () => {
  rows.replaceChildren();
  addCourse(); addCourse(); addCourse();
  showMessage("YOUR RESULT", "Add your courses to calculate your GPA.");
});
addCourse("GST 101"); addCourse("MTH 101"); addCourse("CHM 101");

// Scholarship directory search and filter.
const search = $("#scholarshipSearch");
const type = $("#scholarshipType");
const cards = $$(".scholarship-card");
function filterScholarships() {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesText = card.dataset.search.includes(query) || card.textContent.toLowerCase().includes(query);
    const matchesType = type.value === "all" || card.dataset.type === type.value;
    card.hidden = !(matchesText && matchesType);
    if (!card.hidden) visible++;
  });
  $("#scholarshipEmpty").hidden = visible !== 0;
}
search.addEventListener("input", filterScholarships);
type.addEventListener("change", filterScholarships);

// Register offline shell where supported (works on HTTPS hosting or localhost).
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
