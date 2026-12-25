const PASSWORD = "passworD";

const video = document.getElementById("video");
const meetBtn = document.getElementById("meetBtn");
const gate = document.getElementById("gate");
const gateForm = document.getElementById("gateForm");
const passwordInput = document.getElementById("password");
const gateError = document.getElementById("gateError");

function openGate() {
  gate.hidden = false;
  gateError.hidden = true;
  passwordInput.value = "";
  passwordInput.focus();
}

function closeGate() {
  gate.hidden = true;
  gateError.hidden = true;
  passwordInput.value = "";
}

function playVideo() {
  meetBtn.hidden = true;
  video.controls = true;
  const playAttempt = video.play();
  if (playAttempt && typeof playAttempt.catch === "function") {
    playAttempt.catch(() => {
      meetBtn.hidden = false;
      video.controls = false;
    });
  }
}

meetBtn.addEventListener("click", openGate);

gate.addEventListener("click", (event) => {
  if (event.target.dataset.close === "true") {
    closeGate();
  }
});

gateForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (passwordInput.value === PASSWORD) {
    closeGate();
    playVideo();
    return;
  }

  gateError.hidden = false;
  video.pause();
  passwordInput.select();
});

video.addEventListener("ended", () => {
  video.controls = false;
  meetBtn.hidden = false;
});
