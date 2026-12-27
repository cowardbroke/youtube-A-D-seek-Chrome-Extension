const radios = document.querySelectorAll('input[name="seek"]');
const statusText = document.getElementById("status");

// Load existing setting
chrome.storage.sync.get(["seekTime"], (result) => {
  const current = result.seekTime || 5;
  radios.forEach((radio) => {
    if (Number(radio.value) === Number(current)) {
      radio.checked = true;
    }
  });
});

// Save new setting on click
radios.forEach((radio) => {
  radio.addEventListener("change", (e) => {
    const val = Number(e.target.value);
    chrome.storage.sync.set({ seekTime: val }, () => {
      statusText.textContent = `Saved (${val}s)`;
      setTimeout(() => (statusText.textContent = ""), 1500);
    });
  });
});