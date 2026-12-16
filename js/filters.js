import { renderPictures } from './pictures.js';
import { debounce } from './debounce.js';

const RANDOM_PHOTOS_COUNT = 10;
const FILTER_DEBOUNCE_DELAY = 500;
const ACTIVE_FILTER_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');
const filtersForm = filters.querySelector('.img-filters__form');

let photos = [];

const shuffle = (items) => {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
};

const getFilteredPhotos = (filterId) => {
  if (filterId === 'filter-random') {
    return shuffle(photos).slice(0, RANDOM_PHOTOS_COUNT);
  }

  if (filterId === 'filter-discussed') {
    return [...photos].sort((first, second) => second.comments.length - first.comments.length);
  }

  return [...photos];
};

const updatePictures = debounce((filterId) => {
  renderPictures(getFilteredPhotos(filterId));
}, FILTER_DEBOUNCE_DELAY);

const onFiltersFormClick = (evt) => {
  const button = evt.target.closest('.img-filters__button');

  if (!button) {
    return;
  }

  const activeButton = filtersForm.querySelector(`.${ACTIVE_FILTER_CLASS}`);

  if (activeButton) {
    activeButton.classList.remove(ACTIVE_FILTER_CLASS);
  }

  button.classList.add(ACTIVE_FILTER_CLASS);
  updatePictures(button.id);
};

const initFilters = () => {
  filtersForm.addEventListener('click', onFiltersFormClick);
};

const activateFilters = (loadedPhotos) => {
  photos = loadedPhotos;
  filters.classList.remove('img-filters--inactive');
};

export { initFilters, activateFilters };
