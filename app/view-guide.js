// Guide page: short, concrete help for the person keeping the books.

import { esc } from './store.js';

const steps = [
  ['01', 'Record on the day', 'Add the entry when the money moves. A receipt remembered a week later is usually the wrong number.'],
  ['02', 'Keep categories boring', 'Five envelopes are enough. If a purchase does not fit, use the closest one instead of inventing a new label.'],
  ['03', 'Read the left column', 'The amount left to spend is the only number that decides today\'s purchase. The balance in the bank is not.'],
  ['04', 'Move savings first', 'Transfer the savings amount on payday. What waits until the end of the month rarely moves at all.'],
  ['05', 'Review on the 28th', 'Compare the bars with the limits, then set next month\'s envelopes from what actually happened.'],
];

const glossary = [
  ['Envelope', 'A amount set aside for one kind of spending. When it is empty, that kind of spending pauses.'],
  ['Income', 'Money that comes in: salary, side work, gifts or refunds.'],
  ['Closing balance', 'The account balance after every entry in this month has been counted.'],
  ['Goal', 'A savings target with a named purpose and a date.'],
];

export function guide() {
  const stepList = steps.map(([n, title, body]) => `
    <li><span class="step-no">${n}</span><div><h3>${esc(title)}</h3><p>${esc(body)}</p></div></li>`).join('');
  const terms = glossary.map(([term, body]) => `<li><b>${esc(term)}</b><span>${esc(body)}</span></li>`).join('');

  return `
  <section class="page-head">
    <p class="eyebrow">Guide · five minutes a week</p>
    <h1>A ledger the whole household can follow.</h1>
    <p class="lede">No accounts, no sync, no cloud. The figures live in this browser only, and everything here works offline.</p>
  </section>

  <section class="two-col">
    <article class="panel wide">
      <div class="panel-head"><div><h2>The weekly rhythm</h2><p>Five habits that keep the numbers honest.</p></div></div>
      <ol class="steps">${stepList}</ol>
    </article>
    <article class="panel">
      <div class="panel-head"><div><h2>Words we use</h2><p>Short definitions, no finance jargon.</p></div></div>
      <ul class="terms">${terms}</ul>
    </article>
  </section>

  <section class="panel callout">
    <h2>Privacy, plainly</h2>
    <p>This site loads nothing from another server. Your entries stay in this browser's local storage; press "Restore sample figures" on the Goals page to throw them away and start again. Nothing is uploaded, and there is no sign-in.</p>
  </section>`;
}
