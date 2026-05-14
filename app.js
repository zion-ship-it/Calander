const STORAGE = {
  custom: "calender.customHolidays.v1",
  admin: "calender.adminHolidays.v1",
  deleted: "calender.deletedSeedHolidays.v1"
};

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const adminAnswer = "piano";

const categoryColors = {
  Food: "#ef8354",
  Internet: "#2d9cdb",
  Invented: "#8e6ccf",
  Real: "#78a85a",
  Global: "#3aa6a0",
  School: "#f7c948",
  Release: "#e85d75",
  Custom: "#1f7a8c",
  Pop: "#ff9f1c"
};

const seasonalBannerImages = {
  winter: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1200&q=80",
  spring: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80",
  summer: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  fall: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
};

const knownHolidays = {
  "01-01": ["New Year's Day", "Real", "Global", "real", "A fresh start, a loud countdown, and a suspicious number of resolutions.", "🎆"],
  "01-04": ["World Braille Day", "Real", "Global", "real", "A day recognizing Braille and accessible reading.", "⠿"],
  "01-25": ["Opposite Day", "Internet", "Internet", "internet", "Say yes by saying no, unless that means yes. Perfectly clear.", "↔️"],
  "02-02": ["Groundhog Day", "Real", "USA", "real", "A weather forecast with a tiny bit more drama than usual.", "🌤️"],
  "02-09": ["Pizza Day", "Food", "Global", "internet", "A circular excuse to argue about toppings.", "🍕"],
  "02-14": ["Valentine's Day", "Real", "Global", "real", "A day for romance, candy, cards, and panic flowers.", "💌"],
  "03-08": ["International Women's Day", "Real", "Global", "real", "A global day recognizing women's rights and achievements.", "♀️"],
  "03-14": ["Pi Day", "School", "Global", "school", "Math gets dessert privileges.", "🥧"],
  "03-17": ["St. Patrick's Day", "Real", "Global", "real", "A cultural and religious holiday with a very green public image.", "☘️"],
  "04-01": ["April Fools' Day", "Internet", "Global", "internet", "The internet becomes even less trustworthy for 24 hours.", "🃏"],
  "04-22": ["Earth Day", "Real", "Global", "real", "A day focused on environmental awareness and action.", "🌎"],
  "05-01": ["May Day", "Real", "Europe", "real", "Spring festivals, labor history, and flower energy in one date.", "🌷"],
  "05-04": ["Star Wars Day", "Pop", "Global", "internet", "May the fourth be with every calendar that enjoys a pun.", "🌌"],
  "05-05": ["Cinco de Mayo", "Real", "USA", "real", "A Mexican historical date that became widely observed in the United States.", "🎺"],
  "06-07": ["Donut Day", "Food", "USA", "internet", "A fried circle with excellent public relations.", "🍩"],
  "06-21": ["Summer Solstice", "Real", "Global", "real", "The longest daylight stretch of the year in the Northern Hemisphere.", "☀️"],
  "07-04": ["Independence Day", "Real", "USA", "real", "Fireworks, cookouts, and a very loud national birthday.", "🎇"],
  "07-17": ["World Emoji Day", "Internet", "Global", "internet", "A day for tiny symbols carrying suspiciously large feelings.", "😀"],
  "08-08": ["International Cat Day", "Real", "Global", "real", "A day for celebrating cats and their executive control of furniture.", "🐱"],
  "08-19": ["World Photography Day", "Real", "Global", "real", "A day for noticing light, frames, and camera rolls with too many duplicates.", "📷"],
  "09-19": ["Talk Like a Pirate Day", "Internet", "Global", "internet", "An internet classic that somehow still sails.", "🏴‍☠️"],
  "09-21": ["International Day of Peace", "Real", "Global", "real", "A United Nations observance focused on peace.", "🕊️"],
  "10-31": ["Halloween", "Real", "USA", "real", "Costumes, candy, spooky porch math, and suspicious pumpkins.", "🎃"],
  "11-11": ["Singles' Day", "Real", "Asia", "real", "A major shopping and pop culture date that began as a celebration of single life.", "🛍️"],
  "11-28": ["Red Planet Release Watch", "Release", "Global", "release", "A placeholder-style release date slot for movies, games, tech, or music you want to track.", "🚀"],
  "12-21": ["Winter Solstice", "Real", "Global", "real", "The shortest daylight stretch of the year in the Northern Hemisphere.", "❄️"],
  "12-25": ["Christmas Day", "Real", "Global", "real", "A major religious and cultural holiday observed in many parts of the world.", "🎄"],
  "12-31": ["New Year's Eve", "Real", "Global", "real", "The calendar's dramatic exit interview.", "🥂"]
};

