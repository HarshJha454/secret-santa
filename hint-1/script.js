"use strict";

// Edit only this hint's content. An empty quote keeps the preview placeholder visible.
const HINT = {
  executable: "happiness.exe",
  clue: "First clue: a feeling, not a face.\nUnwrap the gift below. There's a little happiness inside.",
  quote: "Guess what santa brings you.....\n\nHappiness!"
};

const form = document.querySelector("#command-form");
const input = document.querySelector("#command");
const output = document.querySelector("#output");
const giftButton = document.querySelector("#gift-button");
const giftLabel = document.querySelector("#gift-button-label");
const reveal = document.querySelector("#gift-reveal");
const revealTitle = document.querySelector("#reveal-title");
const quote = document.querySelector("#hint-quote");
const placeholderNote = document.querySelector(".placeholder-note");

document.querySelector("#reveal-status").textContent = `${HINT.executable.toUpperCase()} / SUCCESSFULLY OPENED`;

if (HINT.quote.trim()) {
  quote.textContent = HINT.quote.trim();
  placeholderNote.hidden = true;
}

function openGift() {
  reveal.hidden = false;
  giftButton.setAttribute("aria-expanded", "true");
  giftLabel.textContent = "Unwrapped. Keep smiling :)";
  revealTitle.focus({ preventScroll: true });
  reveal.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    block: "nearest"
  });
}

function writeResponse(command, message, isError = false) {
  const entry = document.createElement("div");
  entry.className = "output-entry";
  const commandLine = document.createElement("p");
  commandLine.className = "output-command";
  commandLine.textContent = `guest@santa:~$ ${command}`;
  const response = document.createElement("p");
  response.className = isError ? "output-error" : "output-response";
  response.textContent = message;
  entry.append(commandLine, response);
  output.append(entry);
  // Keep the terminal usable even after a long conversation.
  if (output.children.length > 30) output.firstElementChild.remove();
  output.scrollTop = output.scrollHeight;
}

function runCommand(rawCommand) {
  const command = rawCommand.trim();
  if (!command) return;
  const normalized = command.toLowerCase().replace(/\s+/g, " ");
  input.value = "";

  switch (normalized) {
    case "who am i":
    case "whoami":
      writeResponse(command, `[ OK ] Running ${HINT.executable}...\nIdentity: still a secret.\n${HINT.clue}`);
      break;
    case "help":
      writeResponse(command, "who am I       Get this hint's clue\nopen gift      Unwrap your surprise\nls             Peek inside the directory\nclear          Clear terminal output\nreplay         Start the mystery again\n\nYou can also click the gift. No command required.");
      break;
    case "ls":
      writeResponse(command, `${HINT.executable}    gift.box    identity.locked\n\nTry: who am I`);
      break;
    case "open gift":
    case HINT.executable:
    case `./${HINT.executable}`:
      writeResponse(command, `[ OK ] ${HINT.executable} completed.\nOne little gift. One little clue. All yours.`);
      openGift();
      return;
    case "clear":
      output.replaceChildren();
      break;
    case "replay":
      output.replaceChildren();
      reveal.hidden = true;
      giftButton.setAttribute("aria-expanded", "false");
      giftLabel.textContent = "Click to unwrap ↗";
      break;
    default:
      writeResponse(command, "Command not found in Santa's little shell.\nTry \"who am I\", or type \"help\" for a nudge.", true);
  }
  input.focus({ preventScroll: true });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  runCommand(input.value);
});

document.querySelectorAll("[data-command]").forEach((button) => {
  button.addEventListener("click", () => runCommand(button.dataset.command));
});

giftButton.addEventListener("click", openGift);
