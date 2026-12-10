const MESSAGE_SELECTOR = '.success__inner, .error__inner';
const MESSAGE_BUTTON_SELECTOR = '.success__button, .error__button';

let activeMessage = null;
let removeMessageListeners = () => {};

const closeMessage = () => {
  if (!activeMessage) {
    return;
  }

  activeMessage.remove();
  activeMessage = null;
  removeMessageListeners();
};

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeMessage();
  }
};

const onDocumentClick = (evt) => {
  if (!evt.target.closest(MESSAGE_SELECTOR)) {
    closeMessage();
  }
};

const showMessage = (templateId, texts = {}) => {
  closeMessage();

  const template = document.querySelector(`#${templateId}`);

  if (!template) {
    return;
  }

  const message = template.content.firstElementChild.cloneNode(true);
  const button = message.querySelector(MESSAGE_BUTTON_SELECTOR);

  if (texts.title) {
    message.querySelector('h2').textContent = texts.title;
  }

  if (texts.button) {
    button.textContent = texts.button;
  }

  button.addEventListener('click', () => {
    closeMessage();

    if (typeof texts.onButtonClick === 'function') {
      texts.onButtonClick();
    }
  });

  activeMessage = message;
  document.body.append(message);

  document.addEventListener('keydown', onDocumentKeydown);
  document.addEventListener('click', onDocumentClick);

  removeMessageListeners = () => {
    document.removeEventListener('keydown', onDocumentKeydown);
    document.removeEventListener('click', onDocumentClick);
  };
};

const showSuccessMessage = () => showMessage('success');

const showErrorMessage = () => showMessage('error');

const showLoadErrorMessage = () =>
  showMessage('error', {
    title: 'Не удалось загрузить фотографии',
    button: 'Попробовать снова',
    onButtonClick: () => window.location.reload(),
  });

export { showSuccessMessage, showErrorMessage, showLoadErrorMessage };
