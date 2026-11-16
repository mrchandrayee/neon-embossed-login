const openLoginBtn = document.getElementById("openLoginBtn");
const loginModal = document.getElementById("loginModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const formMessage = document.getElementById("formMessage");

function openModal() {
  loginModal.classList.add("active");
  loginModal.setAttribute("aria-hidden", "false");
  window.setTimeout(() => usernameInput.focus(), 180);
}

function closeModal() {
  loginModal.classList.remove("active");
  loginModal.setAttribute("aria-hidden", "true");
  formMessage.textContent = "";
  openLoginBtn.focus();
}

openLoginBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

loginModal.addEventListener("click", (event) => {
  if (event.target === loginModal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && loginModal.classList.contains("active")) {
    closeModal();
  }
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();
  if (!username) {
    usernameInput.focus();
    return;
  }
  formMessage.textContent = `Access request received for ${username}. Demo only — no server authentication is connected.`;
});
