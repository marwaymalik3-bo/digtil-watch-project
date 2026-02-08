
  // CLOCK FUNCTION
  function updateClock() {
    const clock = document.getElementById("clock");
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;

    clock.textContent = `${hours.toString().padStart(2,'0')}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')} ${ampm}`;
  }
  setInterval(updateClock, 1000);

  // MODAL FUNCTIONS
  function openModal() {
    const modal = document.getElementById("modal");
    modal.style.display = "flex";
    setTimeout(() => {
      const content = document.querySelector(".modal-content");
      content.style.transform = "scale(1) translateY(0)";
      content.style.opacity = "1";
    }, 50);
  }

  function closeModal() {
    const content = document.querySelector(".modal-content");
    content.style.transform = "scale(0.7) translateY(-50px)";
    content.style.opacity = "0";
    setTimeout(() => {
      document.getElementById("modal").style.display = "none";
    }, 250);
  }
