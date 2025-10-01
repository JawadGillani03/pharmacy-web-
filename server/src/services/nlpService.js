const COMMON_SEPARATORS = /[\n,;]+/;
const DOSAGE_REGEX = /\b(\d+\s*(mg|ml|mcg|g|tabs?|tablets?|caps?|capsules?|pills?|drops?|sachets?)\b(?:\s*x\s*\d+)?)/i;

function normalizeToken(token) {
  return token.trim().replace(/\s+/g, ' ').toLowerCase();
}

function extractItemsFromText(text) {
  const lines = text.split(COMMON_SEPARATORS).map(l => l.trim()).filter(Boolean);
  const items = [];
  for (const line of lines) {
    const dosageMatch = line.match(DOSAGE_REGEX);
    let dosage = dosageMatch ? dosageMatch[1] : '';

    // Heuristic: medicine name is part before dosage, else first 1-3 words
    let nameCandidate = line;
    if (dosage) {
      nameCandidate = line.slice(0, dosageMatch.index).trim();
    }
    const words = nameCandidate.split(/\s+/).filter(Boolean);
    let name = words.slice(0, Math.min(words.length, 4)).join(' ');

    name = normalizeToken(name).replace(/[^a-z0-9\s\-\+]/g, '').trim();
    dosage = dosage ? dosage.trim() : '';

    if (name.length > 1) {
      items.push({ name, dosage });
    }
  }

  // Merge duplicates by name + dosage
  const dedupMap = new Map();
  for (const it of items) {
    const key = `${it.name}__${it.dosage}`;
    if (!dedupMap.has(key)) dedupMap.set(key, it);
  }

  return Array.from(dedupMap.values());
}

module.exports = { extractItemsFromText }; 