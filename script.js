const PASSWORD = "12/10/2020";
const TEXT_STORAGE_KEY = "birthdayGiftTextsV2";
const SONG_STORAGE_KEY = "birthdayGiftSongLinksV2";

const lockForm = document.querySelector("#lockForm");
const passwordInput = document.querySelector("#passwordInput");
const lockError = document.querySelector("#lockError");
const editToggle = document.querySelector("#editToggle");
const editorBox = document.querySelector("#editorBox");
const textFieldEditor = document.querySelector("#textFieldEditor");
const surpriseButton = document.querySelector("#surpriseButton");
const editableElements = document.querySelectorAll("[data-edit-id]");
const songCards = document.querySelectorAll("[data-song-card]");
const songLinkInputs = document.querySelectorAll("[data-song-link]");
const colors = ["#e86f62", "#d6a13f", "#8ecfc1", "#9cc9d8", "#b8a4d8", "#f2a0a1"];

let editMode = false;

const editLabels = {
  lockEyebrow: "Entrada: texto pequeño",
  lockTitle: "Entrada: título",
  lockCopy: "Entrada: explicación",
  lockLabel: "Entrada: etiqueta de contraseña",
  lockButton: "Entrada: botón",
  photoOne: "Foto 1",
  photoTwo: "Foto 2",
  photoThree: "Foto 3",
  heroEyebrow: "Inicio: texto pequeño",
  heroTitle: "Inicio: título principal",
  heroCopy: "Inicio: descripción",
  heroButton: "Inicio: botón",
  letterEyebrow: "Carta: texto pequeño",
  letterTitle: "Carta: título",
  letterP1: "Carta: saludo",
  letterP2: "Carta: párrafo 1",
  letterP3: "Carta: párrafo 2",
  letterP4: "Carta: párrafo 3",
  letterSignature: "Carta: firma",
  musicEyebrow: "Canciones: texto pequeño",
  musicTitle: "Canciones: título",
  songOneTitle: "Canción 1: título",
  songOneArtist: "Canción 1: artista",
  songOneButton: "Canción 1: botón",
  songTwoTitle: "Canción 2: título",
  songTwoArtist: "Canción 2: artista",
  songTwoButton: "Canción 2: botón",
  songThreeTitle: "Canción 3: título",
  songThreeArtist: "Canción 3: artista",
  songThreeButton: "Canción 3: botón",
  songFourTitle: "Canción 4: título",
  songFourArtist: "Canción 4: artista",
  songFourButton: "Canción 4: botón",
  songFiveTitle: "Canción 5: título",
  songFiveArtist: "Canción 5: artista",
  songFiveButton: "Canción 5: botón",
  reasonsEyebrow: "Razones: texto pequeño",
  reasonsTitle: "Razones: título",
  voucherEyebrow: "Ticket: texto pequeño",
  voucherTitle: "Ticket: título",
  voucherCopy: "Ticket: descripción",
  surpriseButtonText: "Ticket: botón sorpresa",
};

function getStoredJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveText(id, value) {
  const savedTexts = getStoredJson(TEXT_STORAGE_KEY, {});
  savedTexts[id] = value;
  localStorage.setItem(TEXT_STORAGE_KEY, JSON.stringify(savedTexts));
}

function syncTextField(id, value) {
  const field = textFieldEditor?.querySelector(`[data-text-field="${id}"]`);
  if (field && field.value !== value) {
    field.value = value;
  }
}

function loadSavedTexts() {
  const savedTexts = getStoredJson(TEXT_STORAGE_KEY, {});
  editableElements.forEach((element) => {
    const id = element.dataset.editId;
    if (savedTexts[id]) {
      element.innerText = savedTexts[id];
    }
  });
}

function buildTextEditor() {
  if (!textFieldEditor) {
    return;
  }

  editableElements.forEach((element) => {
    const id = element.dataset.editId;
    const label = document.createElement("label");
    const textarea = document.createElement("textarea");
    const reasonNumber = id.startsWith("reason") ? id.replace("reason", "") : "";
    textarea.dataset.textField = id;
    textarea.value = element.innerText.trim();
    label.textContent = editLabels[id] || (reasonNumber ? `Razón ${reasonNumber}` : id);
    label.appendChild(textarea);
    textFieldEditor.appendChild(label);

    textarea.addEventListener("input", () => {
      element.innerText = textarea.value;
      saveText(id, textarea.value);
    });
  });
}

function saveSongLink(index, value) {
  const savedLinks = getStoredJson(SONG_STORAGE_KEY, []);
  savedLinks[index] = value || songCards[index]?.href || "https://open.spotify.com/";
  localStorage.setItem(SONG_STORAGE_KEY, JSON.stringify(savedLinks));
}

function loadSongLinks() {
  const savedLinks = getStoredJson(SONG_STORAGE_KEY, []);
  songCards.forEach((card, index) => {
    const link = savedLinks[index] || card.href;
    card.href = link;
  });
  songLinkInputs.forEach((input) => {
    const index = Number(input.dataset.songLink);
    input.value = savedLinks[index] || songCards[index]?.href || "";
  });
}

function setEditMode(enabled) {
  editMode = enabled;
  document.body.classList.toggle("editing", enabled);
  editToggle.textContent = enabled ? "Cerrar" : "Editar";
  editorBox.hidden = !enabled;

  editableElements.forEach((element) => {
    element.contentEditable = enabled ? "true" : "false";
    element.spellcheck = true;
  });

  songCards.forEach((card) => {
    card.classList.toggle("is-editing", enabled);
  });
}

function unlockPage() {
  document.body.classList.add("unlocked");
  setTimeout(launchConfetti, 350);
}

function launchConfetti() {
  for (let index = 0; index < 90; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.setProperty("--piece", colors[index % colors.length]);
    piece.style.setProperty("--drift", `${Math.random() * 10 - 5}rem`);
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

lockForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const typedPassword = passwordInput.value.trim();

  if (typedPassword === PASSWORD) {
    lockError.textContent = "";
    unlockPage();
    return;
  }

  lockError.textContent = "Esa no es la fecha. Probá de nuevo.";
  passwordInput.select();
});

editToggle?.addEventListener("click", () => {
  setEditMode(!editMode);
});

editableElements.forEach((element) => {
  element.addEventListener("input", () => {
    const value = element.innerText.trim();
    saveText(element.dataset.editId, value);
    syncTextField(element.dataset.editId, value);
  });

  element.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && element.tagName !== "P") {
      event.preventDefault();
      element.blur();
    }
  });
});

songLinkInputs.forEach((input) => {
  input.addEventListener("input", () => {
    const index = Number(input.dataset.songLink);
    saveSongLink(index, input.value.trim());
    loadSongLinks();
  });
});

surpriseButton?.addEventListener("click", launchConfetti);

document.querySelectorAll(".reason").forEach((reason) => {
  reason.addEventListener("click", () => {
    if (editMode) {
      return;
    }

    reason.classList.toggle("is-open");
    if (reason.classList.contains("is-open")) {
      launchConfetti();
    }
  });
});

loadSavedTexts();
buildTextEditor();
loadSongLinks();
