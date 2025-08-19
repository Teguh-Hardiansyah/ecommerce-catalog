<template>
  <div class="skeleton">
    <div class="img"></div>
    <div class="lines">
      <div class="line short"></div>
      <div class="line"></div>
      <div class="line"></div>
    </div>
  </div>
</template>

<style scoped>
.skeleton {
  display: flex;
  gap: 20px;
  background: white;
  padding: 20px;
  border-radius: 10px;
  width: 100%;
  max-width: 800px;
}
.img {
  width: 280px;
  height: 300px;
  background: linear-gradient(90deg, #eee, #f5f5f5, #eee);
  background-size: 200% 100%;
  animation: sh 1.2s infinite;
  border-radius: 8px;
}
.lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.line {
  height: 14px;
  background: linear-gradient(90deg, #eee, #f5f5f5, #eee);
  margin-bottom: 12px;
  border-radius: 6px;
  background-size: 200% 100%;
  animation: sh 1.2s infinite;
}
.line.short {
  width: 50%;
}
@keyframes sh {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
</style>
