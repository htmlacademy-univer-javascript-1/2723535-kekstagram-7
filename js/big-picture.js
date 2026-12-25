import { isEscapeKey } from './keyboard.js';

const AVATAR_SIZE = 35;
const COMMENTS_PORTION = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialCaption = bigPicture.querySelector('.social__caption');
const shownCommentsCountField = bigPicture.querySelector('.social__comment-shown-count');
const totalCommentsCountField = bigPicture.querySelector('.social__comment-total-count');
const socialComments = bigPicture.querySelector('.social__comments');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const cancelButton = bigPicture.querySelector('#picture-cancel');

let comments = [];
let shownCommentsCount = 0;

const createComment = ({ avatar, message, name }) => {
  const comment = document.createElement('li');
  comment.classList.add('social__comment');

  const image = document.createElement('img');
  image.classList.add('social__picture');
  image.src = avatar;
  image.alt = name;
  image.width = AVATAR_SIZE;
  image.height = AVATAR_SIZE;

  const text = document.createElement('p');
  text.classList.add('social__text');
  text.textContent = message;

  comment.append(image, text);

  return comment;
};

const renderCommentsCount = () => {
  shownCommentsCountField.textContent = shownCommentsCount;
  totalCommentsCountField.textContent = comments.length;
};

const renderCommentsPortion = () => {
  const commentsPortion = comments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_PORTION);
  const fragment = document.createDocumentFragment();

  commentsPortion.forEach((comment) => fragment.append(createComment(comment)));

  socialComments.append(fragment);
  shownCommentsCount += commentsPortion.length;

  renderCommentsCount();
  commentsLoader.classList.toggle('hidden', shownCommentsCount >= comments.length);
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt) && !bigPicture.classList.contains('hidden')) {
    closeBigPicture();
  }
};

const renderBigPicture = (photo) => {
  comments = photo.comments;
  shownCommentsCount = 0;

  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  socialComments.replaceChildren();
  renderCommentsPortion();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const onCancelButtonClick = () => closeBigPicture();
const onCommentsLoaderClick = () => renderCommentsPortion();

cancelButton.addEventListener('click', onCancelButtonClick);
commentsLoader.addEventListener('click', onCommentsLoaderClick);
document.addEventListener('keydown', onDocumentKeydown);

export { renderBigPicture };
