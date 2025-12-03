<template>
  <div class="employee-orders">
    <EmployeeNav />

    <header class="page-header">
      <h1>THE FLAVOUR STUDIO — UPCOMING ORDERS</h1>
    </header>

    <section class="dashboard-content">
      <div class="recent-orders card">
        <h2>Upcoming Orders</h2>

        <div v-if="orders.length === 0" class="empty-message">
          No upcoming orders.
        </div>

        <div v-else class="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Total</th>
                <th>Items</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in orders" :key="order.id">
                <td>{{ order.id }}</td>
                <td>{{ order.email }}</td>
                <td>{{ order.phone }}</td>
                <td>{{ order.address }}</td>
                <td>€{{ order.total_price }}</td>
                <td>
                  <ul>
                  <li v-for="item in order.items" :key="item.name">
                    {{ item.name }}
                    <span v-if="item.selectedExtras?.length">(+ {{ item.selectedExtras.join(', ') }})</span>
                  </li>
                  </ul>
                </td>
                <td>
                  <button @click="markDone(order.id)" class="done-btn">Done</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import axios from "axios";
import EmployeeNav from "../components/EmployeeNav.vue";

export default {
  name: "EmployeeOrders",
  components: { EmployeeNav },
  data() {
    return {
      orders: []
    };
  },
  methods: {
    async fetchOrders() {
      try {
        const res = await axios.get("http://localhost:3000/api/orders");
        this.orders = res.data;
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    },
    async markDone(id) {
      if (!confirm("Mark this order as done?")) return;
      try {
        await axios.delete(`http://localhost:3000/api/orders/${id}`);
        this.orders = this.orders.filter(order => order.id !== id);
      } catch (err) {
        console.error("Error deleting order:", err);
      }
    }
  },
  mounted() {
    this.fetchOrders();
    this.interval = setInterval(this.fetchOrders, 30000); // refresh every 30s
  },
  beforeUnmount() {
    clearInterval(this.interval);
  }
};
</script>

<style scoped>
.employee-orders {
  min-height: 100vh;
  background-color: #754524;
  color: #F3E9DC;
  padding: 2rem 3rem;
  font-family: 'Arial', sans-serif;
}

.page-header {
  text-align: center;
  margin-bottom: 2rem;
}

.page-header h1 {
  color: #ffb84d;
  font-size: 2rem;
  letter-spacing: 1px;
}

.dashboard-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.card {
  background-color: rgba(91,45,14,0.85);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.25);
}

.table-container {
  overflow-x: auto;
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

.recent-orders th {
  color: #ffcc70;
}

.done-btn {
  background: linear-gradient(135deg, #28a745, #3bd85c);
  color: white;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
}

.done-btn:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 6px 15px rgba(0,0,0,0.25);
}

.empty-message {
  text-align: center;
  font-style: italic;
  color: #ffcc70;
  margin: 1rem 0;
}

ul {
  padding-left: 18px;
  margin: 0;
}
</style>
