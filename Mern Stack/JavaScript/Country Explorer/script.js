function retrievefunc() {
  const selectel = document.getElementById("searchInput").value.trim();
  const resultdiv = document.getElementById("result");

  if (!selectel) {
    resultdiv.innerHTML = "<p>Please enter a valid country name</p>";
    resultdiv.classList.remove("hidden");
    return;
  }

  fetch(`https://restcountries.com/v3.1/name/${selectel}?fullText=true`)
    .then((res) => {
      if (!res.ok) {
        throw new Error("Country not found");
      }
      return res.json();
    })
    .then((data) => {
      const country = data[0];
      resultdiv.innerHTML = `
        <div class="country-card">
          <img src="${country.flags.svg}" alt="Flag of ${
        country.name.common
      }" />
          <div class="country-info">
            <div class="info-item"><h3>Name</h3><p>${
              country.name.common
            }</p></div>
            <div class="info-item"><h3>Capital</h3><p>${
              country.capital?.[0] || "N/A"
            }</p></div>
            <div class="info-item"><h3>Region</h3><p>${country.region}</p></div>
            <div class="info-item"><h3>Population</h3><p>${country.population.toLocaleString()}</p></div>
            <div class="info-item"><h3>Languages</h3><p>${Object.values(
              country.languages || {}
            ).join(", ")}</p></div>
          </div>
        </div>
      `;
      resultdiv.classList.remove("hidden");
    })
    .catch((error) => {
      resultdiv.innerHTML = `<p style="color: red;">${error.message}</p>`;
      resultdiv.classList.remove("hidden");
    });
}
