/**
 * Build a shareable deep link for a kato on the public map.
 */
export function getKatoShareUrl(katoId) {
  if (typeof window !== "undefined") {
    return `${window.location.origin}/?kato=${katoId}`;
  }
  return `/?kato=${katoId}`;
}

/**
 * Copy text to clipboard with fallback for older browsers.
 */
export async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);
  return copied;
}
