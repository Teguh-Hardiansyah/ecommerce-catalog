<script>
export default {
  props: {
    getNextProduct: {
      type: Function,
      required: true
    }
  }
}
</script>

<template>
  <section class="unavailable-section">
    <div class="bg-container">
      <img src="../../assets/images/gray-background.jpg" alt="" class="bg-img" />
    </div>
    <div class="unavailable-page">
      <div class="sad-face"></div>
      <p class="unavailable-message">This product is unavailable to show</p>
      <button class="next-button1" @click="getNextProduct">
        Next Product
      </button>
    </div>
  </section>
</template>

<style scoped>
.unavailable-section {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  position: relative;
  padding-top: 10px;
}
.bg-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 70%;
  z-index: 0;
}
.bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.unavailable-page {
  background: white;
  width: 70%;
  height: 80%;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-shadow: 0 3px 10px rgb(0 0 0 / 0.5);
  position: relative;
  z-index: 1;
}
.sad-face {
  width: 120px;
  height: 120px;
  background-image: url("../../assets/images/sad-face.png");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  margin-bottom: 20px;
}
.unavailable-message {
  margin-bottom: 20px;
  font-size: 18px;
}
.next-button1 {
  background-color: white;
  border: 3px solid #1e1e1e;
  color: #3f3f3f;
  width: 50%;
  height: 35px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 800;
}
</style>
