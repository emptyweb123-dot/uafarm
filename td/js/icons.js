// Набір SVG-іконок (силуети в готичному стилі). ic('coin') → <svg>; елементи з data-ic отримують іконку автоматично
const P={
 coin:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#0008" stroke-width="1.4"/><path d="M12 8l1.2 2.6 2.8.3-2.1 1.9.6 2.8L12 14.2l-2.5 1.4.6-2.8L8 10.9l2.8-.3z" fill="#0006"/>',
 soul:'<path d="M12 2c2 3 6 5 6 11a6 6 0 0 1-3 5.2V22l-1.5-1.5L12 22l-1.5-1.5L9 22v-3.8A6 6 0 0 1 6 13c0-3 2-5 3-7 .3 2 1 3 2 3.5C11 7 11 4.5 12 2z"/><circle cx="9.8" cy="13.5" r="1.3" fill="#0009"/><circle cx="14.2" cy="13.5" r="1.3" fill="#0009"/>',
 gem:'<path d="M7 3h10l5 6-10 13L2 9z"/><path d="M2 9h20M7 3l5 6 5-6M12 9v13" fill="none" stroke="#0006" stroke-width="1"/>',
 gear:'<path fill-rule="evenodd" d="M10.3 2h3.4l.5 2.6 1.8.8 2.2-1.5 2.4 2.4-1.5 2.2.8 1.8 2.6.5v3.4l-2.6.5-.8 1.8 1.5 2.2-2.4 2.4-2.2-1.5-1.8.8-.5 2.6h-3.4l-.5-2.6-1.8-.8-2.2 1.5-2.4-2.4 1.5-2.2-.8-1.8L2 13.7v-3.4l2.6-.5.8-1.8L3.9 5.8l2.4-2.4 2.2 1.5 1.8-.8zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/>',
 mail:'<path d="M2 5h20v14H2z"/><path d="M2 5l10 8 10-8" fill="none" stroke="#0008" stroke-width="1.6"/>',
 tower:'<path d="M4 22V10l1.5-1V4H8v2h2V4h4v2h2V4h2.5v5l1.5 1v12h-6v-4.5a2 2 0 0 0-4 0V22z"/><path d="M12 1l1 3h-2z"/>',
 wave:'<circle cx="12" cy="12" r="2.6"/><path d="M12 6.2a5.8 5.8 0 1 1 0 11.6 5.8 5.8 0 0 1 0-11.6zm0 1.8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/><path d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21zm0 1.8a8.7 8.7 0 1 0 0 17.4 8.7 8.7 0 0 0 0-17.4z" opacity=".6"/>',
 volley:'<circle cx="6" cy="18" r="3"/><path d="M8 16l9-9M10 19l9-6M5 13l7-9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><circle cx="18.5" cy="6" r="2"/><circle cx="20" cy="12.5" r="2"/><circle cx="12.5" cy="3.5" r="2"/>',
 bats:'<path d="M12 9.5l1-2.5.8 2c2.4-2.6 6-3 9.2-1.5-1.6.8-2.4 2.4-2.6 4-1.2-.8-2.8-.8-4 .2-.6-1-1.8-1.4-2.8-1L12 14l-1.6-3.3c-1 -.4-2.2 0-2.8 1-1.2-1-2.8-1-4-.2-.2-1.6-1-3.2-2.6-4 3.2-1.5 6.8-1.1 9.2 1.5l.8-2z"/><path d="M6 18l.6-1.4.5 1.1c1.3-1.4 3.3-1.6 5-.8-.9.4-1.3 1.3-1.4 2.2-1.3-.8-2.5-.4-3.2.6L6 21.3l-1.5-1.6c-.7-1-1.9-1.4-3.2-.6-.1-.9-.5-1.8-1.4-2.2 1.7-.8 3.7-.6 5 .8z" opacity=".6" transform="translate(8 -1)"/>',
 eye:'<path d="M1 12c3-5 7-7.5 11-7.5S20 7 23 12c-3 5-7 7.5-11 7.5S4 17 1 12z"/><path d="M12 7.5c1.4 1.4 2 3 2 4.5s-.6 3.1-2 4.5c-1.4-1.4-2-3-2-4.5s.6-3.1 2-4.5z" fill="#0009"/>',
 curse:'<path fill-rule="evenodd" d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21zm0 2a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z"/><path d="M12 4.5l2.2 6.6h6.9l-5.6 4.1 2.1 6.6L12 17.7l-5.6 4.1 2.1-6.6-5.6-4.1h6.9z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>',
 flame:'<path d="M12 1c1 4.5 7 6.5 7 13a7 7 0 0 1-14 0c0-3.5 2-5.5 3.2-7.6.2 2.4 1.3 3.6 2.6 4C10.6 7 11 4 12 1z"/><path d="M12 22a3.5 3.5 0 0 1-3.5-3.5c0-2 1.5-3 2-4.5.8 1.5 1.5 1.6 2.2 1.2.2 1 2.8 1.8 2.8 3.3A3.5 3.5 0 0 1 12 22z" fill="#0006"/>',
 map:'<path d="M2 5.5L8 3l8 3 6-2.5v15L16 21l-8-3-6 2.5z"/><path d="M8 3v15M16 6v15" stroke="#0007" stroke-width="1.2" fill="none"/><path d="M11 10l3 3m0-3l-3 3" stroke="#8a1520" stroke-width="1.6"/>',
 anvil:'<path d="M3 7h13c0 2 2 3.5 5 3.5v1.5c-3 0-5 1-6 2.5v2H9v-2c-1-1.5-3-2.5-6-3.5z"/><path d="M7 20h10v2H7zM10 17h4v3h-4z"/><path d="M12 1l3 4H9z"/>',
 pouch:'<path d="M8 3h8l-2.5 3.5c3.5 1.5 6.5 5 6.5 9.5A6 6 0 0 1 14 22h-4a6 6 0 0 1-6-6c0-4.5 3-8 6.5-9.5z"/><path d="M9 7h6" stroke="#0008" stroke-width="1.5"/>',
 scroll:'<path d="M6 3h12a3 3 0 0 1 0 6h-1v10a3 3 0 0 1-3 3H6a3 3 0 0 1 0-6h1V6a3 3 0 0 1-1-3z"/><path d="M9 8h5M9 11h5M9 14h4" stroke="#0007" stroke-width="1.3"/>',
 book:'<path d="M3 4h7a2 2 0 0 1 2 1.5A2 2 0 0 1 14 4h7v16h-7a2 2 0 0 0-2 1.5A2 2 0 0 0 10 20H3z"/><path d="M12 6v15" stroke="#0007" stroke-width="1.2"/>',
 quest:'<path d="M5 2h11l3 3v17H5z"/><path d="M8 8l1.5 1.5L12 7M8 13l1.5 1.5L12 12M14 8h3M14 13h3" stroke="#0008" stroke-width="1.5" fill="none"/>',
 skull:'<path fill-rule="evenodd" d="M12 2a9 9 0 0 0-9 9c0 3 1.5 5 3.5 6v3h3v-2h1v2h3v-2h1v2h3v-3c2-1 3.5-3 3.5-6a9 9 0 0 0-9-9zM8.5 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 14l-1.2 2.4h2.4z"/>',
 lock:'<path d="M5 10h14v12H5z"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="15" r="1.8" fill="#0009"/>',
 heart:'<path d="M12 21C5 16 2 12.5 2 8.5A5 5 0 0 1 12 6a5 5 0 0 1 10 2.5c0 4-3 7.5-10 12.5z"/>',
 sword:'<path d="M20 2h2v4L10.5 17.5l-4-4z"/><path d="M4 13l7 7-1.5 1.5-2-2L5 22l-3-3 2.5-2.5-2-2z"/>',
 bolt:'<path d="M14 1L4 14h6.5L9 23l11-14h-6.8z"/>',
 shield:'<path d="M12 1.5l9 3.5v6.5c0 5.5-4 9.5-9 11.5-5-2-9-6-9-11.5V5z"/><path d="M12 4v17" stroke="#0006" stroke-width="1.4"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6.5" fill="#0007"/><circle cx="12" cy="12" r="3"/>',
 boot:'<path d="M7 2h7v9.5l6 3V20H4v-4.5l3-1.5z"/><path d="M4 22h16v-2H4z" fill="#0008"/>',
 luck:'<path d="M12 1l3 7.5 8 .7-6 5.3 1.9 7.8L12 18.2l-6.9 4.1L7 14.5 1 9.2l8-.7z"/>',
 crowd:'<circle cx="8" cy="7" r="3.2"/><circle cx="16.5" cy="8" r="2.8"/><path d="M2 21c0-5 2.5-8 6-8s6 3 6 8zM13.5 13c3.5-.5 8.5 1 8.5 7h-6.5"/>',
 check:'<path d="M3 12l6 6L21 5l-2-2L9 14l-4-4z"/>'
};
export const ic=(n,cls='')=>`<svg class="i i-${n} ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`;
export function applyIcons(root=document){root.querySelectorAll('[data-ic]').forEach(el=>{if(!el.querySelector('svg'))el.insertAdjacentHTML('afterbegin',ic(el.dataset.ic))})}
