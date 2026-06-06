let products = [

{
name:"Laptop",
price:50000
},

{
name:"Phone",
price:25000
},

{
name:"Shirt",
price:1000
}

];

let cart = [];

function displayProducts(list){

let output = "";

list.forEach((product,index)=>{

output += `
<div class="product">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<button onclick="addToCart(${index})">
Add To Cart
</button>

</div>
`;

});

document.getElementById("products")
.innerHTML = output;

}

function searchProducts(){

let keyword =
document.getElementById("search")
.value.toLowerCase();

let filtered =
products.filter(product=>

product.name
.toLowerCase()
.includes(keyword)

);

displayProducts(filtered);

}

function sortProducts(){

products.sort(
(a,b)=>a.price-b.price
);

displayProducts(products);

}

function addToCart(index){

cart.push(products[index]);

showCart();

}

function showCart(){

let output = "";

let total = 0;

cart.forEach(item=>{

output += `
<p>
${item.name} - ₹${item.price}
</p>
`;

total += item.price;

});

document.getElementById("cart")
.innerHTML = output;

document.getElementById("total")
.innerText =
"Total: ₹" + total;

}

displayProducts(products);