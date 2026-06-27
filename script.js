const storageKey = "nuttakun-devpool-profile";

const defaultProfile = {
  version: 10,
  name: "Nuttakun",
  department: "Digital learner at PEA",
  reason: "I want to improve my web development skill and build useful digital tools for real users.",
  characterClass: "DevPool Candidate",
  hairColor: "#191827",
  shirtColor: "#17243f",
  auraColor: "#00f5d4",
  headsetColor: "#111827",
  glasses: true,
  headset: false,
  darkMode: false,
  skills: {
    "HTML/CSS": 7,
    JavaScript: 6,
    Git: 6,
    "Problem Solving": 8,
    Teamwork: 8,
    Creativity: 9
  }
};

let profile = loadProfile();

const elements = {
  displayName: document.querySelector("#displayName"),
  displayDepartment: document.querySelector("#displayDepartment"),
  displayReason: document.querySelector("#displayReason"),
  characterClass: document.querySelector("#characterClass"),
  buildLabel: document.querySelector("#buildLabel"),
  averageSkill: document.querySelector("#averageSkill"),
  levelBadge: document.querySelector("#levelBadge"),
  nameInput: document.querySelector("#nameInput"),
  departmentInput: document.querySelector("#departmentInput"),
  reasonInput: document.querySelector("#reasonInput"),
  classInput: document.querySelector("#classInput"),
  hairColorInput: document.querySelector("#hairColorInput"),
  shirtColorInput: document.querySelector("#shirtColorInput"),
  auraColorInput: document.querySelector("#auraColorInput"),
  headsetColorInput: document.querySelector("#headsetColorInput"),
  glassesInput: document.querySelector("#glassesInput"),
  headsetInput: document.querySelector("#headsetInput"),
  glasses: document.querySelector("#glasses"),
  headset: document.querySelector("#headset"),
  skillControls: document.querySelector("#skillControls"),
  resetButton: document.querySelector("#resetButton"),
  randomButton: document.querySelector("#randomButton"),
  themeButton: document.querySelector("#themeButton"),
  controlToggle: document.querySelector("#controlToggle"),
  controlDrawer: document.querySelector("#controlDrawer"),
  airBubble: document.querySelector("#airBubble"),
  canvas: document.querySelector("#skillChart")
};

function cloneDefaultProfile() {
  return JSON.parse(JSON.stringify(defaultProfile));
}

function loadProfile() {
  const savedProfile = localStorage.getItem(storageKey);

  if (!savedProfile) {
    return cloneDefaultProfile();
  }

  try {
    const parsedProfile = JSON.parse(savedProfile);
    const nextProfile = { ...cloneDefaultProfile(), ...parsedProfile };

    if (parsedProfile.version !== defaultProfile.version) {
      nextProfile.version = defaultProfile.version;
      nextProfile.darkMode = false;
      nextProfile.headset = false;
      nextProfile.hairColor = defaultProfile.hairColor;
      nextProfile.shirtColor = defaultProfile.shirtColor;
      nextProfile.auraColor = defaultProfile.auraColor;
      nextProfile.headsetColor = defaultProfile.headsetColor;
    }

    nextProfile.headsetColor ||= defaultProfile.headsetColor;

    return nextProfile;
  } catch (error) {
    return cloneDefaultProfile();
  }
}

function saveProfile() {
  localStorage.setItem(storageKey, JSON.stringify(profile));
}

function updateProfileView() {
  const average = getAverageSkill();
  const level = Math.round(average * 6);

  elements.displayName.textContent = profile.name || "Nuttakun";
  elements.displayDepartment.textContent = profile.department || "Digital learner at PEA";
  elements.displayReason.textContent = profile.reason || "Ready to learn and build useful digital tools.";
  elements.characterClass.textContent = profile.characterClass;
  elements.averageSkill.textContent = `AVG ${average.toFixed(1)}`;
  elements.levelBadge.textContent = `LV. ${level}`;
  elements.buildLabel.textContent = getBuildLabel(average);

  document.body.classList.toggle("dark", profile.darkMode);
  elements.themeButton.textContent = profile.darkMode ? "Light Mode" : "Dark Mode";

  document.documentElement.style.setProperty("--hair-color", profile.hairColor);
  document.documentElement.style.setProperty("--shirt-color", profile.shirtColor);
  document.documentElement.style.setProperty("--aura-color", profile.auraColor);
  document.documentElement.style.setProperty("--headset-color", profile.headsetColor);

  elements.glasses.style.display = profile.glasses ? "block" : "none";
  elements.headset.style.display = profile.headset ? "block" : "none";
}

