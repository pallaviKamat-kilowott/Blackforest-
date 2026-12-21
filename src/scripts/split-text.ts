/** Wrap each word of a headline in the mask/translate spans used by the reveal CSS (.split-w). */
export function splitLines(lines: string[], start = 0): string {
  let n = start;
  return lines
    .map((line) =>
      line.trim().split(/\s+/).map((w) => `<span class="split-w" aria-hidden="true"><span style="--i:${n++}">${w}</span></span>`).join(' '),
    )
    .join('<br>');
}

export function playSplit(el: HTMLElement) {
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-split')));
}
