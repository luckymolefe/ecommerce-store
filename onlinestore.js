// --- LocalStorage: Cart Data ---
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Currency conversion rates
    const rates = { ZAR: 1, USD: 0.062, EUR: 0.054 };

    function displayCart() {
      const cartItemsDiv = document.getElementById("cartItems");
      cartItemsDiv.innerHTML = "";
      let total = 0;

      if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
      } 
      else { //retrieve cart data to display on page
        cart.forEach(item => {
          const div = document.createElement("div");
          div.className = "cart-item";
          div.textContent = `${item.name} - R${item.price} x ${item.quantity}`;
          cartItemsDiv.appendChild(div);
          total += item.price * item.quantity;
        });
      }
    // document.getElementById("totalPrice").textContent = total;

    // Apply currency preference
      const currency = getCookie("currency") || "ZAR";
      const convertedTotal = (total * rates[currency]).toFixed(2);
      document.getElementById("totalPrice").textContent = `${convertedTotal} ${currency}`;

      localStorage.setItem("cart", JSON.stringify(cart));
    }
    
    //add item to cart
    function addToCart(name, price) {
      const existing = cart.find(item => item.name === name);
      if(existing) {
        existing.quantity++; //if item exist, update cart item quantity
      } 
      else { //add new item to cart
        cart.push({ name, price, quantity: 1 });
      }
      displayCart();
    }

    function clearCart() {
      cart = []; //empty cart, remove local storage data
      localStorage.removeItem("cart");
      displayCart();
      // Clear cookies
      document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = "currency=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    }

    // --- SessionStorage: Font Preference ---
    const fontSelect = document.getElementById("fontSelect");
    fontSelect.addEventListener("change", () => {
      const font = fontSelect.value; //on user select prefered font, save data & apply font
      sessionStorage.setItem("fontPreference", font);
      document.body.style.fontFamily = font;
    });

    function applyFontPreference() {
      const font = sessionStorage.getItem("fontPreference");
      if (font) { //set user font preference
        document.body.style.fontFamily = font;
        fontSelect.value = font;
      }
    }

    // --- Cookies: User Login & Preferences ---
    function setUser() {
      const username = document.getElementById("username").value;
      if (username) { //set user cookie value
        document.cookie = `username=${username}; path=/; max-age=31536000`;
        greetUser();
      }
    }

    function getCookie(name) {
      const value = `; ${document.cookie}`; //retrieve/get user cookie data
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop().split(";").shift();
    }

    function greetUser() {
      const user = getCookie("username");
      if (user) { //display username on page greeting
        document.getElementById("greeting").textContent = `Welcome back, ${user}!`;
      }
    }

    // --- Currency Preference ---
    const currencySelect = document.getElementById("currencySelect");
    currencySelect.addEventListener("change", () => {
      const currency = currencySelect.value; //set currency on user select prefered currency
      document.cookie = `currency=${currency}; path=/; max-age=31536000`;
      displayCart();
    });

    // --- Apply Currency Prefrence rate ---
    function applyCurrencyPreference() {
      const currency = getCookie("currency");
      if (currency) { //get cookie data and apply currency value
        currencySelect.value = currency;
      }
    }

    //--- register service worker ---
    if('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./imagecache.js')
            .then(reg => console.log('Service Worker registered successfully', reg.scope))
            .catch(err => console.log('Service worker registration failed: ', err));
        });
    }

    // --- On Page Load ---
    window.onload = () => {
      displayCart();
      applyFontPreference();
      applyCurrencyPreference();
      greetUser();
    };