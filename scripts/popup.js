export { openPopup, closePopup };

const popup = document.querySelector(".popup");

function openPopup() {
  popup.classList.add("popup__is-opened");
}

function closePopup() {
  popup.classList.remove("popup__is-opened");
}