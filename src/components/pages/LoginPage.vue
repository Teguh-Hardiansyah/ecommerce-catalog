<template>
  <div class="login-page">
    <div class="left-brand">
      <div class="brand-mark">
        <img src="../../assets/images/logo.png" alt="Core Intiative" />
      </div>
      <p class="tag">HIGH QUALITY LOW PRICE</p>
    </div>
    <div class="login-card">
      <h3>Log in</h3>
      <input placeholder="Username" v-model="username" />
      <input type="password" placeholder="Password" v-model="password" />
      <button @click="doLogin">LOG IN</button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return { username: '', password: '' }
  },
  methods: {
    doLogin() {
      // dummy login
      this.$router.push('/')
    },
  },
}
</script>

<style scoped>
.login-page {
  display: flex;
  min-height: 70vh;
}
.left-brand {
  flex: 1;
  background: #e07a4f;
  color: #fff;
  padding: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.brand-mark {
  font-size: 6rem;
  font-weight: 700;
}

.left-brand img {
  width: 200px;
  height: 200px;

}
.login-card {
  width: 420px;
  background: #e9e9e9;
  padding: 32px;
  border-radius: 8px;
  margin: 40px;
}

.login-card h3 {
  text-align: center;
  margin-bottom: 24px;
  color: #d98a5b;
}
.login-card input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 2px solid #d98a5b;
}
.login-card button {
  background: #f47b47;
  color: #fff;
  padding: 12px;
  border: none;
  width: 100%;
  margin-top: 12px;
}
</style>
