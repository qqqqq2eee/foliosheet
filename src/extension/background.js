// MV3 background service worker — registers right-click "Send selection to FolioSheet".

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: 'foliosheet-send-selection',
      title: 'Send selection to FolioSheet',
      contexts: ['selection'],
    });
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== 'foliosheet-send-selection') return;
  const text = (info.selectionText || '').trim();
  if (!text) return;
  await chrome.storage.local.set({
    foliosheet_pending_clip: {
      text,
      title: (tab && tab.title) ? tab.title.replace(/\s*[-|–]\s*[^-|–]+$/, '').trim() : 'Clipped Notes',
      createdAt: Date.now(),
    },
  });
  chrome.tabs.create({ url: chrome.runtime.getURL('studio.html') });
});
