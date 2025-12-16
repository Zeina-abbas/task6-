
let products = [
    {
        productImg: "./assert/img/jacket.png",
        name: "jacket",
        price: 70,
        category: "clothes",
    },
    {
        productImg: "./assert/img/t_shirt.png",
        name: "t-shirt",
        price: 50,
        category: "clothes",
    },
    {
        productImg: "./assert/img/laptop.png",
        name: "laptop",
        price: 999,
        category: "electronics",
    },
];
const productContainer = document.querySelector(".products");
const submit = document.querySelector(".submit");

let allProducts = [];
let currentProducts = [];

function getAllProducts() {
    const storeProducts = JSON.parse(localStorage.getItem("storeProducts")) || [];
    allProducts = [...products, ...storeProducts];
    localStorage.setItem("storeProducts", JSON.stringify(storeProducts));
}

let firstIndex = 0;
const productsNum = 3;

getAllProducts();

function displayProducts(productsToDisplay) {
    currentProducts = productsToDisplay;

    let endIndex = firstIndex + productsNum;

    if (endIndex > currentProducts.length) {
        endIndex = currentProducts.length;
    }

    let displayHTML = "";

    for (let i = firstIndex; i < endIndex; i++) {
        if (!currentProducts[i]) break;

        displayHTML += `
            <div id="slider">
                <div class="cart">
                    <img src=${currentProducts[i].productImg} width="100px" alt="">
                    <h3>${currentProducts[i].name}</h3>
                    <span>$${currentProducts[i].price}</span>
                </div>
            </div>
        `;
    }

    productContainer.innerHTML = `
        <div class = "btns">
            <button class="d-flex justify-content-center align-items-center" id="prev"><img width="20px" src="./assert/img/icons8-double-left-30.png" alt="">
            </button>
                ${displayHTML}
            <button class="d-flex justify-content-center align-items-center" id="next"><img width="20px" src="./assert/img/icons8-double-right-30.png" alt="">
            </button>
        </div>`;

    setupSliderListeners();
}

function setupSliderListeners() {
    const next = document.getElementById("next");
    const prev = document.getElementById("prev");

    if (next) {
        next.addEventListener("click", () => {
            if (firstIndex + productsNum < currentProducts.length) {
                firstIndex += productsNum;
                displayProducts(currentProducts);
            }
        });
    }

    if (prev) {
        prev.addEventListener("click", () => {
            if (firstIndex - productsNum >= 0) {
                firstIndex -= productsNum;
                displayProducts(currentProducts);
            } else {
                firstIndex = 0;
                displayProducts(currentProducts);
            }
        });
    }
}

submit.addEventListener("click", (event) => {
    event.preventDefault();

    const searchByName = document
        .querySelector('input[type="search"]')
        .value.toLowerCase();
    const category = document.querySelector("#category").value;
    const sortByPrice = document.querySelector("#sortByPrice").value;

    let filteredProducts = allProducts.filter(
        (product) =>
            product.name.toLowerCase().includes(searchByName) &&
            (product.category === category || category === "all")
    );

    if (sortByPrice === "asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortByPrice === "desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    firstIndex = 0;
    displayProducts(filteredProducts);
});

displayProducts(allProducts);

