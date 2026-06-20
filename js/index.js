let btn = document.getElementById("btn");
let products = document.getElementById("product");
console.log(btn,product);


btn.addEventListener("click", () => {
  fetch("https://dummyjson.com/products")
    .then((res) => res.json())
    .then((data) => {
      products.innerHTML = data.products.map(
        (product) => `
        <div class = "card">
         <img class ="img" src="${product.thumbnail}" alt="" />
         <h1 class = 'title'>${product.title}</h1>
         <h3 class = 'description'>${product.description}</h3>
         <s class = 'stock'>${product.stock}</s>
         <p class = 'rating'>${product.rating}</p>
         <b class = 'category'>${product.category}</b>
         <q class = 'tags'>${product.tags}</q>
      </div>
      `,
      );
    })
    .catch((err) => console.error(err));
});

products.style.display = 'grid'
products.style.gridTemplateColumns = 'repeat(6,1fr)'
products.style.fontFamily = 'cursive'