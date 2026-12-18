// CyberWarMachine · Breakwater / Tide — a local, optional Portal companion.
// Hermes Desktop 1.0.4+1296 and Aether afce481. No data, storage or event access.
// A permanent SDK slot owns the style's lifetime. Theme and backdrop must both match.
import { TITLEBAR_AREAS } from '@hermes/plugin-sdk'
import { jsx } from 'react/jsx-runtime'

const root = ':root[data-shell="portal"][data-hermes-theme="aether-cyberwarmachine-breakwater"][data-aether-backdrop]'
const glass = `${root}[data-aether-glass]`
const sky = `${root} #aether-backdrop`
const live = `${sky}[data-glass-motion]:not([data-battery])`
const edge = '.aether-frost[data-side="left"]'
const active = '.portal-sidebar .portal-row-mark[data-state="working"]:has(> [data-glyph="spinner"])'

// Short slivers cut to the contours of the existing reflection. No animated SVG,
// full-frame repaint loop, distortion, network fetch or extra canvas.
function glints(paths) {
  const image = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 112" preserveAspectRatio="none">${paths}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(image)}")`
}
const shoal = glints(`
  <path fill="#90c8ff" opacity=".68" d="M207 5l18 -1 22 1 -15 .4z M146 10l11 -1 20 1z M45 16l13 -.7 7 .8z M219 22l34 -1 18 1 -37 .5z M79 28l26 -1 10 1z M91 28l12 1 -22 .2z M163 35l17 -.8 13 1z M6 51l29 -1 12 1z M258 63l13 -1 27 1 -16 .5z M112 69l40 -.9 -14 1.3z M192 82l29 -.9 25 1z M238 96l27 -1 37 1z"/>
  <path fill="#030b19" d="M175 17l20 -2 34 2 -28 1z M61 33l103 -1 -58 3z M211 46l35 -2 32 2z M72 62l35 -2 20 2 -23 1z M145 90l64 -2 -47 3z"/>
  <path fill="#bf4155" opacity=".7" d="M94 104l21 -1 13 1 -17 1z M134 110l11 -1 8 1z"/>`)
const wake = glints(`
  <path fill="#69a4e8" opacity=".76" d="M99 6l32 -.8 16 .7z M187 13l13 -1 23 .8z M262 18l22 -.6 5 1z M146 25l32 -.7 13 1 -29 .4z M203 30l12 -1 24 1z M112 40l22 -1 21 1 -13 .6z M235 41l13 -.5 29 1z M76 49l9 -1 48 1z M186 56l22 -1 39 1 -29 .5z M20 69l25 -1 54 1z M257 76l49 -1 22 1 -35 .4z M148 91l38 -1 36 1z M44 96l27 -1 16 1z"/>
  <path fill="#020912" d="M124 8l62 -1 -22 2z M216 26l51 -1 -18 2z M106 48l63 -2 -27 3z M216 72l53 -2 -33 3z"/>`)

const css = `
/* The scene already has Aether's readability veil. Do not stack a noisy
   matte over it. Only the glass behind the controls should soften. */
