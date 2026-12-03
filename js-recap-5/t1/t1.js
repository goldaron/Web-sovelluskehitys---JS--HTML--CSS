'use strict';

const target = document.querySelector('#target');

async function getUser() {
  const url = 'https://reqres.in/api/users/1';
  try {
    const response = await fetch(url, {
      headers: {
        'x-api-key': 'reqres-free-v1',
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log('GET response data:', data);

    const pre = document.createElement('pre');
    pre.textContent = JSON.stringify(data, null, 2);
    target.replaceChildren(pre);
  } catch (error) {
    console.error('Failed to fetch user:', error);
    const p = document.createElement('p');
    p.textContent = `Error: ${error.message}`;
    target.replaceChildren(p);
  }
}

getUser();
