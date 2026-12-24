const form = document.getElementById("applianceForm");
const listEl = document.getElementById("applianceList");
const tariffEl = document.getElementById("tariff");
const items = [];
let chart = null;

const money = value => "₹" + Math.round(value).toLocaleString("en-IN");
const units = value => value.toFixed(2);

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("applianceName").value.trim();
  const watts = Number(document.getElementById("wattage").value);
  const hours = Number(document.getElementById("hours").value);
  const quantity = Number(document.getElementById("quantity").value);
  if (!name || watts <= 0 || hours <= 0 || hours > 24 || quantity < 1) {
    alert("Please enter valid appliance details. Hours must be between 0 and 24.");
    return;
  }
  items.push({ id: Date.now() + Math.random(), name, watts, hours, quantity });
  form.reset();
  document.getElementById("quantity").value = 1;
  render();
});

tariffEl.addEventListener("input", render);

function removeItem(id) {
  const index = items.findIndex(item => item.id === id);
  if (index !== -1) items.splice(index, 1);
  render();
}

function render() {
  const tariff = Math.max(0, Number(tariffEl.value) || 0);
  const dailyByItem = items.map(item => item.watts * item.hours * item.quantity / 1000);
  const daily = dailyByItem.reduce((sum, value) => sum + value, 0);
  const monthly = daily * 30;
  const bill = monthly * tariff;

  document.getElementById("dailyUnits").innerHTML = `${units(daily)} <small>kWh</small>`;
  document.getElementById("monthlyUnits").innerHTML = `${units(monthly)} <small>kWh</small>`;
  document.getElementById("monthlyBill").textContent = money(bill);
  document.getElementById("dailyCost").textContent = money(daily * tariff);
  document.getElementById("itemCount").textContent = `${items.length} item${items.length === 1 ? "" : "s"}`;

  if (items.length === 0) {
    listEl.innerHTML = '<p class="empty">No appliances added yet. Add one above to get started.</p>';
  } else {
    listEl.innerHTML = items.map(item => {
      const kwh = item.watts * item.hours * item.quantity / 1000;
      return `<div class="appliance-row">
        <div><strong>${escapeHTML(item.name)} × ${item.quantity}</strong><small>${item.watts} W · ${item.hours} h/day</small></div>
        <div class="row-right"><b>${units(kwh)} kWh/day</b><button class="remove-btn" data-remove="${item.id}">Remove</button></div>
      </div>`;
    }).join("");
  }

  listEl.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", () => removeItem(Number(button.dataset.remove)));
  });

  updateChart(dailyByItem);
  updateInsights(daily, tariff);
}

function updateChart(values) {
  const canvas = document.getElementById("usageChart");
  document.getElementById("chartEmpty").style.display = items.length ? "none" : "block";
  if (chart) chart.destroy();
  if (!items.length) return;
  chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: items.map(item => item.name),
      datasets: [{ label: "Daily energy (kWh)", data: values, backgroundColor: "#3674ed", borderRadius: 6, maxBarThickness: 38 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: "#718096", font: { size: 10 } } },
        y: { beginAtZero: true, grid: { color: "#edf1f6" }, ticks: { color: "#718096", font: { size: 10 } } }
      }
    }
  });
}

function updateInsights(daily, tariff) {
  const target = document.getElementById("insights");
  if (!items.length) {
    target.innerHTML = '<div class="insight"><b>Start by adding appliances</b><p>VoltSense will identify high energy users and provide basic saving suggestions.</p></div>';
    return;
  }
  const ranked = items.map(item => ({...item, kwh: item.watts * item.hours * item.quantity / 1000})).sort((a,b) => b.kwh - a.kwh);
  const top = ranked[0];
  const cards = [
    {title: `Highest daily user: ${escapeHTML(top.name)}`, body: `This appliance uses about ${units(top.kwh)} kWh per day (${units(top.kwh * 30)} kWh in 30 days). Review its operating hours if possible.`},
    {title: "Try reducing standby use", body: "Switch off appliances at the plug when they are not needed. Avoid leaving chargers and electronics on unnecessarily."},
    {title: "Your estimated energy cost", body: `At ₹${tariff.toFixed(2)} per unit, your estimated monthly energy cost is ${money(daily * 30 * tariff)}. Actual bills may include fixed charges, taxes and tariff slabs.`}
  ];
  target.innerHTML = cards.map(card => `<div class="insight"><b>${card.title}</b><p>${card.body}</p></div>`).join("");
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}

document.getElementById("resetBtn").addEventListener("click", () => {
  items.length = 0;
  tariffEl.value = 8;
  render();
});

render();
