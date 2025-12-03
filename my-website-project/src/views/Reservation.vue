<template>
  <div class="reservation-page">
    <Navbar />

    <section class="reservation-form-section">
      <h2>Make a Reservation</h2>

      <form class="reservation-form" @submit.prevent="submitReservation">
        
        <label for="name">Name</label>
        <input 
          type="text"
          id="name"
          name="name"
          required
          v-model="name"
        />

        <label for="email">Email</label>
        <input 
          type="email"
          id="email"
          name="email"
          required
          v-model="email"
        />

        <label for="phone">Phone</label>
        <input 
          type="tel"
          id="phone"
          name="phone"
          required
          v-model="phone"
        />

        <label for="date">Date</label>
        <input 
          type="date"
          id="date"
          name="date"
          required
          v-model="date"
        />

        <label for="time">Time</label>
        <select 
          id="time"
          name="time"
          required
          v-model="time"
        >
          <option value="" disabled>Select a time</option>
          <option>12:00</option>
          <option>12:30</option>
          <option>13:00</option>
          <option>13:30</option>
          <option>14:00</option>
          <option>14:30</option>
          <option>15:00</option>
          <option>15:30</option>
          <option>16:00</option>
          <option>16:30</option>
          <option>17:00</option>
          <option>17:30</option>
          <option>18:00</option>
          <option>18:30</option>
          <option>19:00</option>
          <option>19:30</option>
          <option>20:00</option>
          <option>20:30</option>
          <option>21:00</option>
        </select>

        <label for="guests">Number of Guests</label>
        <input 
          type="number"
          id="guests"
          name="guests"
          min="1"
          required
          v-model="guests"
        />

        <button type="submit">Reserve Now</button>
      </form>
    </section>

    <Footer />
  </div>
</template>

<script>
import Navbar from "../components/Navbar.vue";
import Footer from "../components/Footer.vue";
import axios from "axios";

export default {
  name: "Reservation",
  components: {
    Navbar,
    Footer
  },

  data() {
    return {
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: ""
    };
  },

  methods: {
    async submitReservation() {
      try {
        await axios.post("http://localhost:3000/api/reserve", {
          name: this.name,
          email: this.email,
          phone: this.phone,
          date: this.date,
          time: this.time + ":00",
          guests: this.guests
        });

        alert("Your reservation was sent successfully!");
      } catch (error) {
        console.error("Reservation error:", error);
        alert("There was an error sending your reservation.");
      }
    }
  }
};
</script>


<style scoped>
.reservation-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #5b2d0e;
  background-image: url('/my-website-project/src/assets/background.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
}

.reservation-form-section {
  position: relative;
  margin: 6rem auto 3rem; /* reduced vertical space */
  flex: 1;
  width: 100%;
  max-width: 600px;
  padding: 1rem; /* smaller padding → shorter form */
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: rgba(243, 233, 220, 0.9);
  border-radius: 15px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
}

.reservation-form-section h2 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.reservation-form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem; 
  width: 100%;
}

.reservation-form label {
  font-weight: bold;
  margin-bottom: 0.1rem;
}

.reservation-form input,
.reservation-form select {
  padding: 0.35rem 0.5rem;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.reservation-form button {
  padding: 0.5rem; 
  background-color: #5b2d0e;
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.reservation-form button:hover {
  background-color: #ffcc66;
}

@media (max-width: 600px) {
  .reservation-form-section {
    padding: 0.8rem; 
    margin: 2rem 1rem;
  }
}
</style>

