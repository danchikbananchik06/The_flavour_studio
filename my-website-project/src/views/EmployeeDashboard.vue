<template>
  <div class="dashboard">
    <EmployeeNav />
    <router-view />
    <header class="dashboard-header">
      <h1>Welcome, Employee!</h1>
    </header>

    <section class="dashboard-content">
      <div class="quick-actions card">
        <h2>Quick Actions</h2>
        <div class="actions">
          <button @click="fetchReservations">Refresh Reservations</button>
        </div>
      </div>

      <div class="recent-orders card">
        <h2>Upcoming Reservations</h2>

        <div v-if="Object.keys(groupedReservations).length === 0" class="empty-message">
          No reservations at the moment.
        </div>

        <div v-for="(resList, date) in groupedReservations" :key="date" class="reservation-day">
          <h3>{{ formatDate(date) }}</h3>
          <div class="table-container">
            <table>
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Guests</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="res in resList" :key="res.id">
                  <td>{{ res.time }}</td>
                  <td>{{ res.name }}</td>
                  <td>{{ res.email }}</td>
                  <td>{{ res.phone }}</td>
                  <td>{{ res.guests }}</td>
                  <td><span :class="['status', res.status || 'pending']">{{ res.status || 'pending' }}</span></td>
                  <td class="actions">
                    <button class="delete-btn" @click="deleteReservation(res.id)">Delete</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import axios from "axios";
import EmployeeNav from "../components/EmployeeNav.vue";

export default {
  components: { EmployeeNav },
  data() {
    return {
      reservations: []
    };
  },
  computed: {
    groupedReservations() {
      return this.reservations.reduce((acc, res) => {
        if (!acc[res.date]) acc[res.date] = [];
        acc[res.date].push(res);
        return acc;
      }, {});
    }
  },
  methods: {
    async fetchReservations() {
      try {
        const res = await axios.get("http://localhost:3000/api/reservations");
        this.reservations = res.data;
      } catch (err) {
        console.error("Error fetching reservations:", err);
      }
    },
    async deleteReservation(id) {
      if (confirm("Are you sure you want to delete this reservation?")) {
        try {
          await axios.delete(`http://localhost:3000/api/reservations/${id}`);
          this.fetchReservations();
        } catch (err) {
          console.error(err);
        }
      }
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
    }
  },
  mounted() {
    this.fetchReservations();
    this.interval = setInterval(this.fetchReservations, 30000);
  },
  beforeUnmount() {
    clearInterval(this.interval);
  }
};
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background-color: #754524;
  color: #F3E9DC;
  padding: 2rem 3rem;
  font-family: 'Arial', sans-serif;
}

.dashboard-header {
  margin-bottom: 2rem;
  text-align: center;
}

.dashboard-header h1 {
  color: #ffb84d;
  font-size: 2rem;
  letter-spacing: 1px;
}

.dashboard-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
}

.card {
  background-color: rgba(91,45,14,0.85);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.25);
}

.quick-actions h2, .recent-orders h2 {
  color: #ffb84d;
  margin-bottom: 1rem;
}

.actions button {
  margin-right: 0.5rem;
  margin-bottom: 0.5rem;
  padding: 0.5rem 0.9rem;
  background-color: #ff4d4d;
  color: white; 
  border: none;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.actions button:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 6px 15px rgba(0,0,0,0.25);
}

.delete-btn {
  background-color: #ff4d4d;
  color: white;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
}

.delete-btn:hover {
  background-color: #e60000;
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 6px 15px rgba(0,0,0,0.25);
}

.recent-orders table {
  width: 100%;
  border-collapse: collapse;
}

.recent-orders th, .recent-orders td {
  border: 1px solid rgba(255,255,255,0.2);
  padding: 0.6rem;
  text-align: left;
}

.reservation-day h3 {
  color: #ffcc70;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}

.empty-message {
  text-align: center;
  font-style: italic;
  color: #ffcc70;
  margin: 1rem 0;
}

.status {
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  font-weight: bold;
  text-transform: capitalize;
}

.status.pending {
  background-color: #ffcc70;
  color: #5b2d0e;
}

.status.accepted {
  background-color: #6bbf59;
  color: #fff;
}

.status.declined {
  background-color: #ff6b6b;
  color: #fff;
}

.table-container {
  overflow-x: auto;
}
</style>
