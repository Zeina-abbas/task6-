const productsTable = document.getElementsByClassName("productsTable")[0];

const addBtn = document.querySelector("#addProduct");
const display = document.querySelector(".displayProduct");

let storeProducts = JSON.parse(localStorage.getItem('storeProducts')) || [];
let editIndex = null;

addBtn.addEventListener("click", (event) => {
    event.preventDefault();
    
    const productName = document.querySelector("#productName").value;
    const productPrice = document.querySelector("#productPrice").value;
    const category = document.querySelector("#category").value;
    const imgUrl = document.querySelector("#imgUrl").value;
    
    let obj ={
        productImg : imgUrl,
        name : productName,
        price : parseInt(productPrice),
        category : category
    }
    if (productName && productPrice && category && imgUrl) {
        if (editIndex !== null) {
            storeProducts[editIndex] = obj;
            editIndex = null;
            addBtn.textContent = "Add";
        } else {
            storeProducts.push(obj);
        }
        
        document.querySelector("#productName").value = "";
        document.querySelector("#productPrice").value = "";
        document.querySelector("#category").value = "clothes";
        document.querySelector("#imgUrl").value = "";
        
        localStorage.setItem('storeProducts', JSON.stringify(storeProducts));
        displayProducts();  
    }
});

function displayProducts() {
    let html = "";
    storeProducts.forEach((product, i) => {
        html += `<tr>
            <td>${product.name}</td>
            <td>$${product.price}</td>
            <td>${product.category}</td>
            <td>
                <button onclick="deleteProduct(${i})">delete</button>
                <button onclick="editProduct(${i})">update</button>
            </td>
        </tr>`;
    });
    display.innerHTML = html;
}

function deleteProduct(index) {
    storeProducts.splice(index, 1);
    localStorage.setItem('storeProducts', JSON.stringify(storeProducts));
    displayProducts();
}

function editProduct(index) {
    const product = storeProducts[index];
    document.querySelector("#productName").value = product.name;
    document.querySelector("#productPrice").value = product.price;
    document.querySelector("#category").value = product.category;
    document.querySelector("#imgUrl").value = product.productImg;
    
    addBtn.textContent = "Submit";
    editIndex = index;
}

displayProducts();