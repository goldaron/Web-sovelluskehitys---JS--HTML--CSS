'use strict';

const target = document.querySelector('#target');

async function createUser() {
  const url = 'https://reqres.in/api/users';
  const payload = {
    name: 'John Doe',
    job: 'Developer',
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': 'reqres-free-v1',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log('POST response data:', data);

    const pre = document.createElement('pre');
    pre.textContent = JSON.stringify(data, null, 2);
    target.replaceChildren(pre);
  } catch (error) {
    console.error('Failed to create user:', error);
    const p = document.createElement('p');
    p.textContent = `Error: ${error.message}`;
    target.replaceChildren(p);
  }
}

createUser();
