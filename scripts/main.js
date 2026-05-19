$(document).ready(function(){

    $('.slider1').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        arrows: false,
        dots: false,
        infinite: true,

        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3
                }
            },

            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2
                }
            },

            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 1
                }
            }
        ]
    });

});

$(document).ready(function(){
    $('.slider2').slick({
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        placeholder: 'Loading...' // بيمسك الكارت يثبته لحد ما يحمل
    });
});

const products = [
  {
    id: 1,
    name: "Classic Beef Burger",
    price: 120,
    quantity: 1,
    category: "Burgers",
    image: "../products/01.jpg"
  },
  {
    id: 2,
    name: "Cheesy Mushroom Burger",
    price: 145,
    quantity: 1,
    category: "Burgers",
    image: "../products/02.jpg"
  },
  {
    id: 3,
    name: "Crispy Chicken Burger",
    price: 135,
    quantity: 1,
    category: "Burgers",
    image: "../products/03.jpg"
  },
  {
    id: 4,
    name: "Margherita Pizza",
    price: 110,
    quantity: 1,
    category: "Pizza",
    image: "../products/04.jpg"
  },
  {
    id: 5,
    name: "Super Supreme Pizza",
    price: 165,
    quantity: 1,
    category: "Pizza",
    image: "../products/05.jpg"
  },
  {
    id: 6,
    name: "BBQ Chicken Pizza",
    price: 150,
    quantity: 1,
    category: "Pizza",
    image: "../products/06.jpg"
  },
  {
    id: 7,
    name: "Alfredo Pasta with Chicken",
    price: 130,
    quantity: 1,
    category: "Pasta",
    image: "../products/07.jpg"
  },
  {
    id: 8,
    name: "Negresco Pasta",
    price: 140,
    quantity: 1,
    category: "Pasta",
    image: "../products/02.jpg"
  },
  {
    id: 9,
    name: "Crispy Chicken Strips",
    price: 95,
    quantity: 1,
    category: "Appetizers",
    image: "../products/08.jpg"
  },
  {
    id: 10,
    name: "Mozzarella Sticks",
    price: 80,
    quantity: 1,
    category: "Appetizers",
    image: "../images/09.jpg"
  },
  {
    id: 11,
    name: "Caesar Salad with Chicken",
    price: 100,
    quantity: 1,
    category: "Salads",
    image: "../images/10.jpg"
  },
  {
    id: 12,
    name: "Chocolate Lava Cake",
    price: 75,
    quantity: 1,
    category: "Desserts",
    image: "../images/11.jpg"
  },
  {
    id: 13,
    name: "Fudge Brownie with Ice Cream",
    price: 65,
    quantity: 1,
    category: "Desserts",
    image: "../images/12.jpg"
  },
  {
    id: 14,
    name: "Fresh Strawberry Mojito",
    price: 55,
    quantity: 1,
    category: "Drinks",
    image: "../images/13.jpg"
  },
  {
    id: 15,
    name: "Iced Caramel Latte",
    price: 60,
    quantity: 1,
    category: "Drinks",
    image: "../images/14.jpg"
  },

  {
    id: 16,
    name: "Mango & Passion Fruit Smoothie",
    price: 50,
    quantity: 1,
    category: "Drinks",
    image: "../images/15.jpg"
  },
  {
    id: 17,
    name: "Classic Milkshake Vanilla",
    price: 45,
    quantity: 1,
    category: "Drinks",
    image: "../images/16.jpg"
  },
  {
    id: 18,
    name: "Fresh Orange Juice",
    price: 35,
    quantity: 1,
    category: "Drinks",
    image: "../images/17.jpg"
  },
  {
    id: 19,
    name: "Hot Chocolate with Marshmallows",
    price: 45,
    quantity: 1,
    category: "Drinks",
    image: "../images/18.jpg"
  },
  {
    id: 20,
    name: "Soft Drink (Cola / Sprite)",
    price: 25,
    quantity: 1,
    category: "Drinks",
    image: "../images/19.jpg"
  }
];




let toUp = document.querySelector('.toUp')
let openMenu = document.querySelector('.openMenu')
let closeMenu = document.querySelector('.closeNav')
let mobileMenu = document.querySelector('.mobile-menu')
let shadow = document.querySelector('.shadow')
let closeCart = document.querySelector('.closeCart')
let cart = document.querySelector('.cart')
let openCart = document.querySelector('.cartIcon')
let cartItems

let x = localStorage.getItem('cartItems')
if(x == null){
    cartItems = []
}else{
    cartItems = JSON.parse(x)
}

document.addEventListener("DOMContentLoaded" , function(){
    let item = ``
    products.forEach(function(val){
        item += `
         <div class="card">
            <div class="topCarrd">
                <img src="${val.image}" alt="">
                <div class="btnss">
                    <div>
                        <i class="fa-regular fa-heart"></i>
                    </div>
                    <div onclick="addToCard(${val.id})">
                        <i class="fa-solid fa-cart-shopping"></i>
                    </div>
                </div>
            </div>
            <b> ${val.category} </b>
            <p> ${val.name} </p>
            <div class="stars">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
            </div>
        </div>
        
        `
    })
    setTimeout(() => {
        // document.querySelector('.products').innerHTML = item
    } , 1000);
})


