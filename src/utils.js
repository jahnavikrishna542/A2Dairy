// Read saved data from the browser; return the fallback if missing or damaged
export function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

// Format a number as rupees
export const money = n => '₹' + n.toLocaleString('en-IN');

// Price of one unit; daily subscriptions get 8% off
export const unit = (p, isSub) => (isSub ? Math.round(p[3] * 0.92) : p[3]);
