<template>
  <div class="order-page">
    <Navbar />

    <div v-if="showPopup" class="cart-popup">
      Added to cart!
    </div>

    <div v-if="orderPopup" class="cart-popup">
      {{ orderMessage }}
    </div>

    <div class="order-main">

      <section class="order-filters">
        <input
          type="text"
          placeholder="Search by name..."
          v-model="searchQuery"
        />
        <select v-model="categoryFilter">
          <option value="">All</option>
          <option value="food">Food</option>
          <option value="drinks">Drinks</option>
        </select>
      </section>

      <section
        v-for="section in filteredSections"
        :key="section.name"
        class="category-section"
      >
        <h2>{{ section.name }}</h2>

        <div class="dish-list">
          <div
            v-for="dish in section.items"
            :key="dish.name"
            class="dish-item"
          >
            <img :src="dish.image" :alt="dish.name" class="dish-image" />

            <div class="dish-info">
              <h3>{{ dish.name }} — {{ dish.price }}€</h3>

              <div v-if="dish.extras.length" class="dish-extras">
                <label v-for="extra in dish.extras" :key="extra">
                  <input
                    type="checkbox"
                    :value="extra"
                    v-model="dish.selectedExtras"
                  />
                  {{ extra }} (+1€)
                </label>
              </div>

              <button @click="addToCart(dish)">Add to Cart</button>
            </div>
          </div>
        </div>
      </section>

    </div>

    <div class="cart-icon" @click="cartOpen = true">
      🛒 ({{ cart.length }})
    </div>

        <div v-if="cartOpen" class="cart-overlay" @click.self="cartOpen = false">
        <div class="cart-content">
            <button class="close-cart" @click="cartOpen = false">X</button>

            <h2>Your Cart</h2>

            <ul>
            <li v-for="(item, index) in cart" :key="index">
                <div class="cart-row">
                <span>
                    {{ item.name }} — €{{ item.totalPrice }}
                    <span v-if="item.selectedExtras.length">
                    (+ {{ item.selectedExtras.join(', ') }})
                    </span>
                </span>

                <button class="remove-btn" @click="removeFromCart(index)">
                    Remove
                </button>
                </div>
            </li>
            </ul>

            <h2 style="margin-top: 1rem; color: #794D34;">
            Cart Total: {{ cartTotal }}€
            </h2>

            <div v-if="cart.length && !checkoutStep" style="margin-top: 1rem;">
            <button class="checkout-btn" @click="checkoutStep = true">
                Proceed to Checkout
            </button>
            </div>

            <div v-if="checkoutStep" class="checkout-form">
            <h3>Enter your details</h3>
            <input v-model="orderForm.email" type="email" placeholder="Email" />
            <input v-model="orderForm.phone" type="tel" placeholder="Phone number" />
            <input v-model="orderForm.address" type="text" placeholder="Address" />

            <div class="map-wrapper" style="position: relative; z-index: 1; margin: 1rem 0;">
                <l-map
                style="height: 300px; width: 100%;"
                :zoom="13"
                :center="[orderForm.lat || 51.4416, orderForm.lng || 5.4697]"
                @click="setLocation"
                >
                <l-tile-layer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <l-marker
                    v-if="orderForm.lat && orderForm.lng"
                    :lat-lng="[orderForm.lat, orderForm.lng]"
                />
                </l-map>
            </div>

            <button
                @click="placeOrder"
                :disabled="!isFormComplete"
                class="order-now-btn"
            >
                Order Now
            </button>
            </div>
        </div>
        </div>


    <Footer />
  </div>
</template>


<script>
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import { LMap, LTileLayer, LMarker } from "@vue-leaflet/vue-leaflet";
import "leaflet/dist/leaflet.css";

import bruschettaImg from '../assets/order/Bruscetta.png';
import calmariImg from '../assets/order/Calmari.png';
import lasagnaImg from '../assets/order/Lasagna.png';
import pastaImg from '../assets/order/Pasta.png';
import pizzaImg from '../assets/order/Pizza.png';
import risottoImg from '../assets/order/Risotto.png';
import saladImg from '../assets/order/Salad.png';
import baroloImg from '../assets/order/Barolo.png';
import chiantiImg from '../assets/order/Cianti.png';
import espressoImg from '../assets/order/Espresso.png';
import lemonadeImg from '../assets/order/Lemonade.png';
import nerImg from '../assets/order/Ner.png';
import panaImg from '../assets/order/Pana.png';
import pinotImg from '../assets/order/Pinot.png';
import proseccoImg from '../assets/order/Prosecco.png';
import sodadImg from '../assets/order/Soda.png';
import tiramisuImg from '../assets/order/Tiramisu.png';
import waterImg from '../assets/order/Water.png';
import potatoesImg from '../assets/order/Potatoes.png';
import spinachImg from '../assets/order/Spinach.png';
import cappucinoImg from '../assets/order/Cappucino.png';

