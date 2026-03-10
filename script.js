let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function addToCart(name,price){

cart.push({name,price});

localStorage.setItem("cart",JSON.stringify(cart));

alert(name+" added to cart!");
}

function addToWishlist(name,price){

wishlist.push({name,price});

localStorage.setItem("wishlist",JSON.stringify(wishlist));

alert(name+" added to wishlist!");
}const categoryProducts = {

fruits:[
{name:"Apple",price:120,img:"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6"},
{name:"Banana",price:60,img:"https://images.unsplash.com/photo-1574226516831-e1dff420e43e"},
{name:"Orange",price:90,img:"https://images.unsplash.com/photo-1580052614034-c55d20bfee3b"},
{name:"Tomato",price:30,img:"https://images.unsplash.com/photo-1582284540020-8acbe03f4924"},
{name:"Potato",price:40,img:"https://images.unsplash.com/photo-1518977676601-b53f82aba655"}
],

dairy:[
{name:"Milk",price:60,img:"https://images.unsplash.com/photo-1563636619-e9143da7973b"},
{name:"Cheese",price:150,img:"https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d"},
{name:"Butter",price:120,img:"https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d"},
{name:"Yogurt",price:70,img:"https://images.unsplash.com/photo-1580910051074-3eb694886505"}
],

snacks:[
{name:"Potato Chips",price:40,img:"https://images.unsplash.com/photo-1599490659213-e2b9527bd087"},
{name:"Biscuits",price:30,img:"https://images.unsplash.com/photo-1585238342028-4d9d3c07cbb0"},
{name:"Nachos",price:80,img:"https://images.unsplash.com/photo-1625943555419-56a2cb596640"}
],

beverages:[
{name:"Cola",price:45,img:"https://images.unsplash.com/photo-1581636625402-29b2a704ef13"},
{name:"Orange Juice",price:90,img:"https://images.unsplash.com/photo-1554866585-cd94860890b7"},
{name:"Energy Drink",price:110,img:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"}
]

};

function showCategory(category){

const container = document.getElementById("categoryProducts");

container.innerHTML="";

categoryProducts[category].forEach(product=>{

container.innerHTML += `

<div class="product">

<img src="${product.img}">

<h3>${product.name}</h3>

<p class="price">₹${product.price}</p>

<button onclick="addToCart('${product.name}',${product.price})">
Add to Cart
</button>

<button onclick="addToWishlist('${product.name}',${product.price})">
❤️
</button>

</div>

`;

});

}
let products=[];

let items=[
"Apple","Banana","Orange","Tomato","Potato",
"Milk","Bread","Butter","Cheese","Yogurt",
"Biscuits","Chips","Nachos","Chocolate","Juice",
"Cola","Energy Drink","Soap","Shampoo","Toothpaste",
"Detergent","Floor Cleaner","Rice","Wheat","Sugar"
];

for(let i=1;i<=120;i++){

let item=items[i % items.length];

products.push({

name:item+" "+i,

price:Math.floor(Math.random()*200)+20,

img:"https://source.unsplash.com/300x200/?grocery,food"

});

}