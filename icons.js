const paths={
hear:'<path d="M3 9h4l5-5v16l-5-5H3Z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
stop:'<rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor"/>',
heart:'<path d="M12 21C10 19 2 14 2 8.4 2 2.8 8.7 1 12 6c3.3-5 10-3.2 10 2.4C22 14 14 19 12 21Z"/>',
play:'<circle cx="12" cy="12" r="11" fill="currentColor" stroke="none"/><path d="M10 8l6 4-6 4Z" fill="white" stroke="white"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="4"/><path d="M7 3v4m10-4v4M3 10h18M8 15h.1m3.9 0h.1m3.9 0h.1"/>',
clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
down:'<path d="m6 9 6 6 6-6"/>',
right:'<path d="m9 5 7 7-7 7"/>',
close:'<path d="m6 6 12 12M6 18 18 6"/>',
check:'<path d="m4 12 5 5L20 6"/>',
grade:'<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 4 12 0v-6m4-2v7"/>',
book:'<path d="M12 6Q8 3 2 5v14q5-2 10 1 5-3 10-1V5q-6-2-10 1v14"/>',
game:'<path d="M8 6h8q4 0 5 5l1 6q0 5-6-1H8q-6 6-6 1l1-6q1-5 5-5Z"/><path d="M6 11h4m-2-2v4m7-1h.1m2.5-2h.1"/>',
compass:'<circle cx="12" cy="12" r="10"/><path d="m7 17 3-7 7-3-3 7Z" fill="currentColor"/>',
sun:'<circle cx="12" cy="12" r="5" fill="#ffbd20" stroke="none"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4" stroke="#fba719"/>',
afternoon:'<circle cx="10" cy="10" r="6" fill="#ffb523" stroke="none"/><path d="M10 1v1M1 10h1m1.7-6.3.7.7m11 0 .7-.7" stroke="#ff9e1d"/><path d="M8 20a4 4 0 1 1 1-8 6 6 0 0 1 11 1 3.6 3.6 0 0 1 0 7Z" fill="#84bcff" stroke="none"/>',
tiles:'<g fill="currentColor" stroke="none"><rect x="2" y="2" width="9" height="9" rx="3"/><rect x="13" y="2" width="9" height="9" rx="3"/><rect x="2" y="13" width="9" height="9" rx="3"/><rect x="13" y="13" width="9" height="9" rx="3"/></g>',
art:'<path d="M12 2c12 0 13 14 6 13q-5-1-4 3 2 5-5 3C-3 18 1 2 12 2Z" fill="#ffcf78" stroke="#e99d43" stroke-width="1.2"/><g stroke="none"><circle cx="6" cy="13" r="2.1" fill="#49b995"/><circle cx="8" cy="7.5" r="2.2" fill="#ff716e"/><circle cx="14" cy="6.5" r="2.1" fill="#7271e6"/><circle cx="18" cy="11" r="2" fill="#38a9ff"/><circle cx="10" cy="17" r="2" fill="white"/></g>',
ball:'<circle cx="12" cy="12" r="10" fill="#ff9244" stroke="#d87539" stroke-width="1.1"/><path d="M3 16 21 8M8 3l8 18M3 7q8 0 8 15M13 2q0 13 8 14" stroke="#924426" stroke-width="1.3"/>',
science:'<path d="M8 2h8M9 2v7l-6 10q-1 3 3 3h12q4 0 3-3L15 9V2" fill="#c4edff" stroke="#5091cf" stroke-width="1.5"/><path d="M8 13Q11 12 16 14l4 6H4Z" stroke="none" fill="#418df1"/><path d="M10 17h.2m3-2h.1" stroke="white"/><path d="M20 5h.1M4 8h.1" stroke="#4bc69c" stroke-width="3"/>',
music:'<path d="M8 17V6l13-3v12" stroke="#9564de" stroke-width="2.6"/><path d="M8 7l13-3v3L8 10Z" fill="#9564de" stroke="none"/><g fill="#9564de" stroke="none"><ellipse cx="5.3" cy="18" rx="4.4" ry="3.7"/><ellipse cx="18" cy="15" rx="4.4" ry="3.7"/></g>',
puzzle:'<path d="M3 7h5a3.5 3.5 0 1 1 6 0h5v5a3.5 3.5 0 1 1 0 6v3h-6a3.5 3.5 0 1 0-6 0H3V7Z" fill="#55c89d" stroke="#2ea67f" stroke-width="1.3"/>',
tent:'<path d="m3 20 8-14 10 14Z" fill="#ffb042" stroke="#f49a27"/><path d="m8 20 3-7 4 7Z" fill="#ab5b2c" stroke="none"/><path d="M11 6V1l7 2-7 2Z" fill="#f36266" stroke="none"/>',
star:'<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#ffcf37" stroke="#ffa82f" stroke-width="1.6"/>'
}
function icon(name,size=24){return '<svg class="ico i-'+name+'" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+paths[name]+'</svg>'}
const mascot=`<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><path fill="#213f72" d="M9 38C9 9 55 9 55 38Q65 45 60 50L55 48C54 65 10 65 9 48L4 50Q-1 45 9 38Z"/><path fill="#fff" d="M14 40Q15 24 32 30Q49 24 50 40C54 62 11 62 14 40"/><g fill="#1d3864"><ellipse cx="23" cy="37" rx="2.1" ry="2.8"/><ellipse cx="41" cy="37" rx="2.1" ry="2.8"/></g><path d="M26 41Q32 34 38 41Q32 48 26 41" fill="#ffb323"/><path d="M18 42h2m24 0h2" stroke-width="4.5" stroke-linecap="round" stroke="#ffa69e"/><path d="M12 25Q11 6 29 7Q45 3 51 19Z" fill="#2292ec"/><path d="M20 18Q21 11 26 9M34 9Q39 11 41 16" stroke="#69c8fc" stroke-width="3" fill="none"/><rect x="8" y="18" width="47" height="10" rx="5" fill="#146bcb" transform="rotate(-8 32 23)"/><circle cx="27" cy="6.5" r="6.5" fill="#ffcb36"/><path d="M46 48Q58 52 57 62L47 63 42 51Z" fill="#ff9a24"/><path d="M12 49q17 9 39-1" fill="none" stroke="#ffc436" stroke-linecap="round" stroke-width="8"/></svg>`
