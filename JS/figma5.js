document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById("transferModal");
    const btn = document.querySelector(".transfer-btn");
    const closeBtn = document.querySelector(".close-btn");

    btn.addEventListener("click", function() {
        modal.style.display = "block";
    });

    closeBtn.addEventListener("click", function() {
        modal.style.display = "none";
    });

    window.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});