const inventedNames = [
  "Tiny Victory Day", "Lost Sock Memorial Day", "Backwards Breakfast Day", "Name Your Lamp Day",
  "Invisible Parade Day", "Snack Drawer Appreciation Day", "Mysterious Button Day",
  "Compliment a Spreadsheet Day", "Forgotten Bookmark Day", "Chair Spin Day",
  "No Reason Confetti Day", "Almost Famous Sandwich Day", "Second Favorite Color Day",
  "Calendar Goblet Day", "Unsent Draft Day", "Pocket Crumb Day", "Emergency Pancake Day",
  "Floor Is Diplomacy Day", "Extremely Specific Hat Day", "Soft Launch Your Mood Day"
];

const foodNames = ["Pancake", "Noodle", "Pickle", "Toast", "Cupcake", "Taco", "Waffle", "Soup"];
const schoolNames = ["Pajama Class", "Pencil", "Library Whisper", "Recess", "Show and Tell", "Gold Star"];
const releaseNames = ["Trailer Drop", "Album Watch", "Game Patch", "Book Launch", "Tech Rumor", "Premiere Night"];

let state = {
  activeDate: randomStartupDate(),
  selectedDate: new Date(),
  activeView: "calendar",
  activeLetter: "A",
  search: "",
  adminUnlocked: false,
  editCustomId: null,
  sessionSeed: Date.now()
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function randomStartupDate() {
  const today = new Date();
  const year = -3000 + Math.floor(Math.random() * 5101);
  const date = new Date(today);
  date.setFullYear(year, today.getMonth(), today.getDate());
  return date;
}

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function dateKey(date) {
  return `${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function isoDate(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function displayYear(year) {
  return year <= 0 ? `${Math.abs(year) + 1} BCE` : String(year);
}

function displayMonthYear(date) {
  return `${monthNames[date.getMonth()]} ${displayYear(date.getFullYear())}`;
}

function parseHolidayDate(holiday) {
  const date = new Date(state.activeDate);
  date.setFullYear(holiday.year || state.activeDate.getFullYear(), holiday.month - 1, holiday.day);
  return date;
}

function daysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

function typeLabel(type) {
  const labels = {
    real: "Real",
    invented: "Invented",
    release: "Release",
    school: "School",
    internet: "Internet",
    custom: "Custom"
  };
  return labels[type] || type;
}

function colorFor(category, fallback) {
  return fallback || categoryColors[category] || categoryColors.Invented;
}

function sizedImage(url, width) {
  if (url.includes("images.unsplash.com")) {
    return url.replace(/w=\d+/, `w=${width}`);
  }
  return url;
}

function pickRandomHolidayImage(key, width = 640) {
  const seed = encodeURIComponent(`calender-${hashText(key)}`);
  return `https://picsum.photos/seed/${seed}/${width}/360`;
}

function holidayDisplayImage(holiday, width = 640) {
  return pickRandomHolidayImage(`${holiday.id}-${holiday.name}`, width);
}

function seasonForMonth(monthIndex) {
  return monthIndex <= 1 || monthIndex === 11 ? "winter" : monthIndex <= 4 ? "spring" : monthIndex <= 7 ? "summer" : "fall";
}

function monthImage(monthIndex) {
  return seasonalBannerImages[seasonForMonth(monthIndex)];
}

function hashText(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function validDate(month, day, year = 2024) {
  const date = new Date();
  date.setFullYear(year, month - 1, day);
  return date.getMonth() === month - 1 && date.getDate() === day;
}

function generatedHoliday(month, day) {
  const key = `${pad(month)}-${pad(day)}`;
  if (knownHolidays[key]) {
    const [name, category, region, type, description, emoji] = knownHolidays[key];
    return {
      id: `seed-${key}`,
      name,
      month,
      day,
      category,
      region,
      type,
      description,
      emoji,
      color: colorFor(category),
      repeatsYearly: true,
      notes: "",
      source: "seed"
    };
  }

  const index = hashText(key);
  const lane = index % 5;
  let category = "Invented";
  let region = "Global";
  let type = "invented";
  let emoji = "✨";
  let name = inventedNames[index % inventedNames.length];
  let description = "A Calender original made to keep this date from sitting around doing nothing.";

  if (lane === 1) {
    category = "Food";
    region = "Internet";
    type = "internet";
    emoji = "🍽️";
    name = `${foodNames[index % foodNames.length]} Day`;
    description = "A snack-sized observance for anyone who thinks the calendar should be edible.";
  } else if (lane === 2) {
    category = "School";
    region = "USA";
    type = "school";
    emoji = "✏️";
    name = `${schoolNames[index % schoolNames.length]} Day`;
    description = "An elementary-school-style holiday with low stakes and high sticker potential.";
  } else if (lane === 3) {
    category = "Release";
    region = ["USA", "Europe", "Asia"][index % 3];
    type = "release";
    emoji = "📣";
    name = `${releaseNames[index % releaseNames.length]} Slot`;
    description = "A flexible pop culture or release-date slot you can replace in Admin.";
  } else if (lane === 4) {
    category = "Internet";
    region = "Internet";
    type = "internet";
    emoji = "🧃";
    name = `Tiny Internet Holiday ${month}/${day}`;
    description = "A small web-born excuse to make the day feel less empty.";
  }

  return {
    id: `seed-${key}`,
    name,
    month,
    day,
    category,
    region,
    type,
    description,
    emoji,
    color: colorFor(category),
    repeatsYearly: true,
    notes: "",
    source: "seed"
  };
}

function seedHolidays() {
  const holidays = [];
  for (let month = 1; month <= 12; month += 1) {
    const total = daysInMonth(2024, month - 1);
    for (let day = 1; day <= total; day += 1) {
      holidays.push(generatedHoliday(month, day));
    }
  }
  return holidays;
}

function loadAllHolidays() {
  const deleted = new Set(readJson(STORAGE.deleted, []));
  const admin = readJson(STORAGE.admin, []);
  const adminIds = new Set(admin.map((holiday) => holiday.id));
  const seed = seedHolidays().filter((holiday) => !deleted.has(holiday.id) && !adminIds.has(holiday.id));
  return [
    ...seed,
    ...admin,
    ...readJson(STORAGE.custom, [])
  ];
}

function holidaysForDate(date) {
  const key = dateKey(date);
  return loadAllHolidays()
    .filter((holiday) => {
      const matchesDay = `${pad(holiday.month)}-${pad(holiday.day)}` === key;
      const matchesYear = holiday.repeatsYearly !== false || holiday.year === date.getFullYear();
      return matchesDay && matchesYear;
    })
    .sort((a, b) => featuredScore(a) - featuredScore(b));
}

function featuredScore(holiday) {
  return hashText(`${holiday.id}-${state.sessionSeed}`);
}

function setSeason() {
  const month = state.activeDate.getMonth();
  document.body.dataset.season = seasonForMonth(month);
}

function render() {
  setSeason();
  renderView();
  renderCalendar();
  renderList();
  renderAdmin();
}

function renderView() {
  $$(".view").forEach((view) => view.classList.toggle("is-active", view.id === `${state.activeView}View`));
  $$(".tool[data-view]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === state.activeView);
  });
}

function renderCalendar() {
  const year = state.activeDate.getFullYear();
  const month = state.activeDate.getMonth();
  $("#monthTitle").textContent = displayMonthYear(state.activeDate);
  $("#monthPhoto").style.backgroundImage = `url("${monthImage(month)}")`;
  $("#monthPhoto").setAttribute("aria-label", `${displayMonthYear(state.activeDate)} seasonal image`);
  const grid = $("#calendarGrid");
  grid.innerHTML = "";

  const firstDay = new Date(year, month, 1);
  firstDay.setFullYear(year, month, 1);
  const start = new Date(firstDay);
  start.setDate(1 - firstDay.getDay());
  const today = new Date();

  for (let i = 0; i < 42; i += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    const holidays = holidaysForDate(date);
    const button = document.createElement("button");
    button.className = "day-cell";
    button.type = "button";
    button.dataset.date = isoDate(date);
    button.classList.toggle("is-muted", date.getMonth() !== month);
    button.classList.toggle("is-today", isoDate(date) === isoDate(today));
    button.innerHTML = `<span class="date-number">${date.getDate()}</span>`;

    if (holidays[0]) {
      const photo = document.createElement("span");
      photo.className = "day-photo";
      photo.style.backgroundImage = `url("${pickRandomHolidayImage(`${isoDate(date)}-${holidays[0].id}`, 320)}")`;
      button.appendChild(photo);
    }

    holidays.slice(0, 2).forEach((holiday) => {
      const chip = document.createElement("span");
      chip.className = "holiday-chip";
      chip.style.setProperty("--chip", colorFor(holiday.category, holiday.color));
      chip.textContent = holiday.name;
      button.appendChild(chip);
    });

    if (holidays.length > 2) {
      const more = document.createElement("span");
      more.className = "more-count";
      more.textContent = `+${holidays.length - 2} more`;
      button.appendChild(more);
    }

    button.addEventListener("click", () => openDay(date));
    grid.appendChild(button);
  }
}

function holidayMatches(holiday) {
  const query = state.search.trim().toLowerCase();
  if (!query) return true;
  return [holiday.name, holiday.category, holiday.region, holiday.type, holiday.description]
    .join(" ")
    .toLowerCase()
    .includes(query);
}

function renderList() {
  const rail = $("#azRail");
  if (!rail.children.length) {
    letters.forEach((letter) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = letter;
      button.addEventListener("click", () => {
        state.activeLetter = letter;
        renderList();
      });
      rail.appendChild(button);
    });
  }

  $$("#azRail button").forEach((button) => {
    button.classList.toggle("is-active", button.textContent === state.activeLetter);
  });

  const holidays = loadAllHolidays()
    .filter((holiday) => holiday.repeatsYearly !== false || holiday.year === state.activeDate.getFullYear())
    .filter(holidayMatches)
    .filter((holiday) => state.search || holiday.name.toUpperCase().startsWith(state.activeLetter))
    .sort((a, b) => a.name.localeCompare(b.name));

  $("#holidayList").innerHTML = holidays.length
    ? holidays.map(holidayCard).join("")
    : `<p class="quiet">Nothing under ${state.search ? "that search" : state.activeLetter} yet.</p>`;

  wireHolidayActions($("#holidayList"));
}

