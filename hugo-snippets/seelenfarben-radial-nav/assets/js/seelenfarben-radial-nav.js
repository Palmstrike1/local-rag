document.addEventListener('DOMContentLoaded', function () {
  const stage = document.getElementById('sfRadialStage');
  const svg = document.getElementById('sfRadialSvg');
  const kicker = document.getElementById('sfRadialKicker');
  const title = document.getElementById('sfRadialTitle');
  const text = document.getElementById('sfRadialText');
  const link = document.getElementById('sfRadialLink');

  if (!stage || !svg || !kicker || !title || !text || !link) return;

  const items = [
    {
      label: 'Über mich',
      url: '/ueber-mich/',
      title: 'Über mich',
      text: 'Die Person hinter dem Atelier und der Blick auf Farbe, Kreativität und Begegnung.'
    },
    {
      label: 'Angebote',
      url: '/angebote/',
      title: 'Angebote',
      text: 'Kurse, kleine kreative Formate und Räume zum Ausprobieren.'
    },
    {
      label: 'Galerie',
      url: '/galerie/',
      title: 'Galerie',
      text: 'Einblicke in Farben, Werke, Materialien und entstandene Momente.'
    },
    {
      label: 'Termine',
      url: '/termine/',
      title: 'Termine',
      text: 'Aktuelle Veranstaltungen, freie Plätze und kommende Atelierzeiten.'
    },
    {
      label: 'Philosophie',
      url: '/philosophie/',
      title: 'Philosophie',
      text: 'Warum Farbe manchmal mehr sagt als viele Worte.'
    },
    {
      label: 'Kontakt',
      url: '/kontakt/',
      title: 'Kontakt',
      text: 'Für Fragen, Anmeldung oder eine erste Nachricht an das Atelier.'
    }
  ];

  const ns = 'http://www.w3.org/2000/svg';
  const cx = 400;
  const cy = 400;
  const outerRadius = 372;
  const innerRadius = 218;
  const gap = 6;

  function polarToCartesian(centerX, centerY, radius, angle) {
    const radians = (angle - 90) * Math.PI / 180;
    return {
      x: centerX + radius * Math.cos(radians),
      y: centerY + radius * Math.sin(radians)
    };
  }

  function donutSlicePath(centerX, centerY, outerR, innerR, startAngle, endAngle) {
    const startOuter = polarToCartesian(centerX, centerY, outerR, startAngle);
    const endOuter = polarToCartesian(centerX, centerY, outerR, endAngle);
    const startInner = polarToCartesian(centerX, centerY, innerR, endAngle);
    const endInner = polarToCartesian(centerX, centerY, innerR, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;

    return [
      'M ' + startOuter.x + ' ' + startOuter.y,
      'A ' + outerR + ' ' + outerR + ' 0 ' + largeArcFlag + ' 1 ' + endOuter.x + ' ' + endOuter.y,
      'L ' + startInner.x + ' ' + startInner.y,
      'A ' + innerR + ' ' + innerR + ' 0 ' + largeArcFlag + ' 0 ' + endInner.x + ' ' + endInner.y,
      'Z'
    ].join(' ');
  }

  function activate(item, anchor) {
    svg.querySelectorAll('a').forEach(function (element) {
      element.classList.remove('is-active');
    });

    anchor.classList.add('is-active');
    stage.classList.add('has-active');
    kicker.textContent = 'Bereich';
    title.textContent = item.title;
    text.textContent = item.text;
    link.href = item.url;
  }

  function reset() {
    svg.querySelectorAll('a').forEach(function (element) {
      element.classList.remove('is-active');
    });

    stage.classList.remove('has-active');
    title.textContent = 'Willkommen';
    text.textContent = 'Wähle einen Bereich im Farbkreis.';
    link.href = '/kontakt/';
  }

  items.forEach(function (item, index) {
    const sliceAngle = 360 / items.length;
    const start = index * sliceAngle + gap / 2;
    const end = (index + 1) * sliceAngle - gap / 2;
    const mid = (start + end) / 2;
    const labelPoint = polarToCartesian(cx, cy, 304, mid);

    const anchor = document.createElementNS(ns, 'a');
    anchor.setAttribute('href', item.url);
    anchor.setAttribute('aria-label', item.label);

    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', donutSlicePath(cx, cy, outerRadius, innerRadius, start, end));
    path.setAttribute('class', 'sf-radial__slice');

    const label = document.createElementNS(ns, 'text');
    label.setAttribute('x', labelPoint.x);
    label.setAttribute('y', labelPoint.y);
    label.setAttribute('class', 'sf-radial__label');
    label.textContent = item.label;

    anchor.appendChild(path);
    anchor.appendChild(label);
    svg.appendChild(anchor);

    anchor.addEventListener('mouseenter', function () { activate(item, anchor); });
    anchor.addEventListener('focus', function () { activate(item, anchor); });
    anchor.addEventListener('touchstart', function () { activate(item, anchor); }, { passive: true });
  });

  stage.addEventListener('mouseleave', reset);
});
