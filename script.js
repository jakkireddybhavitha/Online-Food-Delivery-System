const loadButton = document.getElementById("loadBtn");
const restaurantList = document.getElementById("restaurantList");
const message = document.getElementById("message");

async function loadRestaurants() {
  restaurantList.innerHTML = "";
  message.textContent = "Loading restaurants...";

  try {
    const response = await fetch("restaurants.json");

    if (!response.ok) {
      throw new Error("Unable to load restaurant data.");
    }

    const restaurants = await response.json();

    restaurants.forEach((restaurant) => {
      const card = document.createElement("article");
      card.className = "restaurant-card";

      const name = document.createElement("h2");
      name.textContent = restaurant.name;

      const category = document.createElement("p");
      category.textContent = "Food Category: " + restaurant.category;

      const location = document.createElement("p");
      location.textContent = "Location: " + restaurant.location;

      card.appendChild(name);
      card.appendChild(category);
      card.appendChild(location);
      restaurantList.appendChild(card);
    });

    message.textContent = restaurants.length + " restaurants loaded successfully.";
  } catch (error) {
    message.textContent = "Error: " + error.message;
    restaurantList.innerHTML = "";
  }
}

loadButton.addEventListener("click", loadRestaurants);