function holidayCard(holiday) {
  const date = parseHolidayDate(holiday);
  return `
    <article class="holiday-item" style="--holiday-color: ${colorFor(holiday.category, holiday.color)}">
      <img class="holiday-image" src="${escapeHtml(holidayDisplayImage(holiday, 640))}" alt="${escapeHtml(holiday.name)} image" loading="lazy">
      <h3>${escapeHtml(holiday.name)}</h3>
      <p>${escapeHtml(holiday.description || "")}</p>
      <div class="tag-row">
        <span class="tag">${monthNames[holiday.month - 1]} ${holiday.day}</span>
        <span class="tag">${escapeHtml(holiday.category)}</span>
        <span class="tag">${escapeHtml(holiday.region)}</span>
        <span class="tag">${escapeHtml(typeLabel(holiday.type))}</span>
      </div>
      ${holiday.notes ? `<p class="quiet">${escapeHtml(holiday.notes)}</p>` : ""}
      <div class="item-actions">
        <button type="button" data-jump-date="${isoDate(date)}">Open day</button>
        ${holiday.source === "custom" ? `<button class="ghost-button" type="button" data-edit-custom="${holiday.id}">Edit</button>` : ""}
      </div>
    </article>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function wireHolidayActions(root) {
  root.querySelectorAll("[data-jump-date]").forEach((button) => {
    button.addEventListener("click", () => {
      const date = new Date(`${button.dataset.jumpDate}T00:00:00`);
      state.activeDate = new Date(date);
      state.activeView = "calendar";
      openDay(date);
      render();
    });
  });
  root.querySelectorAll("[data-edit-custom]").forEach((button) => {
    button.addEventListener("click", () => openCustomForm(button.dataset.editCustom));
  });
}

function openDay(date) {
  state.selectedDate = new Date(date);
  $("#dayMeta").textContent = `${weekdayNames[date.getDay()]}, ${monthNames[date.getMonth()]} ${date.getDate()}`;
  $("#dayTitle").textContent = `${holidaysForDate(date).length} things today`;
  $("#dayHolidayList").innerHTML = holidaysForDate(date).map(holidayCard).join("");
  wireHolidayActions($("#dayHolidayList"));
  $("#dayDialog").showModal();
}

function formToHoliday(form, source) {
  const data = new FormData(form);
  const date = new Date(`${data.get("date")}T00:00:00`);
  const existingId = data.get("id");
  return {
    id: existingId || `${source}-${Date.now()}-${Math.round(Math.random() * 10000)}`,
    name: data.get("name").trim(),
    month: date.getMonth() + 1,
    day: date.getDate(),
    year: data.get("repeatsYearly") ? null : date.getFullYear(),
    category: data.get("category").trim(),
    region: data.get("region"),
    type: data.get("type"),
    description: data.get("description").trim(),
    emoji: "",
    color: data.get("color"),
    repeatsYearly: Boolean(data.get("repeatsYearly")),
    notes: data.get("notes").trim(),
    source
  };
}

function fillForm(form, holiday) {
  form.elements.id.value = holiday?.id || "";
  form.elements.name.value = holiday?.name || "";
  form.elements.date.value = holiday ? isoDate(parseHolidayDate(holiday)) : isoDate(state.selectedDate);
  form.elements.category.value = holiday?.category || (form.id === "customHolidayForm" ? "Custom" : "Invented");
  form.elements.region.value = holiday?.region || (form.id === "customHolidayForm" ? "Local/Custom" : "Global");
  form.elements.type.value = holiday?.type || "invented";
  form.elements.color.value = holiday?.color || (form.id === "customHolidayForm" ? "#f7c948" : "#ef8354");
  form.elements.repeatsYearly.checked = holiday ? holiday.repeatsYearly !== false : true;
  form.elements.description.value = holiday?.description || "";
  form.elements.notes.value = holiday?.notes || "";
}

function openCustomForm(id = null) {
  const custom = readJson(STORAGE.custom, []);
  const holiday = id ? custom.find((item) => item.id === id) : null;
  state.editCustomId = id;
  fillForm($("#customHolidayForm"), holiday);
  $("#deleteCustomHoliday").classList.toggle("is-hidden", !id);
  $("#holidayDialog").showModal();
}

function saveCustom(event) {
  event.preventDefault();
  const holiday = formToHoliday(event.currentTarget, "custom");
  const custom = readJson(STORAGE.custom, []);
  const next = custom.some((item) => item.id === holiday.id)
    ? custom.map((item) => item.id === holiday.id ? holiday : item)
    : [...custom, holiday];
  writeJson(STORAGE.custom, next);
  $("#holidayDialog").close();
  render();
}

function deleteCustom() {
  const id = $("#customHolidayForm").elements.id.value;
  if (!id) return;
  writeJson(STORAGE.custom, readJson(STORAGE.custom, []).filter((holiday) => holiday.id !== id));
  $("#holidayDialog").close();
  render();
}

function renderAdmin() {
  $("#adminLocked").classList.toggle("is-hidden", state.adminUnlocked);
  $("#adminUnlocked").classList.toggle("is-hidden", !state.adminUnlocked);
  if (!state.adminUnlocked) return;

  const adminHolidays = readJson(STORAGE.admin, []);
  const deleted = new Set(readJson(STORAGE.deleted, []));
  const editable = [...adminHolidays, ...seedHolidays().filter((holiday) => !deleted.has(holiday.id)).slice(0, 40)];
  $("#adminHolidayList").innerHTML = editable.length
    ? editable.map((holiday) => `
      <article class="holiday-item" style="--holiday-color: ${colorFor(holiday.category, holiday.color)}">
        <img class="holiday-image" src="${escapeHtml(holidayDisplayImage(holiday, 640))}" alt="${escapeHtml(holiday.name)} image" loading="lazy">
        <h3>${escapeHtml(holiday.name)}</h3>
        <div class="tag-row">
          <span class="tag">${monthNames[holiday.month - 1]} ${holiday.day}</span>
          <span class="tag">${escapeHtml(holiday.source === "seed" ? "Built-in" : "Admin")}</span>
          <span class="tag">${escapeHtml(typeLabel(holiday.type))}</span>
        </div>
        <div class="item-actions">
          <button type="button" data-admin-edit="${holiday.id}">Edit</button>
          <button class="danger-button" type="button" data-admin-delete="${holiday.id}">Delete</button>
        </div>
      </article>
    `).join("")
    : `<p class="quiet">No admin holidays yet.</p>`;

  $("#adminHolidayList").querySelectorAll("[data-admin-edit]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.adminEdit;
      const holiday = loadAllHolidays().find((item) => item.id === id);
      const copy = { ...holiday, source: "admin" };
      fillForm($("#adminHolidayForm"), copy);
    });
  });

  $("#adminHolidayList").querySelectorAll("[data-admin-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.adminDelete;
      const adminHolidays = readJson(STORAGE.admin, []);
      if (adminHolidays.some((holiday) => holiday.id === id)) {
        writeJson(STORAGE.admin, adminHolidays.filter((holiday) => holiday.id !== id));
      } else if (id.startsWith("seed-")) {
        writeJson(STORAGE.deleted, [...new Set([...readJson(STORAGE.deleted, []), id])]);
      }
      render();
    });
  });
}

function saveAdminHoliday(event) {
  event.preventDefault();
  const holiday = formToHoliday(event.currentTarget, "admin");
  const admin = readJson(STORAGE.admin, []);
  const next = admin.some((item) => item.id === holiday.id)
    ? admin.map((item) => item.id === holiday.id ? holiday : item)
    : [...admin, holiday];
  writeJson(STORAGE.admin, next);
  event.currentTarget.reset();
  fillForm(event.currentTarget, null);
  render();
}

function bindEvents() {
  $("#prevMonth").addEventListener("click", () => {
    state.activeDate.setMonth(state.activeDate.getMonth() - 1);
    render();
  });
  $("#nextMonth").addEventListener("click", () => {
    state.activeDate.setMonth(state.activeDate.getMonth() + 1);
    render();
  });
  $("#todayButton").addEventListener("click", () => {
    state.activeDate = new Date();
    render();
  });
  $$(".tool[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeView = button.dataset.view;
      render();
    });
  });
  $$("[data-open-create]").forEach((button) => {
    button.addEventListener("click", () => {
      if ($("#dayDialog").open) $("#dayDialog").close();
      openCustomForm();
    });
  });
  $("#searchInput").addEventListener("input", (event) => {
    state.search = event.target.value;
    if (state.search) state.activeView = "list";
    render();
  });
  $("#customHolidayForm").addEventListener("submit", saveCustom);
  $("#closeHolidayDialog").addEventListener("click", () => $("#holidayDialog").close());
  $("#deleteCustomHoliday").addEventListener("click", deleteCustom);
  $("#unlockAdmin").addEventListener("click", () => {
    const isValid = $("#adminPassword").value.trim().toLowerCase() === adminAnswer;
    state.adminUnlocked = isValid;
    $("#adminMessage").textContent = isValid ? "" : "Nope. Think music.";
    render();
  });
  $("#lockAdmin").addEventListener("click", () => {
    state.adminUnlocked = false;
    $("#adminPassword").value = "";
    render();
  });
  $("#adminHolidayForm").addEventListener("submit", saveAdminHoliday);
  $("#clearAdminForm").addEventListener("click", () => fillForm($("#adminHolidayForm"), null));
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }
}

bindEvents();
fillForm($("#customHolidayForm"), null);
fillForm($("#adminHolidayForm"), null);
render();
registerServiceWorker();
