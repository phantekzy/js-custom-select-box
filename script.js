// ===== Custom SelectBox Script =====

// Cache DOM elements
const slcField = document.getElementById("selectField");
const slcTxt   = document.getElementById("selectTxt");
const options  = document.querySelectorAll(".options");
const list     = document.getElementById("list");
const arrow    = document.getElementById("arIcon");

// Handle option click
options.forEach(option => {
  option.addEventListener("click", function() {
    // Update text with selected option
    slcTxt.textContent = this.textContent;

    // Close dropdown + reset arrow
    arrow.classList.toggle("rotation");
    list.classList.toggle("hide");
  });
});

// Toggle dropdown when field is clicked
slcField.addEventListener("click", () => {
  arrow.classList.toggle("rotation");
  list.classList.toggle("hide");
});

