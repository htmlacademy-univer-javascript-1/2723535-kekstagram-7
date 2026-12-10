const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const checkResponse = (response) => {
  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status} ${response.statusText}`);
  }

  return response;
};

const getData = () =>
  fetch(`${SERVER_URL}/data`)
    .then(checkResponse)
    .then((response) => response.json());

const sendData = (body) =>
  fetch(SERVER_URL, {
    method: 'POST',
    body,
  })
    .then(checkResponse);

export { getData, sendData };