${glass} :is(.portal-sidebar, .portal-overview) {
  background: rgb(85 148 230 / .025) !important;
  box-shadow: inset 0 0 0 1px rgb(126 178 248 / .08);
}
${glass} #aether-backdrop > ${edge} { background: none; backdrop-filter: none; }
@media (prefers-reduced-transparency: no-preference) {
  ${glass} #aether-backdrop:not([data-battery]) > ${edge},
  ${glass}:has(#aether-backdrop:not([data-battery])) .portal-overview { backdrop-filter: blur(2px); }
  ${glass} .portal-overview { --portal-surface-card: rgb(4 11 21 / .34); }
}
@media (prefers-reduced-transparency: reduce) {
  ${glass} :is(.portal-sidebar, .portal-overview) { background: #0c192b !important; }
}
/* Retire the wide rainbow sweep and moving mask, not the panel or its controls. */
${sky} > ${edge}::before, ${sky} > ${edge} > .aether-glint { display: none; animation: none; }
${sky} > ${edge}::after {
  animation: none; mask: none; top: 37%; right: 0; width: 18px; height: 126px;
  background: linear-gradient(transparent, #4386db 36%, #bddfff 55%, #579eff 62%, transparent) right / 1px 100% no-repeat,
              radial-gradient(ellipse at right center, rgb(94 162 255 / .26), transparent 70%);
  opacity: .36;
}
/* Two tidal cuts in the working slot only. Keep the semantic label, stalled,
   approval, unread, background work and transcript indicators native. */
${root} ${active} > [data-glyph="spinner"] { display: none; animation: none; }
${root} ${active}::after {
  content: ''; display: block; width: 10px; height: 8px; flex: none; pointer-events: none;
  background: linear-gradient(104deg, #6da9ff, #cfebff) 0 1px / 8px 2px no-repeat,
              linear-gradient(104deg, #5792f3, #88beff) 100% 5px / 7px 1.5px no-repeat;
  transform: skewX(-21deg); opacity: .94;
}
@keyframes cwm-ebb {
  0%,100% { transform: translate3d(-1.45%,0,0); opacity: .045; }
  47% { transform: translate3d(0,.8%,0); opacity: .255; }
  80% { transform: translate3d(1.2%,1.45%,0); opacity: .035; }
}
@keyframes cwm-inlet {
  0%,100% { transform: translate3d(1.2%,0,0); opacity: .205; }
  50% { transform: translate3d(-1.1%,1.2%,0); opacity: .025; }
}
@keyframes cwm-caustic {
  0%, 100% { transform: translate3d(0,-24px,0); opacity: .16; }
  46% { transform: translate3d(0,18px,0); opacity: .86; }
  70% { transform: translate3d(0,27px,0); opacity: .29; }
}
@keyframes cwm-tidemark {
  0%,100% { transform: translateX(-.8px) skewX(-21deg); opacity: .58; }
  46% { transform: translateX(.8px) skewX(-21deg); opacity: 1; }
}
@media (prefers-reduced-motion: no-preference) {
  ${live} { --cwm-rate: 1; }
  ${live}[data-glass-motion="calm"] { --cwm-rate: 1.8; }
  /* Inverse of xMidYMid slice for the 1600 × 1000 master. Keep the glints
     attached to the waterline even when the window crops the image. */
  ${live} > img.aether-scene[data-ready]:not([data-leaving]) ~ .aether-veil::before,
  ${live} > img.aether-scene[data-ready]:not([data-leaving]) ~ .aether-veil::after {
    --u: max(.0625vw, .1vh); content: ''; pointer-events: none; position: absolute;
    left: calc(50% - 147 * var(--u)); top: calc(50% + 200 * var(--u));
    width: calc(336 * var(--u)); height: calc(112 * var(--u));
    background-size: 100% 100%; background-repeat: no-repeat;
  }
  ${live} > .aether-veil::before { background-image: ${shoal}; animation: cwm-ebb calc(10s * var(--cwm-rate)) ease-in-out infinite; }
  ${live} > .aether-veil::after { background-image: ${wake}; animation: cwm-inlet calc(15s * var(--cwm-rate)) ease-in-out infinite; }
  ${live} > ${edge}::after { animation: cwm-caustic calc(23s * var(--cwm-rate)) ease-in-out infinite; }
  ${root}:has(#aether-backdrop[data-glass-motion]:not([data-battery])) ${active}::after { animation: cwm-tidemark 3.6s ease-in-out infinite; }
  ${root}:has(#aether-backdrop[data-glass-motion="calm"]) ${active}::after { animation-duration: 6s; }
  ${root}:is([data-renderer-animations-paused], :has(#aether-backdrop[data-paused])) :is(.aether-veil, ${edge})::after,
  ${root}:is([data-renderer-animations-paused], :has(#aether-backdrop[data-paused])) .aether-veil::before,
  ${root}:is([data-renderer-animations-paused], :has(#aether-backdrop[data-paused])) ${active}::after { animation-play-state: paused !important; }
}
`
export default {
  id: 'cwm-breakwater',
  name: 'CyberWarMachine · Breakwater — Tide',
  register(ctx) {
    ctx.register({ id: 'tide', area: TITLEBAR_AREAS.center,
      render: () => jsx('style', { 'data-cwm-tide': '', children: css }) })
  }
}
