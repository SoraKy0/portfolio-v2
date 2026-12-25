// Every illustration is hand-written SVG: flat colour with one ink outline.
(() => {
  const INK = "#1b2447";
  const wrap = (body) =>
    `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;

  window.ART = {
    atlas: wrap(`
      <path d="M36 110h48l-7-11H43z" fill="#b5702d"/><path d="M60 99v-9" fill="none"/>
      <path d="M31 20a43 43 0 1 0 60 62" fill="none" stroke-width="5"/>
      <circle cx="62" cy="50" r="34" fill="#5fb6e8"/>
      <path d="M40 32c8-9 20-10 25-6 3 5-4 8-3 13s-6 8-12 6-11 2-14-2c-1-4 1-8 4-11z" fill="#74bd63" stroke-width="2.5"/>
      <path d="M69 50c7-3 17-2 21 4-1 10-7 18-14 22-6-3-4-9-8-13s-4-10 1-13z" fill="#74bd63" stroke-width="2.5"/>
      <path d="M41 63c5 0 9 4 9 9l-2 5c-6-3-11-8-13-13z" fill="#74bd63" stroke-width="2.5"/>
      <path d="M31 63c20 9 45 2 58-20" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="1 7"/>
      <path d="M86 24l22-10-9 23-5-8z" fill="#fff"/>`),
    kaizen: wrap(`
      <path d="M60 9c30 0 47 23 47 52 0 31-17 49-47 49S13 92 13 61C13 32 30 9 60 9z" fill="#e0432f"/>
      <path d="M60 31c20 0 33 7 33 23S79 78 60 78 27 70 27 54s13-23 33-23z" fill="#fff3dc"/>
      <path d="M32 43c5-8 14-9 22-4M88 43c-5-8-14-9-22-4" fill="none" stroke-width="6"/>
      <circle cx="45" cy="55" r="8.5" fill="#fff"/><circle cx="75" cy="55" r="8.5" fill="#fff"/>
      <circle cx="45" cy="55" r="4" fill="${INK}"/>
      <path d="M53 69c4 3 10 3 14 0" fill="none"/>
      <path d="M60 86v17M52 92h16M54 100h12" fill="none" stroke="#ffc94d" stroke-width="4"/>
      <path d="M22 80c4 10 10 17 18 21M98 80c-4 10-10 17-18 21" fill="none" stroke="#ffc94d"/>`),
    turf: wrap(`
      <path d="M10 82l50-23 50 23-50 25z" fill="#74bd63"/>
      <path d="M10 82v10l50 24V107zM110 82v10l-50 24V107z" fill="#a8642b"/>
      <path d="M32 82c8-9 22-13 33-10s23 6 19 13-20 11-31 8-24-4-21-11z" fill="#d8ef8f" stroke="#fff" stroke-dasharray="6 6"/>
      <path d="M58 84V13" stroke-width="5"/>
      <path d="M60 15c12-7 20 6 36-1v29c-16 7-24-6-36 1z" fill="#e0432f"/>
      <path d="M72 35l7-13 7 13" fill="none" stroke="#fff"/>`),
    vision: wrap(`
      <path d="M36 32l6-13h24l6 13z" fill="#3a4672"/><rect x="82" y="22" width="16" height="11" rx="3" fill="#e0432f"/>
      <rect x="9" y="31" width="102" height="70" rx="11" fill="#f5b52e"/><path d="M9 51h102M9 87h102" fill="none"/>
      <circle cx="57" cy="68" r="28" fill="#fff"/><circle cx="57" cy="68" r="21" fill="#8ed4ef"/>
      <path d="M41 74h32l-6 9H47z" fill="#e0432f" stroke-width="2.5"/><path d="M56 74V54l13 15H56" fill="#fff" stroke-width="2.5"/>
      <circle cx="97" cy="42" r="4" fill="#fff" stroke-width="2.5"/>`),
    biomed: wrap(`
      <rect x="37" y="8" width="46" height="17" rx="4" fill="#e9b872"/>
      <path d="M42 25h36v10c12 5 18 13 18 26v39c0 7-4 11-11 11H35c-7 0-11-4-11-11V61c0-13 6-21 18-26z" fill="#d9ccf3"/>
      <path d="M24 66h72v34c0 7-4 11-11 11H35c-7 0-11-4-11-11z" fill="#8d6bcb"/>
      <path d="M46 44c0 17 28 17 28 31S46 89 46 104M74 44c0 17-28 17-28 31s28 14 28 29" fill="none" stroke="#fff" stroke-width="5"/>
      <path d="M50 50h20M50 75h20M50 98h20" fill="none" stroke="#ffc94d"/>`),
    evolve: wrap(`
      <path d="M46 14l14-9 14 9" fill="none"/>
      <rect x="9" y="14" width="102" height="92" rx="4" fill="#c98434"/><rect x="21" y="26" width="78" height="68" fill="#bfe6f2"/>
      <g stroke="none"><circle cx="78" cy="44" r="12" fill="#ffc94d" opacity=".9"/>
      <path d="M21 94l26-46 28 46z" fill="#e2709a" opacity=".85"/><path d="M45 94l25-34 29 27v7z" fill="#7a5bb5" opacity=".75"/>
      <path d="M21 74l30-9 24 29H21z" fill="#3f9b57" opacity=".7"/><path d="M52 26l21 6-15 21z" fill="#fff" opacity=".7"/></g>
      <rect x="21" y="26" width="78" height="68" fill="none"/>`),
  };

  window.SLIME = `<svg viewBox="0 0 200 156" aria-hidden="true" focusable="false">
    <path class="s-body" d="M100 20c52 0 90 46 90 90 0 31-30 40-90 40s-90-9-90-40c0-44 38-90 90-90z" fill="var(--gel, #42c3ea)" stroke="${INK}" stroke-width="5"/>
    <path d="M22 118c4 20 34 25 78 25s74-5 78-25c2 22-26 27-78 27s-80-5-78-27z" fill="#0c2140" opacity=".16"/>
    <path d="M42 74c6-12 15-21 25-27" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>
    <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
      <path d="M166 46l24-16 2 16-18 9zM168 53l23 9-9 12-17-13z" fill="#fff"/>
      <path d="M33 53c40-19 94-19 134 0l7 13c-46-20-102-20-148 0z" fill="#fff"/>
      <path d="M62 43l-7 14M91 38l-4 14M121 39l-2 14M147 45l1 14" stroke="#e0432f" stroke-width="6"/></g>
    <circle cx="70" cy="95" r="14" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="130" cy="95" r="14" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <g class="s-pupils"><circle cx="70" cy="95" r="7" fill="${INK}"/><circle cx="130" cy="95" r="7" fill="${INK}"/></g>
    <ellipse cx="47" cy="114" rx="9" ry="5" fill="#ff8fa8"/><ellipse cx="153" cy="114" rx="9" ry="5" fill="#ff8fa8"/>
    <path d="M90 111c5 8 15 8 20 0" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/></svg>`;
})();
