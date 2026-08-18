const modal = document.getElementById("modalPopup");
const forgotUser = document.getElementById("forgotUser");
const modalClose = document.getElementById("modalClose");

forgotUser.onclick = function() {
    modal.style.display = "block";
};

modalClose.onclick = function() {
    modal.style.display = "none";
};