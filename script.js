const form = document.getElementById("bookingForm");
const messageEl = document.getElementById("formMessage");
const yearSpan = document.getElementById("year");
const dateInput = document.getElementById("date");

// Footer year
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Simple booking calendar
const calendarEl = document.getElementById("bookingCalendar");
const monthLabelEl = document.getElementById("calMonthLabel");
const prevBtn = document.getElementById("calPrev");
const nextBtn = document.getElementById("calNext");

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let selectedDate = null;

const dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function pad(n) {
  return n < 10 ? "0" + n : "" + n;
}

function formatDateForInput(date) {
  const y = date.getFullYear();
  const m = pad(date.getMonth() + 1);
  const d = pad(date.getDate());
  return `${y}-${m}-${d}`;
}

function isSameDate(d1, d2) {
  return (
    d1 &&
    d2 &&
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

function renderCalendar(month, year) {
  if (!calendarEl || !monthLabelEl) return;

  calendarEl.innerHTML = "";

  // Header row
  dayNames.forEach((name) => {
    const cell = document.createElement("div");
    cell.className = "calendar-day header";
    cell.textContent = name;
    calendarEl.appendChild(cell);
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    const cell = document.createElement("div");
    cell.className = "calendar-day empty";
    calendarEl.appendChild(cell);
  }

  // Days
  for (let day = 1; day <= daysInMonth; day++) {
    const cellDate = new Date(year, month, day);
    cellDate.setHours(0, 0, 0, 0);

    const cell = document.createElement("div");
    cell.className = "calendar-day";

    const isPast = cellDate < today;
    if (isPast) {
      cell.classList.add("disabled");
    } else {
      cell.classList.add("enabled");
    }

    if (selectedDate && isSameDate(cellDate, selectedDate)) {
      cell.classList.add("selected");
    }

    cell.textContent = day;

    if (!isPast) {
      cell.addEventListener("click", () => {
        selectedDate = cellDate;
        if (dateInput) {
          dateInput.value = formatDateForInput(cellDate);
        }
        renderCalendar(currentMonth, currentYear);
      });
    }

    calendarEl.appendChild(cell);
  }

  const monthName = new Date(year, month, 1).toLocaleString("default", {
    month: "long",
    year: "numeric"
  });
  monthLabelEl.textContent = monthName;
}

// Navigation
if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    if (currentMonth === 0) {
      currentMonth = 11;
      currentYear--;
    } else {
      currentMonth--;
    }
    renderCalendar(currentMonth, currentYear);
  });
}

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    if (currentMonth === 11) {
      currentMonth = 0;
      currentYear++;
    } else {
      currentMonth++;
    }
    renderCalendar(currentMonth, currentYear);
  });
}

// Initialize selectedDate from input (if already set)
if (dateInput && dateInput.value) {
  const parts = dateInput.value.split("-");
  if (parts.length === 3) {
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10) - 1;
    const d = parseInt(parts[2], 10);
    selectedDate = new Date(y, m, d);
    currentMonth = m;
    currentYear = y;
  }
}

// Render initial calendar
renderCalendar(currentMonth, currentYear);

// Keep calendar in sync if user uses native date picker
if (dateInput) {
  dateInput.addEventListener("change", () => {
    if (!dateInput.value) return;
    const parts = dateInput.value.split("-");
    if (parts.length === 3) {
      const y = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10) - 1;
      const d = parseInt(parts[2], 10);
      selectedDate = new Date(y, m, d);
      currentMonth = m;
      currentYear = y;
      renderCalendar(currentMonth, currentYear);
    }
  });
}

// Form submit
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("serviceType").value;
    const date = document.getElementById("date").value;
    const slot = document.getElementById("timeSlot").value;
    const area = document.getElementById("area").value.trim();

    if (!name || !phone || !service || !date || !slot || !area) {
      messageEl.textContent = "Please fill all required fields to confirm your booking.";
      messageEl.style.color = "#f97373";
      return;
    }

    messageEl.style.color = "#a5f3fc";
    messageEl.textContent =
      "Thank you, " +
      name +
      "! Your booking request has been recorded. Our team will confirm it shortly by call or WhatsApp.";

    form.reset();
    selectedDate = null;
    renderCalendar(currentMonth, currentYear);
  });
}
