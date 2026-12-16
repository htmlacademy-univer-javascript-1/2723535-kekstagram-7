import { getData } from './api.js';
import { renderPictures } from './pictures.js';
import { initFilters, activateFilters } from './filters.js';
import { initUploadForm } from './upload-form.js';
import { initImageEditor } from './image-editor.js';
import { showLoadErrorMessage } from './messages.js';

const init = async () => {
  initImageEditor();
  initUploadForm();
  initFilters();

  try {
    const photos = await getData();
    renderPictures(photos);
    activateFilters(photos);
  } catch (error) {
    showLoadErrorMessage();
  }
};

init();
