import { isEscapeKey } from './keyboard.js';

const MESSAGE_SELECTOR = '.success__inner, .error__inner';
const MESSAGE_BUTTON_SELECTOR = '.success__button, .error__button';

let activeMessage = null;
let removeMessageListeners = () => {};

const isMessageOpened = () => activeMessage !== null;

const closeMessage = () => {
  if (!activeMessage) {
    return;
  }

  activeMessage.remove();
  activeMessage = null;
  removeMessageListeners();
};

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeMessage();
  }
};

const onDocumentClick = (evt) => {
  if (!evt.target.closest(MESSAGE_SELECTOR)) {
    closeMessage();
  }
};

const showMessage = (templateId) => {
  closeMessage();

  const template = document.querySelector(`#${templateId}`);

  if (!template) {
    return;
  }

  const message = template.content.firstElementChild.cloneNode(true);
  const button = message.querySelector(MESSAGE_BUTTON_SELECTOR);

  const onMessageButtonClick = () => {
    closeMessage();
  };

  button.addEventListener('click', onMessageButtonClick);

  activeMessage = message;
  document.body.append(message);

  document.addEventListener('keydown', onDocumentKeydown);
  document.addEventListener('click', onDocumentClick);

  removeMessageListeners = () => {
    button.removeEventListener('click', onMessageButtonClick);
    document.removeEventListener('keydown', onDocumentKeydown);
    document.removeEventListener('click', onDocumentClick);
  };
};

const showSuccessMessage = () => showMessage('success');

const showErrorMessage = () => showMessage('error');

const showLoadErrorMessage = () => {
  const picturesContainer = document.querySelector('.pictures');
  const message = document.createElement('p');

  message.classList.add('data-error');
  message.textContent = 'Не удалось загрузить изображения. Попробуйте обновить страницу';

  picturesContainer.append(message);
};

export { showSuccessMessage, showErrorMessage, showLoadErrorMessage, isMessageOpened };
