// Default export: greeting
export default function greet() {
  console.log("👋 Welcome to the Interactive Profile Cards App!");
}

// Named export: card creation
export function createProfileCard(name, role, onDelete) {
  const card = document.createElement("div");
  card.classList.add("profile-card");

  card.innerHTML = `
    <h3>${name}</h3>
    <p>${role}</p>
    <button class="delete-btn">Remove</button>
  `;

  card.querySelector(".delete-btn").addEventListener("click", () => {
    card.remove();
    onDelete(); // call update function passed from main.js
  });

  return card;
}
