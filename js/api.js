const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const checkResponse = (response) => {
  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status} ${response.statusText}`);
  }

  return response;
};

const getData = async () => {
  const response = await fetch(`${SERVER_URL}/data`);

  return (await checkResponse(response)).json();
};

const sendData = async (body) => {
  const response = await fetch(`${SERVER_URL}/`, {
    method: 'POST',
    body,
  });

  return checkResponse(response);
};

export { getData, sendData };
