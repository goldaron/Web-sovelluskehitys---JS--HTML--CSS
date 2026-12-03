'use strict';

const API_BASE = 'https://media2.edu.metropolia.fi/restaurant/api/v1';

const tbody = document.querySelector('#restaurant-list');
const statusEl = document.querySelector('#status');
const dialog = document.querySelector('dialog');

let activeMenuController = null;

async function fetchData(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(
      `HTTP error! Status: ${response.status} ${response.statusText}`.trim()
    );
  }
  return await response.json();
}

function createDetailsElement(restaurant) {
  const dl = document.createElement('dl');
  dl.className = 'dialog-details';

  const fields = [
    ['Address', restaurant.address],
    ['Postal Code', restaurant.postalCode],
    ['City', restaurant.city],
    ['Phone', restaurant.phone],
    ['Company', restaurant.company],
  ];

  for (const [label, value] of fields) {
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = value || '-';
    dl.appendChild(dt);
    dl.appendChild(dd);
  }

  return dl;
}

function renderMenuContent(menuContainer, courses) {
  if (!Array.isArray(courses) || courses.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.textContent = 'No menu available for today.';
    menuContainer.replaceChildren(emptyMsg);
    return;
  }

  const ul = document.createElement('ul');
  ul.className = 'menu-list';

  for (const course of courses) {
    const li = document.createElement('li');
    li.className = 'menu-item';

    const nameDiv = document.createElement('div');
    nameDiv.className = 'menu-item-name';
    nameDiv.textContent = course.name || 'Unnamed course';
    li.appendChild(nameDiv);

    const dietsText = Array.isArray(course.diets)
      ? course.diets.join(', ')
      : course.diets || '';
    const priceText = course.price || '';

    if (priceText || dietsText) {
      const metaDiv = document.createElement('div');
      metaDiv.className = 'menu-item-meta';

      if (priceText) {
        const priceSpan = document.createElement('span');
        priceSpan.textContent = `Price: ${priceText}`;
        metaDiv.appendChild(priceSpan);
      }

      if (dietsText) {
        const dietsSpan = document.createElement('span');
        dietsSpan.textContent = `Diets: ${dietsText}`;
        metaDiv.appendChild(dietsSpan);
      }

      li.appendChild(metaDiv);
    }

    ul.appendChild(li);
  }

  menuContainer.replaceChildren(ul);
}

async function openRestaurantModal(restaurant) {
  if (activeMenuController) {
    activeMenuController.abort();
  }
  activeMenuController = new AbortController();

  const header = document.createElement('div');
  header.className = 'dialog-header';
  const title = document.createElement('h2');
  title.id = 'restaurant-dialog-title';
  title.textContent = restaurant.name.trim();
  header.appendChild(title);

  const details = createDetailsElement(restaurant);

  const menuSection = document.createElement('section');
  menuSection.className = 'menu-section';
  const menuHeading = document.createElement('h3');
  menuHeading.textContent = "Today's Menu";
  const menuContainer = document.createElement('div');
  const loadingP = document.createElement('p');
  loadingP.textContent = 'Loading daily menu...';
  menuContainer.appendChild(loadingP);
  menuSection.appendChild(menuHeading);
  menuSection.appendChild(menuContainer);

  const form = document.createElement('form');
  form.method = 'dialog';
  const closeBtn = document.createElement('button');
  closeBtn.type = 'submit';
  closeBtn.className = 'close-btn';
  closeBtn.textContent = 'Close';
  closeBtn.autofocus = true;
  form.appendChild(closeBtn);

  dialog.replaceChildren(header, details, menuSection, form);
  dialog.showModal();

  try {
    const signal =
      typeof AbortSignal.any === 'function' &&
      typeof AbortSignal.timeout === 'function'
        ? AbortSignal.any([
            activeMenuController.signal,
            AbortSignal.timeout(10000),
          ])
        : activeMenuController.signal;

    const menuData = await fetchData(
      `${API_BASE}/restaurants/daily/${restaurant._id}/fi`,
      { signal }
    );
    renderMenuContent(menuContainer, menuData.courses);
  } catch (error) {
    if (error.name === 'AbortError') {
      return;
    }
    console.error('Failed to fetch daily menu:', error);
    const errEl = document.createElement('p');
    errEl.className = 'error-message';
    errEl.textContent = `Could not load today's menu: ${error.message}`;
    menuContainer.replaceChildren(errEl);
  }
}

async function loadRestaurants() {
  try {
    const restaurants = await fetchData(`${API_BASE}/restaurants`);
    const sorted = restaurants.toSorted((a, b) =>
      a.name.trim().localeCompare(b.name.trim(), 'fi')
    );

    const rows = sorted.map((restaurant) => {
      const tr = document.createElement('tr');
      tr.className = 'restaurant-row';

      const nameTd = document.createElement('td');
      nameTd.textContent = restaurant.name.trim();

      const addressTd = document.createElement('td');
      addressTd.textContent = `${restaurant.address}, ${restaurant.city}`;

      tr.appendChild(nameTd);
      tr.appendChild(addressTd);

      tr.addEventListener('click', () => {
        for (const highlighted of tbody.querySelectorAll('.highlight')) {
          highlighted.classList.remove('highlight');
        }
        tr.classList.add('highlight');
        openRestaurantModal(restaurant);
      });

      return tr;
    });

    tbody.replaceChildren(...rows);
    statusEl.className = 'status';
    statusEl.textContent = `Showing ${sorted.length} restaurants. Click a row to view details and today's menu.`;
  } catch (error) {
    console.error('Failed to fetch restaurants:', error);
    statusEl.className = 'status error';
    statusEl.textContent = `Failed to load restaurants from the API (${error.message}). Note: Metropolia Restaurant API requires school network or VPN.`;
  }
}

// Light-dismiss fallback for browsers without native dialog closedby support
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e, el) => {
    const r = el.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };
  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e, dialog);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e, dialog)) {
      dialog.close();
    }
  });
}

loadRestaurants();
