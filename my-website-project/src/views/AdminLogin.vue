<template>
  <div class="admin-login">
    <header class="login-header">
      <h1>THE FLAVOUR STUDIO EMPLOYEE</h1>
    </header>

    <div class="login-container">
      <form @submit.prevent="login" class="login-form">
        <h2>Employee Login</h2>
        <input v-model="username" type="text" placeholder="Username" required />
        <input v-model="password" type="password" placeholder="Password" required />
        <button type="submit" class="btn-primary">Login</button>
        <p v-if="error" class="error">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: '',
      error: ''
    }
  },
  methods: {
    login() {
      const presetUsername = 'employee1'
      const presetPassword = 'secret123'

      if (this.username === presetUsername && this.password === presetPassword) {
        localStorage.setItem('admin-auth', 'true')
        this.$router.push('/employee/reservations')
      } else {
        this.error = 'Invalid credentials'
      }
    }
  }
}
</script>

<style scoped>
.admin-login {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: url('/my-website-project/src/assets/hero-cook.jpg') center/cover no-repeat;
  position: relative;
  color: #F3E9DC;
}

.admin-login::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(11,10,9,0.65);
  z-index: 0;
}

.login-header {
  position: relative;
  z-index: 1;
  text-align: center;
  margin-bottom: 2rem;
}

.login-header h1 {
  font-size: 2.5rem;
  letter-spacing: 1px;
  color: #ffb84d;
}

.login-container {
  position: relative;
  z-index: 1;
  background-color: rgba(91,45,14,0.85);
  padding: 3rem 2rem;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.4);
  width: 100%;
  max-width: 400px;
}

.login-form h2 {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #F3E9DC;
}

.login-form input {
  width: 100%;
  padding: 0.8rem;
  margin-bottom: 1rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
}

.login-form .btn-primary {
  width: 100%;
  background: linear-gradient(135deg, #ffb84d, #ffcc70);
  color: #5b2d0e;
  padding: 0.9rem;
  font-weight: bold;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 6px 15px rgba(0,0,0,0.25);
  transition: all 0.35s ease;
  font-size: 1.1rem;
}

.login-form .btn-primary:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 12px 25px rgba(0,0,0,0.3);
}

.error {
  color: #ff6b6b;
  text-align: center;
  margin-top: 1rem;
}
</style>
