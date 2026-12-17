// FolioSheet is free and open-source under the MIT License (all features unlocked, zero network calls).

export function getRuntimeConfig() {
  const winCfg = (typeof window !== 'undefined' && window.FOLIOSHEET_CONFIG) || {};
  return {
    edition: 'open',
    repoUrl: (winCfg.repoUrl || '').trim(),
    priceLabel: 'Free (MIT)',
    priceLabelZh: '免费开源 (MIT)',
  };
}

export function getStoredLicense() {
  return null;
}

export function clearStoredLicense() {}

export function isProUnlocked() {
  return true;
}

export async function activateLicenseKey() {
  return { ok: true, message: 'All features are already unlocked (MIT open-source edition).' };
}

export function isCheckoutConfigured() {
  return false;
}
