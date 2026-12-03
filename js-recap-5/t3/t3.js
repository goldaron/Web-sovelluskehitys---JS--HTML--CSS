'use strict';

const target = document.querySelector('#target');

async function fetchNonExistentResource() {
  const url = 'https://reqres.in/api/unknown/23';
  try {
    const response = await fetch(url, {
      headers: {
        'x-api-key': 'reqres-free-v1',
      },
    });

    if (!response.ok) {
      throw new Error(
        `Request failed with status ${response.status} (${response.statusText || 'Not Found'})`
      );
    }

    const data = await response.json();
    console.log('Response data:', data);
    const pre = document.createElement('pre');
    pre.textContent = JSON.stringify(data, null, 2);
    target.replaceChildren(pre);
  } catch (error) {
    console.error('An error occurred while fetching data:', error);
    const p = document.createElement('p');
    p.textContent = `Caught error: ${error.message}`;
    target.replaceChildren(p);
  }
}

fetchNonExistentResource();
