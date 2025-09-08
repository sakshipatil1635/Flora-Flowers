document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("myVideo");

    const playVideoWithSound = () => {
        window.removeEventListener("click", playVideoWithSound);
        window.removeEventListener("scroll", playVideoWithSound);

        video.muted = false;
        video.play().catch(err => {
            console.warn("Autoplay with sound failed:", err);
        });
    };

    window.addEventListener("click", playVideoWithSound);
    window.addEventListener("scroll", playVideoWithSound);
});
