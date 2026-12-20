import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir).find((n) => n.endsWith('.in'));
const id = name.slice(0, -3);

// Work on the latin1 decoding: it maps bytes 1:1 to code points, every
// character the three patterns name is ASCII, and \b without the u flag is
// ASCII-only, so this is byte-identical to decoding as UTF-8 while keeping
// the string one-byte (faster regex passes, exact bytes back out).
// Character-class lookup tables, built once: table[c] is 1 exactly when
// the byte c is in the class. Indexing beats re-testing ranges per byte.
const LETTER = new Uint8Array(256);
const LOCAL = new Uint8Array(256);
const DOMAIN = new Uint8Array(256);
for (let c = 0; c < 256; c++) {
  LETTER[c] = isLetter(c) ? 1 : 0;
  LOCAL[c] = isLocal(c) ? 1 : 0;
  DOMAIN[c] = isDomain(c) ? 1 : 0;
}

let text = readFileSync(inDir + '/' + name, 'latin1');
text = text.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
text = redactEmails(text);
text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
writeFileSync(outDir + '/' + id + '.out', text, 'latin1');

// Exactly /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g replaced by
// '[EMAIL]', but driven by indexOf('@') instead of a regex search that
// backtracks over every word. Equivalence: a match holds exactly one '@';
// its local part is the whole [A-Za-z0-9._%+-] run before that '@' (greedy,
// and backtracking it can never put '@' inside the run), so the leftmost
// match belongs to the first '@' whose local run is non-empty and whose
// domain matches; the greedy domain part backtracks to the rightmost '.'
// that has at least one domain character before it and at least two letters
// after it, and the match ends after the full letter run following that '.'.
// After a match the search resumes at its end (the local run of a later
// match may not extend back past it); after a failed '@' no match can use
// that '@', so the search moves to the next one.
function redactEmails(s) {
  let at = s.indexOf('@');
  if (at < 0) return s;
  const parts = [];
  let pos = 0;
  while (at >= 0) {
    let start = at;
    while (start > pos && LOCAL[s.charCodeAt(start - 1)]) start--;
    let i = at + 1;
    let dot = -1;
    while (i < s.length && DOMAIN[s.charCodeAt(i)]) {
      if (
        s.charCodeAt(i) === 46 && // '.'
        i > at + 1 &&
        LETTER[s.charCodeAt(i + 1)] &&
        LETTER[s.charCodeAt(i + 2)]
      ) {
        dot = i;
      }
      i++;
    }
    if (start < at && dot >= 0) {
      let end = dot + 1;
      while (end < s.length && LETTER[s.charCodeAt(end)]) end++;
      parts.push(s.slice(pos, start), '[EMAIL]');
      pos = end;
      at = s.indexOf('@', pos);
    } else {
      at = s.indexOf('@', at + 1);
    }
  }
  if (parts.length === 0) return s;
  parts.push(s.slice(pos));
  return parts.join('');
}

function isLetter(c) {
  return (c >= 65 && c <= 90) || (c >= 97 && c <= 122);
}

function isLocal(c) {
  // [A-Za-z0-9._%+-]
  return (
    isLetter(c) ||
    (c >= 48 && c <= 57) ||
    c === 46 || // .
    c === 95 || // _
    c === 37 || // %
    c === 43 || // +
    c === 45 // -
  );
}

function isDomain(c) {
  // [A-Za-z0-9.-]
  return isLetter(c) || (c >= 48 && c <= 57) || c === 46 || c === 45;
}