export default {
  name: "Order",
  components: { Navbar, Footer, LMap, LTileLayer, LMarker },

  data() {
    return {
      searchQuery: "",
      categoryFilter: "",
      cartOpen: false,
      cart: [],
      showPopup: false,
      checkoutStep: false,
      orderForm: {
        email: "",
        phone: "",
        address: "",
        lat: null,
        lng: null
      },
      orderPopup: false,
      orderMessage: "",
      sections: [
        {
          name: "Antipasti",
          type: "food",
          items: [
            { name: "Bruschetta al Pomodoro", price: 9, image: bruschettaImg, extras: ["Extra cheese", "Extra tomato"], selectedExtras: [] },
            { name: "Calmari Fritti", price: 14, image: calmariImg, extras: [], selectedExtras: [] },
            { name: "Caprese Salad", price: 11, image: saladImg, extras: ["Extra Sauce"], selectedExtras: [] }
          ]
        },
        {
          name: "Primi",
          type: "food",
          items: [
            { name: "Spaghetti Carbonara", price: 15, image: pastaImg, extras: ["Extra cheese"], selectedExtras: [] },
            { name: "Lasagna alla Bolognese", price: 16, image: lasagnaImg, extras: ["Extra cheese"], selectedExtras: [] },
            { name: "Risotto ai Fungi", price: 17, image: risottoImg, extras: ["Extra cheese", "Extra mushrooms"], selectedExtras: [] },
            { name: "Margherita Pizza", price: 13, image: pizzaImg, extras: ["Extra cheese"], selectedExtras: [] }
          ]
        },
        {
          name: "Contorni",
          type: "food",
          items: [
            { name: "Garlic Rosemary Potatoes", price: 6, image: potatoesImg, extras: ["Extra garlic"], selectedExtras: [] },
            { name: "Sautéed Spinach with Garlic", price: 6, image: spinachImg, extras: ["Extra garlic"], selectedExtras: [] }
          ]
        },
        {
          name: "Dolci",
          type: "food",
          items: [
            { name: "Tiramisu", price: 7, image: tiramisuImg, extras: [], selectedExtras: [] },
            { name: "Panna Cotta ai Limoncello", price: 7, image: panaImg, extras: [], selectedExtras: [] }
          ]
        },
        {
          name: "Vini",
          type: "drinks",
          items: [
            { name: "Chianti Classico", price: 25, image: chiantiImg, extras: [], selectedExtras: [] },
            { name: "Barolo", price: 30, image: baroloImg, extras: [], selectedExtras: [] },
            { name: "Pinot Grigio", price: 32, image: pinotImg, extras: [], selectedExtras: [] },
            { name: "Prosecco", price: 28, image: proseccoImg, extras: [], selectedExtras: [] },
            { name: "Nero d'Avola", price: 34, image: nerImg, extras: [], selectedExtras: [] }
          ]
        },
        {
          name: "Non-alcoholic",
          type: "drinks",
          items: [
            { name: "San Pellegrino Sparkling Water", price: 4, image: waterImg, extras: [], selectedExtras: [] },
            { name: "Cappuccino", price: 4, image: cappucinoImg, extras: [], selectedExtras: [] },
            { name: "Espresso", price: 3, image: espressoImg, extras: [], selectedExtras: [] },
            { name: "Italian Soda", price: 5, image: sodadImg, extras: [], selectedExtras: [] },
            { name: "Fresh Lemonade", price: 5, image: lemonadeImg, extras: [], selectedExtras: [] }
          ]
        },
      ]
    };
  },

  computed: {
    filteredSections() {
      return this.sections
        .filter(s => !this.categoryFilter || s.type === this.categoryFilter)
        .map(section => ({
          ...section,
          items: section.items.filter(d =>
            d.name.toLowerCase().includes(this.searchQuery.toLowerCase())
          )
        }));
    },
    cartTotal() {
      return this.cart.reduce((sum, item) => sum + item.totalPrice, 0);
    },
    isFormComplete() {
      return this.orderForm.email && this.orderForm.phone && this.orderForm.address;
    }
  },

  methods: {
    addToCart(dish) {
      const basePrice = dish.price;
      const extrasPrice = dish.selectedExtras.length * 1;
      this.cart.push({
        name: dish.name,
        selectedExtras: [...dish.selectedExtras],
        basePrice,
        extrasPrice,
        totalPrice: basePrice + extrasPrice
      });

      this.showPopup = true;
      setTimeout(() => (this.showPopup = false), 2000);
    },

    removeFromCart(index) {
      this.cart.splice(index, 1);
    },

    setLocation(e) {
      const { lat, lng } = e.latlng;
      this.orderForm.lat = lat;
      this.orderForm.lng = lng;

      fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.display_name) {
            this.orderForm.address = data.display_name;
          }
        });
    },

    async placeOrder() {
        if (!this.isFormComplete) return;

        const orderData = {
            email: this.orderForm.email,
            phone: this.orderForm.phone,
            address: this.orderForm.address,
            lat: this.orderForm.lat,
            lng: this.orderForm.lng,
            cart: this.cart,
            total_price: this.cartTotal
        };

        try {
            const res = await fetch("http://localhost:3000/api/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(orderData)
            });

            const data = await res.json();

            // Show popup
            this.orderMessage = data.message || "Your order has been sent!";
            this.orderPopup = true;

            // Clear forms
            this.cart = [];
            this.checkoutStep = false;
            this.orderForm = { email: "", phone: "", address: "", lat: null, lng: null };

            setTimeout(() => {
            this.orderPopup = false;
            this.$router.push("/");
            }, 5000);

        } catch (err) {
            console.error("Order send error:", err);
            this.orderMessage = "Failed to send order.";
            this.orderPopup = true;
        }
        }

  }
};
</script>