function updateFormValues() {
  elements.nameInput.value = profile.name;
  elements.departmentInput.value = profile.department;
  elements.reasonInput.value = profile.reason;
  elements.classInput.value = profile.characterClass;
  elements.hairColorInput.value = profile.hairColor;
  elements.shirtColorInput.value = profile.shirtColor;
  elements.auraColorInput.value = profile.auraColor;
  elements.headsetColorInput.value = profile.headsetColor;
  elements.glassesInput.checked = profile.glasses;
  elements.headsetInput.checked = profile.headset;
}

function createSkillControls() {
  elements.skillControls.innerHTML = "";

  Object.entries(profile.skills).forEach(([skillName, skillValue]) => {
    const row = document.createElement("label");
    row.className = "skill-row";

    const name = document.createElement("span");
    name.textContent = skillName;

    const input = document.createElement("input");
    input.type = "range";
    input.min = "1";
    input.max = "10";
    input.value = skillValue;

    const value = document.createElement("strong");
    value.textContent = skillValue;

    input.addEventListener("input", () => {
      profile.skills[skillName] = Number(input.value);
      value.textContent = input.value;
      updateProfileView();
      drawRadarChart();
      saveProfile();
    });

    row.append(name, input, value);
    elements.skillControls.append(row);
  });
}

