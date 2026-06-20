// let btn = document.getElementById("btn");
// let products = document.getElementById("products");
// console.log(btn, products);

// btn.addEventListener("click", () => {
//   fetch("https://dummyjson.com/products")
//     .then((res) => res.json())
//     .then((data) => {
//       products.innerHTML = data.products.map(
//         (product) => `

//     `,
//       );
//     });
// });

let btn = document.getElementById("btn");
let products = document.getElementById("product");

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
         <i class = 'category'>${product.category}</i>
         <q class = 'tags'>${product.tags}</q>
      </div>
      `,
      );
    })
    .catch((err) => console.error(err));
});
btn.addEventListener("dblclick", () => {
  products.style.display = "none";
});

products.style.display = 'grid'
products.style.gridTemplateColumns = 'repeat(6,1fr)'
products.style.fontFamily = 'cursive'