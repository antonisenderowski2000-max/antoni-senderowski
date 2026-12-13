"use strict";

// ===== Dane portalu =====

// Każda gra: [tytuł, opis, gatunek, ikona]
const games = [
  ["Minecraft", "Budowanie, kopanie i przetrwanie w otwartym świecie z bloków.", "Survival", "⛏️"],
  ["Cyberpunk 2077", "Historia najemnika V w futurystycznym mieście Night City.", "RPG", "🌃"],
  ["Wiedźmin 3: Dziki Gon", "Geralt z Rivii szuka Ciri i po drodze poluje na potwory.", "RPG", "🐺"],
  ["Roblox", "Platforma, na której gracze tworzą własne gry i grają w gry innych.", "Platforma z grami", "🧱"],
  ["Terraria", "Dwuwymiarowa przygoda pełna jaskiń, bossów i rzemiosła.", "Przygodowa", "🌳"],
  ["Portal 2", "Zagadki logiczne rozwiązywane działem tworzącym portale.", "Logiczna", "🌀"],
  ["Hollow Knight", "Mały rycerz zwiedza podziemne królestwo owadów.", "Metroidvania", "🪲"],
  ["Rocket League", "Piłka nożna, w której zamiast piłkarzy grają samochody.", "Sportowa", "🚗"],
  ["Stardew Valley", "Spokojne życie na farmie: uprawy, zwierzęta i sąsiedzi.", "Symulator", "🌾"]
];

const funFacts = [
  "Creeper z Minecrafta powstał przez przypadek, z nieudanego modelu świni.",
  "Mario w swojej pierwszej grze, Donkey Kong, był nazywany Jumpman.",
  "Stardew Valley stworzyła jedna osoba: Eric Barone.",
  "Tetris powstał w 1984 roku w Moskwie, a jego autorem jest Aleksiej Pażytnow.",
  "Przeciwnicy w Space Invaders przyspieszali, bo im mniej ich było, tym szybciej komputer ich rysował.",
  "Pierwsza część Portalu wyrosła ze studenckiego projektu Narbacular Drop."
];

// ===== A. Losowy kolor tła i przełącznik motywu =====

function setRandomBackground() {
  const randomHue = Math.floor(Math.random() * 360);
  document.documentElement.style.setProperty("--hue", randomHue);
}

function toggleTheme() {
  const page = document.documentElement;
  const themeButton = document.getElementById("themeButton");
  const isDark = page.dataset.bsTheme === "dark";

  page.dataset.bsTheme = isDark ? "light" : "dark";
  themeButton.textContent = isDark ? "Ciemne tło" : "Jasne tło";
}

// ===== B. Lista gier w formie kart =====

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function createGameCard([title, description, genre, icon]) {
  const column = document.createElement("div");
  column.className = "col";

  const card = document.createElement("article");
  card.className = "card game-card h-100 p-4";

  const iconElement = createTextElement("div", "game-icon mb-3", icon);
  iconElement.setAttribute("aria-hidden", "true");

  card.append(
    iconElement,
    createTextElement("h3", "h5 mb-1", title),
    createTextElement("p", "game-genre small mb-2", genre),
    createTextElement("p", "mb-0", description)
  );
  column.append(card);
  return column;
}

function showGames() {
  const gameList = document.getElementById("gameList");
  games.forEach((game) => gameList.append(createGameCard(game)));
}

// ===== D. Logowanie =====

function handleLogin(event) {
  event.preventDefault(); // bez przeładowania strony

  const loginInput = document.getElementById("loginInput");
  const loginMessage = document.getElementById("loginMessage");
  const login = loginInput.value.trim();
  const isEmpty = login === "";

  loginMessage.textContent = isEmpty
    ? "Uzupełnij formularz: wpisz swój login."
    : `Witaj ${login}!`;
  loginMessage.classList.toggle("is-error", isEmpty);
  loginInput.classList.toggle("is-invalid", isEmpty);

  if (isEmpty) {
    loginInput.focus();
  }
}

// ===== E. Losowa ciekawostka =====

// Pamięta poprzednią ciekawostkę, żeby po odświeżeniu zawsze była inna.
function showRandomFact() {
  const previousFact = sessionStorage.getItem("previousFact");
  const availableFacts = funFacts.filter((fact) => fact !== previousFact);
  const randomIndex = Math.floor(Math.random() * availableFacts.length);
  const selectedFact = availableFacts[randomIndex];

  document.getElementById("funFact").textContent = selectedFact;
  sessionStorage.setItem("previousFact", selectedFact);
}

// ===== Uruchomienie strony =====

setRandomBackground();
showGames();
showRandomFact();
document.getElementById("themeButton").addEventListener("click", toggleTheme);
document.getElementById("loginForm").addEventListener("submit", handleLogin);
