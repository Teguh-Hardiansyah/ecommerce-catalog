<template>
  <header class="nav">
    <div class="logo">
      <img src="../assets/images/logo.png" alt="Core Initiative" />
    </div>
    <nav class="nav-center">
      <router-link to="/">Home</router-link>
      <router-link to="/products">Collections</router-link>
    </nav>
    <div class="nav-actions">
      <router-link to="/login" class="btn">Log in</router-link>
    </div>
  </header>
</template>

<style scoped>
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 40px;
  background: #fff;
}
.logo {
  display: flex;
  align-items: center;
}
.logo img {
  width: 75px;
  height: 75px;
}
.nav-center a {
  margin: 0 18px;
  color: #777;
  text-decoration: none;
}
.btn {
  background: #F47B47;
  border-radius: 50px;
  padding: 8px 12px;
  border: 1px solid #eee;
  text-decoration: none;
  color: white;
}
</style>
