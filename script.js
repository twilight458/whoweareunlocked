const correctCode = "goose"; // Change to your code
const youtubeURL = "https://youtu.be/8x4CZISvurU"; // Replace VIDEO_ID with your YouTube video

const input = document.getElementById("codeInput");
const button = document.getElementById("submitBtn");
const feedback = document.getElementById("feedback");

button.addEventListener("click", () => {
  const userCode = input.value.trim();

  if (userCode === correctCode) {
    feedback.textContent = "Code correct! Opening video...";
    feedback.style.color = "green";

    // Open YouTube video in fullscreen-like mode
    window.location.href = `${youtubeURL}?autoplay=1&fs=1`;
  } else {
    feedback.textContent = "Wrong code, try again!";
    feedback.style.color = "red";
  }
});
c