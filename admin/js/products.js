let editIndex = null;
let currentCategory = "All";

const products = [
  // Rice
  { name:"Basmati Rice", price:120, category:"Rice", desc:"Premium rice", img:"../images/3.jpg" },
  { name:"Brown Rice", price:110, category:"Rice", desc:"Healthy rice", img:"../images/3.jpg" },
  { name:"Sona Masuri", price:100, category:"Rice", desc:"Daily rice", img:"../images/3.jpg" },
  { name:"Idli Rice", price:90, category:"Rice", desc:"Soft idli rice", img:"../images/3.jpg" },
  { name:"Ponni Rice", price:105, category:"Rice", desc:"South Indian rice", img:"../images/3.jpg" },
  { name:"Organic Rice", price:140, category:"Rice", desc:"Organic rice", img:"../images/3.jpg" },

  // Oil
  { name:"Sunflower Oil", price:180, category:"Oil", desc:"Healthy oil", img:"../images/3.jpg" },
  { name:"Groundnut Oil", price:220, category:"Oil", desc:"Pure oil", img:"../images/3.jpg" },
  { name:"Coconut Oil", price:250, category:"Oil", desc:"Cold pressed", img:"../images/3.jpg" },
  { name:"Mustard Oil", price:200, category:"Oil", desc:"Strong flavor", img:"../images/3.jpg" },
  { name:"Olive Oil", price:550, category:"Oil", desc:"Extra virgin", img:"../images/3.jpg" },
  { name:"Palm Oil", price:160, category:"Oil", desc:"Cooking oil", img:"../images/3.jpg" },

  // Snacks
  { name:"Potato Chips", price:40, category:"Snacks", desc:"Crispy chips", img:"../images/3.jpg" },
  { name:"Biscuits", price:30, category:"Snacks", desc:"Tea snack", img:"../images/3.jpg" },
  { name:"Cookies", price:60, category:"Snacks", desc:"Sweet cookies", img:"../images/3.jpg" },
  { name:"Namkeen", price:50, category:"Snacks", desc:"Spicy mix", img:"../images/3.jpg" },
  { name:"Popcorn", price:35, category:"Snacks", desc:"Butter popcorn", img:"../images/3.jpg" },
  { name:"Peanuts", price:45, category:"Snacks", desc:"Roasted peanuts", img:"../images/3.jpg" },

  // Beverages
  { name:"Tea", price:80, category:"Beverages", desc:"Strong tea", img:"../images/3.jpg" },
  { name:"Coffee", price:120, category:"Beverages", desc:"Instant coffee", img:"../images/3.jpg" },
  { name:"Green Tea", price:150, category:"Beverages", desc:"Healthy drink", img:"../images/3.jpg" },
  { name:"Juice", price:60, category:"Beverages", desc:"Fresh juice", img:"../images/3.jpg" },
  { name:"Soda", price:40, category:"Beverages", desc:"Cool drink", img:"../images/3.jpg" },
  { name:"Energy Drink", price:110, category:"Beverages", desc:"Instant energy", img:"../images/3.jpg" },
];

function renderProducts(list = products) {
  const body = document.getElementById("productBody");
  body.innerHTML = "";

  list.forEach((p, index) => {
    body.innerHTML += `
      <div class="product-card">
        <img src="${p.img}" class="product-img">

        <div class="product-info">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <span class="badge">${p.category}</span>

          <div class="card-footer">
            <strong>₹${p.price}</strong>
            <div class="actions">
              <button class="edit-btn" onclick="editProduct(${index})">Edit</button>
              <button class="delete-btn" onclick="deleteProduct(${index})">Delete</button>
            </div>
          </div>
        </div>
      </div>
    `;
  });
}

function filterCategory(cat, btn) {
  currentCategory = cat;

  document.querySelectorAll(".category-filter button")
    .forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  applyFilters();
}

function searchProducts() {
  applyFilters();
}

function applyFilters() {
  const q = document.getElementById("searchInput").value.toLowerCase();

  const filtered = products.filter(p =>
    (currentCategory === "All" || p.category === currentCategory) &&
    (p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
  );

  renderProducts(filtered);
}

function openModal() {
  document.getElementById("productModal").style.display = "block";
}

function closeModal() {
  document.getElementById("productModal").style.display = "none";
  editIndex = null;
}

function saveProduct() {
  const product = {
    name: pname.value,
    price: pprice.value,
    category: currentCategory === "All" ? "Rice" : currentCategory,
    desc: pdesc.value,
    img: "../images/3.jpg"
  };

  if (editIndex === null) products.push(product);
  else products[editIndex] = product;

  closeModal();
  renderProducts();
}

function editProduct(index) {
  editIndex = index;
  const p = products[index];

  pname.value = p.name;
  pprice.value = p.price;
  pdesc.value = p.desc;

  openModal();
}

function deleteProduct(index) {
  if (confirm("Delete product?")) {
    products.splice(index, 1);
    renderProducts();
  }
}

renderProducts();
