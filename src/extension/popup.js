document.getElementById('open-studio').addEventListener('click', () => {
  chrome.tabs.create({ url: chrome.runtime.getURL('studio.html') });
  window.close();
});

document.getElementById('send-clip').addEventListener('click', async () => {
  const text = document.getElementById('clip-text').value.trim();
  if (text) {
    await chrome.storage.local.set({
      foliosheet_pending_clip: { text, title: 'Quick Paste', createdAt: Date.now() },
    });
  }
  chrome.tabs.create({ url: chrome.runtime.getURL('studio.html') });
  window.close();
});
