// 🔐 SENHA DO CASAL
const COUPLE_PASSWORD = "180925";

let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

// 🔐 LOGIN
function checkPassword() {
  const input = document.getElementById("password").value;
  if (input === COUPLE_PASSWORD) {
    localStorage.setItem("logged", "true");
    document.getElementById("login").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
    renderCalendar();
  } else {
    document.getElementById("error").textContent = "Senha incorreta 💔";
  }
}

if (localStorage.getItem("logged") === "true") {
  document.getElementById("login").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  renderCalendar();
}

// 📅 FERIADOS
function getEaster(year) {
  const f = Math.floor,
    G = year % 19,
    C = f(year / 100),
    H = (C - f(C / 4) - f((8 * C + 13) / 25) + 19 * G + 15) % 30,
    I = H - f(H / 28) * (1 - f(29 / (H + 1)) * f((21 - G) / 11)),
    J = (year + f(year / 4) + I + 2 - C + f(C / 4)) % 7,
    L = I - J,
    month = 3 + f((L + 40) / 44),
    day = L + 28 - 31 * f(month / 4);
  return new Date(year, month - 1, day);
}

function getHolidays(year) {
  const easter = getEaster(year);
  return {
    "01-01": "Ano Novo",
    "21-04": "Tiradentes",
    "01-05": "Dia do Trabalho",
    "07-09": "Independência",
    "12-10": "Nossa Senhora",
    "02-11": "Finados",
    "15-11": "Proclamação",
    "25-12": "Natal",
    [`${easter.getMonth()+1}-${easter.getDate()}`]: "Páscoa"
  };
}

// 📅 CALENDÁRIO
function renderCalendar() {
  const calendar = document.getElementById("calendar");
  const monthYear = document.getElementById("monthYear");
  calendar.innerHTML = "";

  const holidays = getHolidays(currentYear);
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  monthYear.textContent = `${currentMonth + 1}/${currentYear}`;

  for (let i = 0; i < firstDay; i++) {
    calendar.appendChild(document.createElement("div"));
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const div = document.createElement("div");
    div.className = "day";

    const key = `${currentMonth + 1}-${day}`;
    if (holidays[key]) {
      div.classList.add("holiday");
      div.innerHTML = `<strong>${day}</strong><br>${holidays[key]}`;
    } else {
      div.textContent = day;
    }

    calendar.appendChild(div);
  }

  loadPhoto();
}

// ◀ ▶
function changeMonth(step) {
  currentMonth += step;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar();
}

// 📸 FOTO DO MÊS
function uploadPhoto(event) {
  const reader = new FileReader();
  reader.onload = () => {
    localStorage.setItem(`photo-${currentMonth}-${currentYear}`, reader.result);
    loadPhoto();
  };
  reader.readAsDataURL(event.target.files[0]);
}

function loadPhoto() {
  const img = document.getElementById("monthPhoto");
  const saved = localStorage.getItem(`photo-${currentMonth}-${currentYear}`);
  img.src = saved || "";
}
