document.addEventListener("DOMContentLoaded", () => {
  // --- Jam Digital di Footer ---
  const clockElement = document.getElementById("clock");
  if (clockElement) {
    function updateClock() {
      const now = new Date();
      const timeString = now.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      });
      const dateString = now.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
      });
      clockElement.textContent = `Waktu saat ini: ${dateString} | ${timeString} WIB`;
    }
    setInterval(updateClock, 1000);
    updateClock();
  }
});
