export function isKatoOpen(kato) {
  if (!kato) return false;
  return kato.isOpen !== false;
}

export function getKatoOpenLabel(kato) {
  return isKatoOpen(kato) ? "Open today" : "Closed today";
}
