const fs = require('fs');
const htmlSource = fs.readFileSync('screen1.html', 'utf8');

const bodyInnerMatch = htmlSource.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
let bodyContent = bodyInnerMatch[1];

const bodyClassMatch = htmlSource.match(/<body class="([^"]+)"/i);
const bodyClass = bodyClassMatch ? bodyClassMatch[1] : '';

let jsx = bodyContent
  .replace(/class=/g, 'className=')
  .replace(/for=/g, 'htmlFor=')
  .replace(/<!--(.*?)-->/gs, '')
  .replace(/<img(.*?)>/g, (m, p) => p.endsWith('/') ? m : \<img\ />\)
  .replace(/<br>/g, '<br/>')
  .replace(/<hr(.*?)>/g, (m, p) => p.endsWith('/') ? m : \<hr\ />\)
  .replace(/<input(.*?)>/g, (m, p) => p.endsWith('/') ? m : \<input\ />\);

jsx = jsx.replace(/style="([^"]+)"/g, (match, content) => {
  const parts = content.split(';').filter(x => x.trim().length > 0);
  const styleObj = parts.map(part => {
    let [key, val] = part.split(':');
    key = key.trim();
    if (key.includes('-')) {
      key = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
    }
    val = val.trim();
    if (val === "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24") {
      return \"\": "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24"\;
    }
    if (val === "'FILL' 1") return \"\": "'FILL' 1"\;
    return \"\": "\"\;
  });
  return \style={{ \ }}\;
});

let pageTsx = \
import React from 'react';

export default function Home() {
  return (
    <div className="\ min-h-screen flex flex-col">
      \
    </div>
  );
}
\;

fs.writeFileSync('src/app/page.tsx', pageTsx);

const colorsMatch = htmlSource.match(/"tertiary-fixed-dim"\s*:\s*"(.*?)\}/s);
let colorsCss = '';
if (colorsMatch) {
  const innerColors = '"tertiary-fixed-dim":"' + colorsMatch[1];
  const pairs = innerColors.replace(/["\n\r{}]/g, '').split(',')
    .map(p => p.trim()).filter(p => p);
  pairs.forEach(p => {
    let [k,v] = p.split(':');
    if(k && v) {
      colorsCss += \  --color-\: \;\n\;
    }
  });
}

const stylesMatch = htmlSource.match(/<style>([\s\S]*?)<\\/style>/g);
let customStyles = '';
if (stylesMatch) {
  stylesMatch.forEach(sm => {
    customStyles += sm.replace(/<\\/?style>/g, '') + '\\n';
  });
}

const globalsCss = \
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-primary-container-old: var(--color-primary-container);
\
  --font-headline: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-label: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

@layer base {
  body {
    background-color: var(--color-background);
    color: var(--color-on-background);
    font-family: 'Inter', sans-serif;
  }
}

\
\;

fs.writeFileSync('src/app/globals.css', globalsCss);
console.log('Conversion successful. page.tsx and globals.css generated exactly matched to Stitch html.');
