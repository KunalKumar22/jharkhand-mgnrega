document.addEventListener("DOMContentLoaded", () => {
  const data = {
    state: "Jharkhand",
    districts: [
      { name: "Ranchi", total_workers: 12450, households_worked: 5200, person_days: 43210, expenditure: 12500000, monthly_trend: [6000, 7200, 8000, 6500, 6700] },
      { name: "Jamshedpur", total_workers: 9800, households_worked: 4300, person_days: 32100, expenditure: 9800000, monthly_trend: [4200, 5600, 6000, 5200, 6100] },
      { name: "Dhanbad", total_workers: 7200, households_worked: 3100, person_days: 21500, expenditure: 6100000, monthly_trend: [3000, 4200, 4800, 3200, 3300] },
      { name: "Hazaribagh", total_workers: 8600, households_worked: 3600, person_days: 27800, expenditure: 7100000, monthly_trend: [3500, 4400, 5100, 4600, 4200] },
    ]
  };

  const select = document.getElementById("district");
  const section = document.getElementById("dataSection");
  const highlight = document.getElementById("highlight");
  const topDistrict = document.getElementById("topDistrict");
  const tbody = document.querySelector("#dataTable tbody");
  let chartInstance = null;

  // Populate dropdown
  data.districts.forEach(d => {
    const opt = document.createElement("option");
    opt.value = d.name;
    opt.textContent = d.name;
    select.appendChild(opt);
  });

  // Highlight top district
  const top = data.districts.reduce((a, b) => (a.person_days > b.person_days ? a : b));
  topDistrict.textContent = top.name;
  highlight.classList.remove("hidden");

  // Fill table
  tbody.innerHTML = data.districts
    .map(
      d => `
      <tr>
        <td>${d.name}</td>
        <td>${d.total_workers}</td>
        <td>${d.households_worked}</td>
        <td>${d.person_days}</td>
        <td>₹ ${d.expenditure.toLocaleString()}</td>
      </tr>
    `
    )
    .join("");

  // Handle selection
  select.addEventListener("change", () => {
    const name = select.value;
    if (!name) {
      section.classList.add("hidden");
      return;
    }

    const district = data.districts.find(d => d.name === name);
    if (!district) return;

    section.classList.remove("hidden");
    document.getElementById("workers").textContent = district.total_workers.toLocaleString();
    document.getElementById("households").textContent = district.households_worked.toLocaleString();
    document.getElementById("persondays").textContent = district.person_days.toLocaleString();
    document.getElementById("expenditure").textContent = "₹ " + district.expenditure.toLocaleString();

    const ctx = document.getElementById("chart");
    const months = ["Apr", "May", "Jun", "Jul", "Aug"];

    if (chartInstance) chartInstance.destroy();

    chartInstance = new Chart(ctx, {
      type: "bar",
      data: {
        labels: months,
        datasets: [{
          label: "Person-Days",
          data: district.monthly_trend,
          backgroundColor: "#38bdf8",
          borderRadius: 6,
        }],
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { color: "#e2e8f0" }, grid: { color: "#1e293b" } },
          x: { ticks: { color: "#e2e8f0" }, grid: { color: "#1e293b" } },
        },
      },
    });

    document.getElementById("updateTime").textContent = new Date().toLocaleString();
  });
});
