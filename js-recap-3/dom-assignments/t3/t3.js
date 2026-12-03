'use strict';

const target = document.querySelector('#target');

function getBrowserInfo() {
  if (navigator.userAgentData && Array.isArray(navigator.userAgentData.brands)) {
    const brands = navigator.userAgentData.brands;
    const preferred =
      brands[2] ||
      brands.find((b) => !/not.?a.?brand/i.test(b.brand)) ||
      brands[0];
    if (preferred) {
      return `${preferred.brand}, ${preferred.version}`;
    }
  }

  const ua = navigator.userAgent;
  const match =
    ua.match(/(Edg|OPR|Firefox|Chrome|Safari)\/([\d.]+)/) ||
    ua.match(/Version\/([\d.]+).*Safari/);
  if (match) {
    const nameMap = { Edg: 'Microsoft Edge', OPR: 'Opera' };
    const name = nameMap[match[1]] || match[1];
    return `${name}, ${match[2]}`;
  }
  return ua;
}

function getOSInfo() {
  if (navigator.userAgentData && navigator.userAgentData.platform) {
    return navigator.userAgentData.platform;
  }
  const ua = navigator.userAgent;
  if (/Windows/i.test(ua)) return 'Windows';
  if (/Mac OS X|Macintosh/i.test(ua)) return 'macOS';
  if (/Android/i.test(ua)) return 'Android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  if (/Linux/i.test(ua)) return 'Linux';
  return navigator.platform || 'Unknown';
}

const dateOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
};

const currentDateTime = new Date().toLocaleTimeString('fi-FI', dateOptions);

const infoItems = [
  `Browser: ${getBrowserInfo()}`,
  `Operating System: ${getOSInfo()}`,
  `Screen Size: ${window.screen.width} x ${window.screen.height}`,
  `Available Browser Space: ${window.innerWidth} x ${window.innerHeight} (Screen available: ${window.screen.availWidth} x ${window.screen.availHeight})`,
  `Date and Time: ${currentDateTime}`,
];

const paragraphs = infoItems.map((text) => {
  const p = document.createElement('p');
  p.textContent = text;
  return p;
});

target.replaceChildren(...paragraphs);
