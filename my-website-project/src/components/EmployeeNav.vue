<template>
  <nav class="employee-nav">
    <ul>
      <li :class="{ active: isActive('/employee/reservations') }">
        <router-link to="/employee/reservations">Reservations</router-link>
      </li>

      <li :class="{ active: isActive('/employee/orders') }">
        <router-link to="/employee/orders">Orders</router-link>
      </li>

      <li class="logout" @click="logout">Logout</li>
    </ul>
  </nav>
</template>

<script>
export default {
  methods: {
    isActive(path) {
      return this.$route.path === path
    },
    logout() {
      localStorage.removeItem("admin-auth");
      this.$router.push("/admin");
    }
  }
}
</script>

<style scoped>
.employee-nav {
  background: #5b2d0e;
  padding: 1rem 2rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
}

.employee-nav ul {
  display: flex;
  gap: 2rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.employee-nav a {
  color: #F3E9DC;
  text-decoration: none;
  font-weight: bold;
}

.active a {
  color: #ffcc70;
  border-bottom: 2px solid #ffcc70;
}

.logout {
  margin-left: auto;
  cursor: pointer;
  color: #ff6b6b;
  font-weight: bold;
}

.logout:hover {
  color: #ff4c4c;
}
</style>
