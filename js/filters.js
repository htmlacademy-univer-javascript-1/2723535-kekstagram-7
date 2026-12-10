import { renderPictures } from './pictures.js';
import { debounce } from './debounce.js';

const RANDOM_PHOTOS_COUNT = 10;
const FILTER_DEBOUNCE_DELAY = 500;

const filters = document.querySelector('.img-filters');
const filtersForm = filters.querySelector('.img-filters__form');
const activeFilterClass = 'img-filters__button--active';

const shuffle = (items) => {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
};

const getFilteredPhotos = (photos, filterId) => {
  if (filterId === 'filter-random') {
    return shuffle(photos).slice(0, RANDOM_PHOTOS_COUNT);
  }

  if (filterId === 'filter-discussed') {
    return [...photos].sort((first, second) => second.comments.length - first.comments.length);
  }

  return [...photos];
};

const initFilters = (photos) => {
  filters.classList.remove('img-filters--inactive');

  const updatePictures = debounce((filterId) => {
    renderPictures(getFilteredPhotos(photos, filterId));
  }, FILTER_DEBOUNCE_DELAY);

  filtersForm.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (!button) {
      return;
    }

    const activeButton = filtersForm.querySelector(`.${activeFilterClass}`);

    if (activeButton) {
      activeButton.classList.remove(activeFilterClass);
    }

    button.classList.add(activeFilterClass);
    updatePictures(button.id);
  });
};

export { initFilters };
