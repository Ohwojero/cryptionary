// Sidebar Toggle
const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// Charts for Dashboard
window.addEventListener("DOMContentLoaded", () => {
  if (window.Chart) {
    const depositCtx = document.getElementById("depositChart");
    const userCtx = document.getElementById("userChart");

    if (depositCtx) {
      new Chart(depositCtx, {
        type: "bar",
        data: {
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
          datasets: [{
            label: "Deposits ($)",
            data: [5000, 8000, 7000, 9500, 11000, 13000],
            backgroundColor: "rgba(255, 222, 89, 0.7)",
          }],
        },
        options: {
          plugins: { legend: { labels: { color: "#fdf5c9" } } },
          scales: {
            x: { ticks: { color: "#fdf5c9" } },
            y: { ticks: { color: "#fdf5c9" } },
          },
        },
      });
    }

    if (userCtx) {
      new Chart(userCtx, {
        type: "line",
        data: {
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
          datasets: [{
            label: "New Users",
            data: [50, 80, 120, 180, 200, 260],
            borderColor: "#ffde59",
            backgroundColor: "rgba(255, 222, 89, 0.1)",
            fill: true,
          }],
        },
        options: {
          plugins: { legend: { labels: { color: "#fdf5c9" } } },
          scales: {
            x: { ticks: { color: "#fdf5c9" } },
            y: { ticks: { color: "#fdf5c9" } },
          },
        },
      });
    }
  }
});