function addToCard( i ){
    let pro = products[i - 1]
    let finded = cartItems.find(function(val){
        return val.id == pro.id
    })
    if( finded ){
        finded.quantity++
    }else{
        pro.quantity = 1
    }
    cartItems.push(pro)
    displayCart( pro)
    sucsessAdd( pro )
}


function displayCart( pro ){
    let item = cartItems.map(function( val , index ){
        return `
        <div class="item">
            <div class="image">
                <img src="${val.image}" alt="">
            </div>
            <div class="name">
                <p> ${val.name}   </p>
                <span> $${val.price} </span>
            </div>
            <div class="increment">
                <i onclick = increment(${ index })  class="fa-solid fa-plus"></i>
                <span> ${val.quantity} </span>
                <i onclick = decrement(${ index }) class="fa-solid fa-minus"></i>
            </div>
            <div onclick = deleteItem(${ index }) class="delete">
                <i class="fa-regular fa-trash-can"></i>
            </div>
        </div>
        
        `
    }).join(' ')
    if( cartItems.length > 0){
        document.querySelector('.cart .continer').innerHTML = item
    }else{
        document.querySelector('.cart .continer').innerHTML = '<h4 styele="text-align: center;"> Your Cart is Empty </h4>'
    }

    let totall = cartItems.reduce(function(acc , val){
        return acc + val.price
    } , 0)  

    document.querySelector('.total span').innerHTML = '$' + totall.toFixed(2)

    let amount = cartItems.reduce(function(acc , val){
        return acc + val.quantity
    } , 0)

    document.querySelector('.amount').innerHTML = amount

    localStorage.setItem('cartItems' , JSON.stringify(cartItems))
}   



function deleteItem(index) {
    let x = confirm('Are You Sure ?');
    if (x) {
        cartItems.splice(index, 1);
        
        displayCart();
    }
}
displayCart()

function sucsessAdd(product) {

    let box = document.createElement('div');
    box.className = 'sucssesAdd';

    // image
    let image = document.createElement('div');
    image.className = 'image';

    let i = document.createElement('i');
    i.className = 'fa-solid fa-check';

    image.appendChild(i);

    // text
    let text = document.createElement('b');

    text.innerHTML = `
        Item Added To Cart <br>
        <span>(${product.name})</span>
    `;

    // buttons
    let btnss = document.createElement('div');
    btnss.className = 'btnss';

    btnss.innerHTML = `
        <button class="closeBtn">Close</button>
        <button class="goCart">Go To Cart</button>
    `;

    // append
    box.appendChild(image);
    box.appendChild(text);
    box.appendChild(btnss);

    document.body.appendChild(box);

    // animation
    setTimeout(() => {
        box.style.transform = `translate(-50%, -50%) scale(1)`;
        shadow.classList.add('open');
    }, 100);

    // close button
    box.querySelector('.closeBtn').onclick = () => {
        box.remove();
        shadow.classList.remove('open');
    };

    // go to cart
    box.querySelector('.goCart').onclick = () => {
        document.querySelector('.cart').classList.add('open');
        box.remove();
    };

    shadow.onclick = () => {
        box.remove();
        shadow.classList.remove('open');
        document.querySelector('.cart').classList.remove('open');
        // dropMenu.classList.remove('open')
    };
}

openCart.addEventListener('click' , function () {
    cart.classList.add('open')
    shadow.classList.add('open')
})
closeCart.addEventListener('click' , function () {
    cart.classList.remove('open')
    shadow.classList.remove('open')
})

function increment(i){
    cartItems[i].quantity++
    displayCart()
}
function decrement(i){
    if(cartItems[i].quantity > 1){
        cartItems[i].quantity--
        displayCart()
    }else{
        deleteItem(i)
    }
}

openMenu.addEventListener("click" , function () {
    mobileMenu.classList.add('open')
    shadow.classList.add('open')
    openMenu.classList.add('open')
})
closeMenu.addEventListener("click" , function () {
    mobileMenu.classList.remove('open')
    shadow.classList.remove('open')
})

shadow.addEventListener('click' , function () {
    mobileMenu.classList.remove('open')
    shadow.classList.remove('open')
    cart.classList.remove('open')
})





toUp.addEventListener('click' , function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
})

window.addEventListener("scroll" , function () {
    if( this.scrollY >= 700){
        toUp.style.bottom = '30px'
        toUp.style.opacity = '1'
    }else{
        toUp.style.bottom = '102%'
        toUp.style.opacity = '0'
    }
})

window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(function() {
            preloader.classList.add('fade-out');
        }, 1000)
    }
});