<style scoped>

.order-page {
  position: relative;
  min-height: 100vh;
  background: #f9f3eb;
}

.order-main {
  padding-top: 100px;
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: #F8B259;
}

.order-filters {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 1rem 2rem;
  flex-wrap: wrap;
  text-color: #794D34;
}

.order-filters input,
.order-filters select {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 1rem;
  background-color: #F3E9DC;
}

.order-filters input {
  width: 600px;
}

.category-section {
  padding: 2rem;
}

.dish-list {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
}

.dish-item {
  display: flex;
  background: #F3E9DC;
  padding: 1rem;
  border-radius: 10px;
  width: 100%;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.dish-image {
  width: 200px;
  height: 200px;
  object-fit: cover;
  margin-right: 1rem;
  border-radius: 8px;
}

.dish-info h3 {
  margin: 0 0 0.5rem 0;
  color: #794D34;
}

.dish-extras label {
  display: block;
  font-size: 0.9rem;
  margin-bottom: 0.2rem;
  color: #794D34;
}

.dish-info button {
  margin-top: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  background: #5b2d0e;
  color: #fff;
  border: none;
  cursor: pointer;
}

.dish-info button:hover {
  background: #ffb84d;
  color: #5b2d0e;
}

.cart-icon {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #C75D2C;
  color: #fff;
  padding: 1.5rem;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.7rem;
  transition: transform 0.25s ease, background-color 0.25s ease;
}

.cart-icon:hover {
  transform: scale(1.15);
  background-color: #D96F32;
}

.cart-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.cart-content {
  background: #F3E9DC;
  padding: 2rem;
  border-radius: 12px;
  width: 400px;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
}

.close-cart {
  position: absolute;
  top: 10px;
  right: 10px;
  background: transparent;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
}

.category-section h2,
li,
h2 {
  color: #794D34;
}

.cart-popup {
  position: fixed;
  bottom: 100px;
  left: 50%;
  transform: translateX(-50%);
  background: #5b2d0e;
  color: #fff;
  padding: 0.8rem 1.5rem;
  border-radius: 10px;
  font-size: 1.1rem;
  box-shadow: 0 4px 10px rgba(0,0,0,0.25);
  z-index: 1000;
  opacity: 1;
  animation: fadePopup 2s ease forwards;
}

@keyframes fadePopup {
  0% { opacity: 0; transform: translateX(-50%) translateY(10px); }
  10% { opacity: 1; transform: translateX(-50%) translateY(0); }
  80% { opacity: 1; }
  100% { opacity: 0; transform: translateX(-50%) translateY(10px); }
}

.cart-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: .5rem;
}

.remove-btn {
  background: #c0392b;
  color: white;
  border: none;
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
}

.remove-btn:hover {
  background: #e74c3c;
}

.cart-total {
  margin-top: 1rem;
  text-align: right;
  color: #794D34;
}

/* Checkout buttons */
.checkout-btn,
.order-now-btn {
  padding: 0.8rem 1.2rem;
  background-color: #5b2d0e;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.checkout-btn:hover,
.order-now-btn:hover {
  background-color: #ffb84d;
  color: #5b2d0e;
}

.checkout-form input {
  display: block;
  margin-bottom: 0.5rem;
  width: 100%;
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
}

.leaflet-container {
  pointer-events: auto !important;
}

.cart-content {
  position: relative;
  z-index: 1001; /* higher than the map */
  pointer-events: auto;
}

.close-cart {
  z-index: 2000; /* top-most so it’s clickable */
}

</style>
