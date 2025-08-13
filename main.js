import greet, { createProfileCard } from './profileCard.js';
import greetMath, { add, multiply } from './mathUtils.js';

greet();
greetMath();
console.log("Add(2, 3):", add(2, 3));
console.log("Multiply(2, 3):", multiply(2, 3));

const addProfileBtn = document.getElementById("addProfileBtn");
const cardContainer = document.getElementById("cardContainer");
const profileCountEl = document.getElementById("profileCount");

let profileCount = 0;

function updateProfileCount() {
  profileCount = cardContainer.children.length;
  profileCountEl.textContent = profileCount;
}

addProfileBtn.addEventListener("click", () => {
  const name = prompt("Enter name:");
  const role = prompt("Enter role:");

  if (name && role) {
    const card = createProfileCard(name, role, updateProfileCount);
    cardContainer.appendChild(card);
    updateProfileCount();
  } else {
    alert("Name and role are required.");
  }
});