function drawRadarChart() {
  if (!elements.canvas) return;

  const ctx = elements.canvas.getContext("2d");
  const labels = Object.keys(profile.skills);
  const values = Object.values(profile.skills);
  const width = elements.canvas.width;
  const height = elements.canvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) * 0.24;

  ctx.clearRect(0, 0, width, height);
  ctx.font = "700 14px Chakra Petch, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let level = 1; level <= 5; level += 1) {
    drawPolygon(ctx, labels.length, centerX, centerY, radius * (level / 5), getGridColor());
  }

  labels.forEach((label, index) => {
    const angle = getAngle(index, labels.length);
    const lineX = centerX + Math.cos(angle) * radius;
    const lineY = centerY + Math.sin(angle) * radius;
    const labelX = centerX + Math.cos(angle) * (radius + 62);
    const labelY = centerY + Math.sin(angle) * (radius + 62);

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(lineX, lineY);
    ctx.strokeStyle = getGridColor();
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = getLabelColor();
    ctx.fillText(label, labelX, labelY - 8);
    ctx.fillStyle = "#ff2bd6";
    ctx.fillText(`${profile.skills[label]}/10`, labelX, labelY + 10);
  });

  ctx.beginPath();
  values.forEach((value, index) => {
    const angle = getAngle(index, labels.length);
    const pointRadius = radius * (value / 10);
    const x = centerX + Math.cos(angle) * pointRadius;
    const y = centerY + Math.sin(angle) * pointRadius;

    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.closePath();
  ctx.fillStyle = "rgba(0, 229, 255, 0.22)";
  ctx.strokeStyle = "#00e5ff";
  ctx.lineWidth = 3;
  ctx.fill();
  ctx.stroke();

  values.forEach((value, index) => {
    const angle = getAngle(index, labels.length);
    const pointRadius = radius * (value / 10);
    const x = centerX + Math.cos(angle) * pointRadius;
    const y = centerY + Math.sin(angle) * pointRadius;

    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#ff2bd6";
    ctx.fill();
  });
}

function drawPolygon(ctx, points, centerX, centerY, radius, color) {
  ctx.beginPath();
  for (let index = 0; index < points; index += 1) {
    const angle = getAngle(index, points);
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.strokeStyle = color;
  ctx.stroke();
}

function getAngle(index, total) {
  return (Math.PI * 2 * index) / total - Math.PI / 2;
}

function bindFormEvents() {
  elements.nameInput.addEventListener("input", () => updateText("name", elements.nameInput.value));
  elements.departmentInput.addEventListener("input", () => updateText("department", elements.departmentInput.value));
  elements.reasonInput.addEventListener("input", () => updateText("reason", elements.reasonInput.value));
  elements.classInput.addEventListener("change", () => updateText("characterClass", elements.classInput.value));

  elements.hairColorInput.addEventListener("input", () => updateColor("hairColor", elements.hairColorInput.value));
  elements.shirtColorInput.addEventListener("input", () => updateColor("shirtColor", elements.shirtColorInput.value));
  elements.auraColorInput.addEventListener("input", () => updateColor("auraColor", elements.auraColorInput.value));
  elements.headsetColorInput.addEventListener("input", () => updateColor("headsetColor", elements.headsetColorInput.value));

  elements.glassesInput.addEventListener("change", () => updateAccessory("glasses", elements.glassesInput.checked));
  elements.headsetInput.addEventListener("change", () => updateAccessory("headset", elements.headsetInput.checked));

  elements.themeButton.addEventListener("click", () => {
    profile.darkMode = !profile.darkMode;
    updateProfileView();
    drawRadarChart();
    saveProfile();
  });

  elements.randomButton.addEventListener("click", randomizeBuild);
  elements.controlToggle.addEventListener("click", toggleControlDrawer);

  elements.resetButton.addEventListener("click", () => {
    profile = cloneDefaultProfile();
    saveProfile();
    updateEverything();
  });
}

function toggleControlDrawer() {
  const willOpen = elements.controlDrawer.hidden || !elements.controlDrawer.classList.contains("is-open");

  if (willOpen) {
    elements.controlDrawer.hidden = false;
    requestAnimationFrame(() => {
      elements.controlDrawer.classList.add("is-open");
      elements.controlToggle.setAttribute("aria-expanded", "true");
      elements.controlToggle.querySelector("span").textContent = "Hide Customize Deck";
      elements.controlToggle.querySelector("strong").textContent = "-";
    });
  } else {
    elements.controlDrawer.classList.remove("is-open");
    elements.controlToggle.setAttribute("aria-expanded", "false");
    elements.controlToggle.querySelector("span").textContent = "Open Customize Deck";
    elements.controlToggle.querySelector("strong").textContent = "+";

    window.setTimeout(() => {
      if (!elements.controlDrawer.classList.contains("is-open")) {
        elements.controlDrawer.hidden = true;
      }
    }, 220);
  }
}

function updateText(key, value) {
  profile[key] = value;
  updateProfileView();
  saveProfile();
}

function updateColor(key, value) {
  profile[key] = value;
  updateProfileView();
  saveProfile();
}

function updateAccessory(key, value) {
  profile[key] = value;
  updateProfileView();
  saveProfile();
}

function randomizeBuild() {
  const classes = ["Novice Coder", "Frontend Runner", "Automation Tech", "Problem Solver", "DevPool Candidate"];
  const hairPalette = ["#191827", "#2b1b2f", "#4b2a18", "#1f2937", "#233142"];
  const jacketPalette = ["#17243f", "#1e3a5f", "#143d4c", "#30224d", "#263b2f"];
  const neonPalette = ["#00f5d4", "#00e5ff", "#ff2bd6", "#ffd166", "#8b5cf6"];
  const headsetPalette = ["#111827", "#1f2937", "#263b2f", "#30224d", "#143d4c"];

  profile.characterClass = classes[Math.floor(Math.random() * classes.length)];
  profile.hairColor = hairPalette[Math.floor(Math.random() * hairPalette.length)];
  profile.shirtColor = jacketPalette[Math.floor(Math.random() * jacketPalette.length)];
  profile.auraColor = neonPalette[Math.floor(Math.random() * neonPalette.length)];
  profile.headsetColor = headsetPalette[Math.floor(Math.random() * headsetPalette.length)];
  profile.glasses = true;
  profile.headset = Math.random() > 0.35;

  Object.keys(profile.skills).forEach((skillName) => {
    profile.skills[skillName] = Math.floor(Math.random() * 5) + 6;
  });

  saveProfile();
  updateEverything();
}

async function loadAirQuality() {
  const latitude = 13.7563;
  const longitude = 100.5018;
  const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${latitude}&longitude=${longitude}&current=pm2_5,us_aqi`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Air quality API failed");
    }

    const data = await response.json();
    const pm25 = Math.round(data.current.pm2_5);
    const aqi = Math.round(data.current.us_aqi);
    const label = getAirLabel(aqi);

    elements.airBubble.textContent = `PM2.5 ${pm25} | AQI ${aqi} ${label}`;
  } catch (error) {
    elements.airBubble.textContent = "Air data unavailable";
  }
}

function getAirLabel(aqi) {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy";
  return "Alert";
}

function getAverageSkill() {
  const values = Object.values(profile.skills);
  const total = values.reduce((sum, value) => sum + value, 0);
  return total / values.length;
}

function getBuildLabel(average) {
  if (average >= 8.5) return "High Potential Builder";
  if (average >= 7) return "Creative Web Builder";
  if (average >= 5.5) return "Growing Developer";
  return "Learning Adventurer";
}

function getGridColor() {
  return document.body.classList.contains("dark") ? "#2d3a4f" : "#dbe3ed";
}

function getLabelColor() {
  return document.body.classList.contains("dark") ? "#a8b3c7" : "#64748b";
}

function updateEverything() {
  updateFormValues();
  updateProfileView();
  createSkillControls();
  drawRadarChart();
}

updateEverything();
bindFormEvents();
loadAirQuality();
