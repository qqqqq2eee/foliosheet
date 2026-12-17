// Clean edition & optional Pro license activation (Lemon Squeezy CORS-native or custom endpoint).
// Offline Gumroad ZIP builds with EDITION = 'pro' unlock every feature out of the box.

const LICENSE_STORAGE_KEY = 'foliosheet_license_v1';

export function getRuntimeConfig() {
  const winCfg = (typeof window !== 'undefined' && window.FOLIOSHEET_CONFIG) || {};
  const buildEdition = (typeof window !== 'undefined' && window.__FOLIOSHEET_EDITION__) || 'open';
  return {
    edition: winCfg.edition || buildEdition, // 'open' (MIT, all features unlocked) | 'pro' | 'freemium'
    repoUrl: (winCfg.repoUrl || '').trim(),
    checkoutUrl: (winCfg.checkoutUrl || '').trim(),
    priceLabel: winCfg.priceLabel || 'Free (MIT)',
    priceLabelZh: winCfg.priceLabelZh || '免费开源 (MIT)',
    lemonStoreId: String(winCfg.lemonStoreId || '').trim(),
    customVerifyUrl: (winCfg.customVerifyUrl || '').trim(),
    supportEmail: (winCfg.supportEmail || '').trim(),
  };
}

export function getStoredLicense() {
  try {
    const raw = localStorage.getItem(LICENSE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.active && parsed.key) return parsed;
  } catch {
    // ignore storage errors
  }
  return null;
}

export function clearStoredLicense() {
  try {
    localStorage.removeItem(LICENSE_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function isProUnlocked() {
  const cfg = getRuntimeConfig();
  if (cfg.edition === 'open' || cfg.edition === 'pro') return true;
  return !!getStoredLicense();
}

export async function activateLicenseKey(rawKey) {
  const key = String(rawKey || '').trim();
  if (key.length < 8) {
    return { ok: false, error: 'Please enter a valid license key.' };
  }
  const cfg = getRuntimeConfig();
  if (cfg.edition === 'pro') {
    return { ok: true, message: 'This offline edition is already Pro.' };
  }

  // Option A: Custom verification endpoint (e.g. bundled Cloudflare Worker for Gumroad)
  if (cfg.customVerifyUrl) {
    try {
      const res = await fetch(cfg.customVerifyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ license_key: key, instance_name: 'FolioSheet Web' }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.valid || data.activated || data.success)) {
        const record = { active: true, key: maskKey(key), provider: 'custom', activatedAt: Date.now() };
        localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(record));
        return { ok: true, record };
      }
      return { ok: false, error: data.error || data.message || 'License key could not be verified.' };
    } catch {
      return { ok: false, error: 'Network error contacting license server. Please try again.' };
    }
  }

  // Option B: Lemon Squeezy direct browser License API (supports CORS)
  if (cfg.lemonStoreId) {
    try {
      const res = await fetch('https://api.lemonsqueezy.com/v1/licenses/activate', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          license_key: key,
          instance_name: `FolioSheet-${navigator.platform || 'browser'}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      const storeMatch = !data?.meta?.store_id || String(data.meta.store_id) === cfg.lemonStoreId;
      if (res.ok && data.activated && storeMatch) {
        const record = {
          active: true,
          key: maskKey(key),
          provider: 'lemonsqueezy',
          instanceId: data?.instance?.id || '',
          activatedAt: Date.now(),
        };
        localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(record));
        return { ok: true, record };
      }
      return { ok: false, error: data.error || 'Invalid or already maxed-out license key.' };
    } catch {
      return { ok: false, error: 'Network error contacting Lemon Squeezy.' };
    }
  }

  return {
    ok: false,
    error: 'Online license verification is not configured on this host yet. Buyers of the Gumroad offline ZIP get FolioSheet Pro pre-unlocked.',
  };
}

function maskKey(key) {
  if (key.length <= 8) return '****';
  return `${key.slice(0, 4)}…${key.slice(-4)}`;
}

export function isCheckoutConfigured(cfg = getRuntimeConfig()) {
  return Boolean(cfg.checkoutUrl && /^https?:\/\//i.test(cfg.checkoutUrl) && !cfg.checkoutUrl.includes('YOUR-'));
}
