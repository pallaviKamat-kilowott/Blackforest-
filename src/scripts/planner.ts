import { $, $$, reduce } from './motion';

interface Rule { name: string; kind: 'group' | 'service'; need: string[]; stage: string[]; type: string[]; image: string }
interface PlannerData { rules: Record<string, Rule>; stageLabels: Record<string, string>; typeLabels: Record<string, string> }

const root = $('[data-planner]');
const raw = $('#planner-data')?.textContent;
if (root && raw) {
  const { rules, stageLabels, typeLabels } = JSON.parse(raw) as PlannerData;
  const list = $('[data-plan-list]', root)!;
  const cta = $<HTMLAnchorElement>('[data-plan-cta]', root)!;
  const count = $('[data-fcount]', root)!;
  const steps = $$('.fx__s', root);
  const prog = $$<HTMLButtonElement>('[data-goto]', root);
  const out = $('.fx__out', root)!;
  const prev = $<HTMLButtonElement>('[data-fprev]', root)!;
  const next = $<HTMLButtonElement>('[data-fnext]', root)!;
  const nextLabel = $('[data-fnl]', root)!;
  const idle = list.innerHTML;
  const contact = cta.getAttribute('href') || '/contact/';
  let cur = 0;

  const answered = (i: number) => !!$('input:checked', steps[i]);
  const show = (i: number) => {
    cur = Math.max(0, Math.min(steps.length - 1, i));
    steps.forEach((s, k) => s.classList.toggle('is-on', k === cur));
    prog.forEach((b, k) => { b.classList.toggle('is-on', k === cur); b.classList.toggle('is-done', answered(k)); });
    prev.disabled = cur === 0;
    nextLabel.textContent = cur === steps.length - 1 ? 'See my matches' : 'Next';
  };

  const run = () => {
    const type = $<HTMLInputElement>('input[name="p_type"]:checked', root)?.value;
    const stage = $<HTMLInputElement>('input[name="p_stage"]:checked', root)?.value;
    const needs = $$<HTMLInputElement>('input[name="p_need"]:checked', root).map((i) => i.value);
    prog.forEach((b, k) => b.classList.toggle('is-done', answered(k)));
    if (!type && !stage && !needs.length) { list.innerHTML = idle; count.textContent = '0 matches'; cta.href = contact; return; }

    const res = Object.entries(rules).map(([slug, r]) => {
      let s = 0;
      needs.forEach((n) => { if (r.need.includes(n)) s += 3; });
      if (type && r.type.includes(type)) s += 1;
      if (stage && r.stage.includes(stage)) s += 1;
      if (type === 'datacenter' && stage === 'day2' && slug === 'data-center-evolution') s += 3;
      return { slug, r, s };
    }).filter((x) => (needs.length ? x.s >= 4 : x.s >= 2)).sort((a, b) => b.s - a.s).slice(0, 4);

    count.textContent = `${res.length} ${res.length === 1 ? 'match' : 'matches'}`;
    list.replaceChildren();
    if (!res.length) {
      const p = document.createElement('p');
      p.className = 'fx__none';
      p.textContent = 'No direct match yet. Talk to a specialist and we will point you to the right system.';
      list.appendChild(p);
    }
    res.forEach((x, i) => {
      const a = document.createElement('a');
      a.className = 'fx__tile';
      a.href = `/${x.slug}/`;
      a.style.animationDelay = `${i * 60}ms`;
      a.innerHTML = '<span class="fx__timg"><img alt="" loading="lazy" width="480" height="270"></span><span class="fx__tk"></span><span class="fx__tname"></span>';
      $<HTMLImageElement>('img', a)!.src = x.r.image;
      $('.fx__tk', a)!.textContent = x.r.kind === 'group' ? 'Building system' : 'Service';
      $('.fx__tname', a)!.textContent = x.r.name;
      list.appendChild(a);
    });

    // Hand-off to /contact/: repeated scope, plus project_type and stage matched against <option> text.
    const q = new URLSearchParams();
    res.forEach((x) => q.append('scope', x.r.name));
    if (type && typeLabels[type]) q.set('project_type', typeLabels[type]);
    if (stage && stageLabels[stage]) q.set('stage', stageLabels[stage]);
    cta.href = `/contact/?${q.toString()}`;
  };

  prog.forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.goto))));
  prev.addEventListener('click', () => show(cur - 1));
  next.addEventListener('click', () => {
    if (cur < steps.length - 1) { show(cur + 1); return; }
    out.classList.remove('is-ping'); void (out as HTMLElement).offsetWidth; out.classList.add('is-ping');
    if (innerWidth < 992) out.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
  root.addEventListener('change', (e) => {
    run();
    const t = e.target as HTMLInputElement;
    if (t.type === 'radio' && cur < steps.length - 1 && t.closest('.fx__s') === steps[cur]) setTimeout(() => show(cur + 1), 380);
  });
  show(0);
  run();
}
