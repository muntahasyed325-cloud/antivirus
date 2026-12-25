const input = document.getElementById("file");
const result = document.getElementById("result");
const progress = document.getElementById("progress");
const risky = ["exe", "bat", "cmd", "vbs", "js", "scr", "msi", "jar", "ps1", "apk"];

input.addEventListener("change", async () => {
  const file = input.files[0];
  if (!file) return;

  result.className = "";
  result.textContent = "Checking " + file.name + "...";
  progress.style.width = "100%";

  const parts = file.name.toLowerCase().split(".");
  const ext = parts.length > 1 ? parts[parts.length - 1] : "";
  const isRisky = risky.includes(ext);
  const isDouble = isRisky && parts.length > 2;

  let code = "not available";
  if (file.size < 50 * 1024 * 1024 && window.crypto && crypto.subtle) {
    const hash = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
    code = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, "0")).join("");
  }

  let message = "No warning signs in the name. This does not prove the file is safe.";
  if (isRisky) message = "Caution: this file type can run programs.";
  if (isDouble) message = "Warning: possible disguised file (more than one extension).";

  result.className = isRisky ? "warn" : "";
  result.textContent = file.name + ": " + message + " SHA-256: " + code;
});
