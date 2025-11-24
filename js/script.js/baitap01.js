const products = [
    "Laptop Dell",
    "Điện thoại iPhone",
    "Tai nghe Bluetooth",
    "Chuột Gaming",
    "Bàn phím Cơ",
    "Màn hình Samsung",
    "Loa JBL"
];
function displayProducts(items) {
    const list = document.getElementById("productList");
    list.innerHTML = "";
    items.forEach(item => {
        const div = document.createElement("div");
        div.className = "product";
        div.textContent = item;
        list.appendChild(div);
    });
}
displayProducts(products);
function searchProduct() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    const filtered = products.filter(p => p.toLowerCase().includes(query));
    const error = document.getElementById("errorMessage");
    if (filtered.length > 0) {
        displayProducts(filtered);
        error.textContent = "";
    } else {
        document.getElementById("productList").innerHTML = "";
        error.textContent = "Không tìm thấy sản phẩm nào!";
    }
}
