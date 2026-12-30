const favorite = document.getElementById("favorite");
const saveFavorite = document.getElementById("saveFavorite");
const favoriteMessage = document.getElementById("favoriteMessage");
const products = ["Bread", "Pastries", "Cakes"];
if (saveFavorite) {
    saveFavorite.addEventListener("click", function() {
        if (!products.includes(favorite.value)) {
            favoriteMessage.textContent = "Please select a product.";
        } else {
            localStorage.setItem("favoriteProduct", favorite.value);
            favoriteMessage.textContent = "Favorite saved: " + favorite.value;
        }
    });
}

if (favorite) {
    const savedProduct = localStorage.getItem("favoriteProduct");

    if (savedProduct) {
        favorite.value = savedProduct;
        favoriteMessage.textContent = "Favorite saved: " + savedProduct;
    }
}

const requestForm = document.getElementById("requestForm");
const requestMessage = document.getElementById("requestMessage");

if (requestForm) {
    requestForm.addEventListener("submit", function(event) {
        event.preventDefault();
        if (document.getElementById("name").value.trim() === "") {
            requestMessage.textContent = "Please enter your name.";
            return;
        }
        requestMessage.textContent = "Thank you for completing the request form.";
        requestForm.reset();
    });
}