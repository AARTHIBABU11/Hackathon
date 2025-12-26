function analyzeContent() {
  const text = document.getElementById("inputText").value.trim();
  const file = document.getElementById("fileInput").files[0];
  const resultBox = document.getElementById("resultBox");

  if (text === "" && !file) {
    alert("Please enter text or upload a file.");
    return;
  }

  resultBox.style.display = "block";

  // Fake probability simulation
  const probability = Math.floor(Math.random() * 100);

  if (probability > 65) {
    resultBox.style.background = "#7f1d1d";
    resultBox.innerHTML = `
      ⚠️ <strong>Potential Fake Content Detected</strong><br>
      Risk Score: ${probability}%<br>
      This content may contain misinformation or deep fake elements.
    `;
  } else {
    resultBox.style.background = "#14532d";
    resultBox.innerHTML = `
      ✅ <strong>Content Looks Authentic</strong><br>
      Risk Score: ${probability}%<br>
      No major indicators of misinformation detected.
    `;
  }
}
