const data = [
  { id: 1, brand: "BMW", model: "X5", year: 2022, price: "$75,000" },
  { id: 2, brand: "BMW", model: "M3", year: 2023, price: "$85,000" },
  { id: 3, brand: "BMW", model: "X3", year: 2022, price: "$55,000" },
  { id: 4, brand: "BMW", model: "i8", year: 2023, price: "$140,000" },
  { id: 5, brand: "BMW", model: "7 Series", year: 2022, price: "$90,000" },
  { id: 6, brand: "ZEEKR", model: "001", year: 2023, price: "$45,000" },
  { id: 7, brand: "ZEEKR", model: "X", year: 2023, price: "$40,000" },
  { id: 8, brand: "ZEEKR", model: "009", year: 2024, price: "$60,000" },
  { id: 9, brand: "ZEEKR", model: "M-Vision", year: 2023, price: "$50,000" },
  { id: 10, brand: "ZEEKR", model: "Mix", year: 2024, price: "$55,000" },
  { id: 11, brand: "Mercedes", model: "E-Class", year: 2022, price: "$65,000" },
  {
    id: 12,
    brand: "Mercedes",
    model: "S-Class",
    year: 2023,
    price: "$120,000",
  },
  { id: 13, brand: "Mercedes", model: "C-Class", year: 2022, price: "$55,000" },
  { id: 14, brand: "Mercedes", model: "GLC", year: 2023, price: "$70,000" },
  { id: 15, brand: "Mercedes", model: "GLE", year: 2023, price: "$80,000" },
  { id: 16, brand: "Audi", model: "A4", year: 2022, price: "$45,000" },
  { id: 17, brand: "Audi", model: "Q7", year: 2023, price: "$70,000" },
  { id: 18, brand: "Audi", model: "A6", year: 2023, price: "$50,000" },
  { id: 19, brand: "Audi", model: "Q5", year: 2022, price: "$60,000" },
  { id: 20, brand: "Audi", model: "e-tron", year: 2023, price: "$75,000" },
  { id: 21, brand: "BYD", model: "Han", year: 2023, price: "$40,000" },
  { id: 22, brand: "BYD", model: "Tang", year: 2022, price: "$45,000" },
  { id: 23, brand: "BYD", model: "Seal", year: 2024, price: "$38,000" },
  { id: 24, brand: "BYD", model: "Dolphin", year: 2023, price: "$25,000" },
  { id: 25, brand: "BYD", model: "Atto 3", year: 2023, price: "$30,000" },
];

let list = data;

function show(items) {
  const box = document.getElementById("carsContainer");
  box.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "car-card";
    card.innerHTML = `
            <div class="car-brand">${item.brand}</div>
            <div class="car-model">${item.model}</div>
            <div class="car-year">${item.year} yil</div>
            <div class="car-price">${item.price}</div>
        `;
    box.appendChild(card);
  });
}

function filter(brand) {
  if (brand === "all") {
    list = data;
  } else {
    list = data.filter((item) => item.brand === brand);
  }
  show(list);
}

function search(text) {
  const result = list.filter(
    (item) =>
      item.brand.toLowerCase().includes(text.toLowerCase()) ||
      item.model.toLowerCase().includes(text.toLowerCase())
  );
  show(result);
}

document.getElementById("search").addEventListener("input", function (e) {
  search(e.target.value);
});

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", function () {
    document.querySelector(".filter-btn.active").classList.remove("active");
    this.classList.add("active");

    const brand = this.dataset.brand;
    filter(brand);

    document.getElementById("search").value = "";
  });
});

show(data);
