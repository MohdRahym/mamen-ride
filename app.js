const bikes = [
  { name: "Bike 1", location: "Male'", contact: "1544533", price: "MVR 250/24hrs" },
  { name: "Bike 2", location: "Hulhumale", contact: "1544533", price: "MVR 250/24hrs" },
  { name: "Bike 3", location: "Male'", contact: "1544533", price: "MVR 250/24hrs" },
  { name: "Bike 4", location: "Hulhumale", contact: "1544533", price: "MVR 250/24hrs" }
];

const main = document.querySelector('main');

bikes.forEach(bike => {
  const card = document.createElement('div');
  card.classList.add('bike-card');
  card.innerHTML = `
    <h2>${bike.name}</h2>
    <p>Location: ${bike.location}</p>
    <p>Contact: ${bike.contact}</p>
    <p>Price: ${bike.price}</p>
    <p>Can rent from half day to a week</p>
    <button>Book Now</button>
  `;
  main.appendChild(card);
});
