const micButton = document.getElementById("micButton");
const micLabel = document.getElementById("micLabel");
const statusText = document.getElementById("status");
const transcriptBox = document.getElementById("transcript");
const commentBox = document.getElementById("comment");
const generateButton = document.getElementById("generateButton");
const clearButton = document.getElementById("clearButton");
const copyButton = document.getElementById("copyButton");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isRecording = false;
let finalTranscript = "";

function setStatus(message, recording = false) {
  statusText.textContent = message;
  statusText.classList.toggle("recording", recording);
  micButton.classList.toggle("recording", recording);
  micLabel.textContent = recording ? "Stop speaking" : "Start speaking";
}

function startRecording() {
  if (!SpeechRecognition) {
    setStatus("Speech recognition unavailable");
    alert("Speech recognition is not supported in this Chrome version. Please update Chrome or type the call details.");
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onstart = () => {
    isRecording = true;
    finalTranscript = transcriptBox.value.trim();
    setStatus("Listening…", true);
  };

  recognition.onresult = (event) => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const text = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalTranscript += (finalTranscript ? " " : "") + text;
      else interim += text;
    }
    transcriptBox.value = [finalTranscript, interim].filter(Boolean).join(" ").trim();
  };

  recognition.onerror = (event) => {
    setStatus("Mic: " + event.error);
    isRecording = false;
  };

  recognition.onend = () => {
    isRecording = false;
    setStatus("Ready");
  };

  try {
    recognition.start();
  } catch (error) {
    setStatus("Could not start mic");
    console.error(error);
  }
}

function stopRecording() {
  if (recognition && isRecording) recognition.stop();
}

micButton.addEventListener("click", () => {
  if (isRecording) stopRecording();
  else startRecording();
});

clearButton.addEventListener("click", () => {
  transcriptBox.value = "";
  commentBox.value = "";
  finalTranscript = "";
  copyButton.disabled = true;
  setStatus("Ready");
});

generateButton.addEventListener("click", () => {
  const notes = transcriptBox.value.trim();
  if (!notes) {
    alert("Please speak or type the call details first.");
    return;
  }
  // Temporary preview only. AI-based structuring will be connected through a secure backend.
  commentBox.value = notes;
  copyButton.disabled = false;
});

copyButton.addEventListener("click", async () => {
  if (!commentBox.value.trim()) return;
  try {
    await navigator.clipboard.writeText(commentBox.value);
    copyButton.textContent = "Copied!";
    setTimeout(() => { copyButton.textContent = "Copy comment"; }, 1400);
  } catch (error) {
    commentBox.select();
    document.execCommand("copy");
    copyButton.textContent = "Copied!";
  }
});