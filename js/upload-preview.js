const DEFAULT_PREVIEW_SRC = 'img/upload-default-image.jpg';

const uploadForm = document.querySelector('.img-upload__form');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectsPreviews = uploadForm.querySelectorAll('.effects__preview');

let previewUrl = null;

const resetPreview = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  previewImage.src = DEFAULT_PREVIEW_SRC;

  effectsPreviews.forEach((element) => {
    element.style.backgroundImage = '';
  });
};

const setPreview = (file) => {
  resetPreview();

  previewUrl = URL.createObjectURL(file);
  previewImage.src = previewUrl;

  effectsPreviews.forEach((element) => {
    element.style.backgroundImage = `url(${previewUrl})`;
  });
};

export { setPreview, resetPreview };
