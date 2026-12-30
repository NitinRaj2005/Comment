
const micButton = document.getElementById("micButton");
const micLabel = document.getElementById("micLabel");
const statusText = document.getElementById("status");
const transcriptBox = document.getElementById("transcript");
const commentBox = document.getElementById("comment");
const generateButton = document.getElementById("generateButton");
const clearButton = document.getElementById("clearButton");
const copyButton = document.getElementById("copyButton");

// Local development backend URL
const API_BASE_URL = "http://localhost:3000";

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;
let isRecording = false;
let finalTranscript = "";

function setStatus(message, recording = false) {
  statusText.textContent = message;
  statusText.classList.toggle("recording", recording);
  micButton.classList.toggle("recording", recording);
  micLabel.textContent = recording ? "Stop speaking" : "Start speaking";
}

// Start speech recognition
function startRecording() {
  if (!SpeechRecognition) {
    setStatus("Speech recognition unavailable");
    alert(
      "Speech recognition is not supported. Please update Chrome or type the call details."
    );
    return;
  }

  recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onstart = () => {
    isRecording = true;
    finalTranscript = transcriptBox.value.trim();
    setStatus("Listening...", true);
    console.log("Speech recognition started");
  };

  recognition.onresult = (event) => {
    let interim = "";

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const spokenText = event.results[i][0].transcript;

      if (event.results[i].isFinal) {
        finalTranscript +=
          (finalTranscript ? " " : "") + spokenText;
      } else {
        interim += spokenText;
      }
    }

    transcriptBox.value = [
      finalTranscript,
      interim
    ].filter(Boolean).join(" ").trim();
  };

  recognition.onerror = (event) => {
    console.error("Speech Recognition Error:", event.error);

    isRecording = false;
    setStatus("Mic: " + event.error);

    alert("Speech Recognition Error: " + event.error);
  };

  recognition.onend = () => {
    isRecording = false;
    setStatus("Ready");
  };

  try {
    recognition.start();
  } catch (error) {
    console.error("Could not start speech recognition:", error);
    setStatus("Could not start mic");
    alert("Could not start microphone: " + error.message);
  }
}

// Stop speech recognition
function stopRecording() {
  if (recognition && isRecording) {
    recognition.stop();
  }
}

// Microphone button
micButton.addEventListener("click", () => {
  if (isRecording) {
    stopRecording();
  } else {
    startRecording();
  }
});

// Clear button
clearButton.addEventListener("click", () => {
  transcriptBox.value = "";
  commentBox.value = "";
  finalTranscript = "";

  copyButton.disabled = true;
  setStatus("Ready");
});

// Generate comment using backend + Gemini
generateButton.addEventListener("click", async () => {
  const transcript = transcriptBox.value.trim();

  if (!transcript) {
    alert("Please speak or type the call details first.");
    return;
  }

  generateButton.disabled = true;
  generateButton.textContent = "Generating...";
  setStatus("Generating comment...");

  commentBox.value = "";
  copyButton.disabled = true;

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/generate-comment`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ transcript })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.error || "Could not generate comment."
      );
    }

    commentBox.value = data.comment;
    copyButton.disabled = !data.comment;

    setStatus("Comment ready");

  } catch (error) {
    console.error("Generation Error:", error);

    setStatus("Generation failed");

    alert(
      error.message.includes("Failed to fetch")
        ? "Could not reach backend. Make sure the backend is running on localhost:3000."
        : error.message
    );

  } finally {
    generateButton.disabled = false;
    generateButton.textContent = "Generate comment";
  }
});

// Copy generated comment
copyButton.addEventListener("click", async () => {
  if (!commentBox.value.trim()) return;

  try {
    await navigator.clipboard.writeText(commentBox.value);

    copyButton.textContent = "Copied!";

    setTimeout(() => {
      copyButton.textContent = "Copy comment";
    }, 1400);

  } catch (error) {
    console.error("Clipboard Error:", error);

    commentBox.select();
    document.execCommand("copy");

    copyButton.textContent = "Copied!";

    setTimeout(() => {
      copyButton.textContent = "Copy comment";
    }, 1400);
  }
});
