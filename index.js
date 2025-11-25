const dropList = document.querySelectorAll(".select-box select");
const exchangeTxt = document.querySelector(".exchange-rate");
const btn = document.querySelector("button");

// Populare liste
dropList.forEach((select, i) => {
  for (let code in country_code) {
    let selected = (i === 0 && code === "RO") || (i === 1 && code === "US") ? "selected" : "";
    let optionTag = `<option value="${code}" ${selected}>${code} - ${country_code[code]}</option>`;
    select.insertAdjacentHTML("beforeend", optionTag);
  }

  select.addEventListener("change", () => {
    let imgTag = select.parentElement.querySelector("img");
    imgTag.src = `https://flagcdn.com/48x36/${select.value.toLowerCase()}.png`;
  });
});

btn.addEventListener("click", async (e) => {
  e.preventDefault();

  const amount = parseFloat(document.querySelector(".amount input").value);
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  if (!amount || amount <= 0) {
    exchangeTxt.innerText = "Introdu o sumă validă.";
    return;
  }

  exchangeTxt.innerText = "Fetching exchange rate...";

  try {
    // API stabil și funcțional
    const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await res.json();

    if (data.result === "success") {
      const rate = data.rates[to];
      const result = amount * rate;

      exchangeTxt.innerText = `${amount} ${from} = ${result.toFixed(2)} ${to}`;
    } else {
      exchangeTxt.innerText = "Eroare: rata nu a putut fi obținută.";
    }
  } catch (error) {
    exchangeTxt.innerText = "Conexiune imposibilă. Verifică internetul.";
  }
});
