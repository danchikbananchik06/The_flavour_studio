<template>
  <nav class="navbar">
    <div class="logo">The flavour studio</div>
    <ul class="nav-links">
     <li><router-link to="/">Home</router-link></li>
      <li><a href="#about">About Us</a></li>
      <li>
      <router-link to="/order">
          Order
      </router-link>
      </li>
      <li><a href="#menu">Menu</a></li>
      <li><a href="#contact">Contact</a></li>
      <li>
        <router-link to="/reservation">
          Reservation
        </router-link>
      </li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: "Navbar",
  methods: {
    reloadPage() {
      // Reload only if we're already on /reservation
      if (this.$route.path === "/reservation") {
        window.location.reload();
      }
    }
  }
}
</script>

<style scoped>
nav {
  position: relative;
  z-index: 2000;
}


.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background-color: #5b2d0e;
  color: #F3E9DC;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 3rem;
  z-index: 1000;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

.logo {
  font-weight: bold;
  font-size: 1.3rem;
  letter-spacing: 1px;
  color: #F3E9DC;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.nav-links a {
  position: relative;
  color: #F3E9DC;
  text-decoration: none;
  font-weight: 600;
  padding: 0.5rem 0;
  transition: color 0.3s ease;
  background: none !important;   
  outline: none !important;  
  -webkit-tap-highlight-color: transparent; 
  user-select: none;                    
}

.nav-links a:focus-visible {
  outline: 2px solid #ffb84d;
  outline-offset: 2px;
}

.nav-links a::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0%;
  height: 2px;
  background-color: #ffb84d;
  transition: width 0.3s ease;
}

.nav-links a:hover {
  color: #ffb84d;
}

.nav-links a:hover::after {
  width: 100%;
}

.nav-links a:visited,
.nav-links a:active {
  color: #F3E9DC;
  background: none;
}
</style>
