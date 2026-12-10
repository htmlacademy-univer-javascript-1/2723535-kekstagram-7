import { getData } from './api.js';
import { renderPictures } from './pictures.js';
import { initUploadForm } from './upload-form.js';
import { initImageEditor } from './image-editor.js';
import { showLoadErrorMessage } from './messages.js';

const init = async () => {
  initImageEditor();
  initUploadForm();

  try {
    const photos = await getData();
    renderPictures(photos);
  } catch (error) {
    showLoadErrorMessage();
  }
};

init();
