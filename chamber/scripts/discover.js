// Import attractions data 
import { attractions } from "../data/attractions.mjs";

// Select the container div from HTML
const container = document.querySelector("#attraction-container");

// Build the HTML for all 8 cards and inject them into the container
container.innerHTML = attractions.map((attraction, index) => `
    <div class="attraction-card">
        <h2>${attraction.name}</h2>
        
        <img src="${attraction.image}" alt="${attraction.name}" loading="lazy">
        <p>${attraction.description}</p>
        <address>${attraction.address}</address>
        <button type="button" class="learn-more" data-index="${index}">Learn More</button>
    </div>
`).join("");

// Attach click listeners to the buttons
const buttons = document.querySelectorAll(".learn-more");

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const index = button.dataset.index;
        const selectedAttraction = attractions[index];
        
        // Action when "Learn More" is clicked
        console.log("Clicked:", selectedAttraction.name);
        alert(`${selectedAttraction.name}\nAddress: ${selectedAttraction.address}`);
    });
});
 