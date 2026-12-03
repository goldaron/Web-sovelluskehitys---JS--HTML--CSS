'use strict';

const target = document.querySelector('#target');

async function fetchData(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(
      `HTTP error! Status: ${response.status} ${response.statusText}`.trim()
    );
  }
  return await response.json();
}

async function testFetchData() {
  try {
    const user = {
      name: 'John Doe',
      job: 'Developer',
    };
    const url = 'https://reqres.in/api/users';
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': 'reqres-free-v1',
      },
      body: JSON.stringify(user),
    };
    const userData = await fetchData(url, options);
    console.log(userData);

    const pre = document.createElement('pre');
    pre.textContent = JSON.stringify(userData, null, 2);
    target.replaceChildren(pre);
  } catch (error) {
    console.error('An error occurred:', error);
    const p = document.createElement('p');
    p.textContent = `An error occurred: ${error.message}`;
    target.replaceChildren(p);
  }
}

testFetchData();
