<template>
  <div class="product-page">
    <!-- Loader -->
    <div class="loader-container" v-if="loading">
      <div class="loading-spinner"></div>
    </div>

    <!-- Product Content -->
    <div v-else>
      <!-- Men's Clothing -->
      <section class="men-section" v-if="isMensClothing">
        <div class="bg-container">
          <img src="@/assets/men-blue-background.jpg" alt="" class="bg-img" />
        </div>
        <div class="product">
          <div class="product-picture">
            <img :src="productData.image" alt="" class="product-preview" />
          </div>
          <div class="product-detail">
            <h2 class="product-name-men">{{ productData.title }}</h2>
            <div class="category-rating">
              <p class="category">{{ productData.category }}</p>
              <div class="rating">
                <p class="rating-number">{{ productData.rating.rate }}/5</p>
                <div class="circles-men" :style="{ '--rating': productData.rating.rate }"></div>
              </div>
            </div>
            <div class="description-container">
              <p class="description">{{ productData.description }}</p>
            </div>
            <p class="price-men">${{ productData.price }}</p>
            <div class="action-button">
              <button class="buy-button-men">Buy Now</button>
              <button class="next-button-men" @click="getNextProduct">Next Product</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Women's Clothing -->
      <section class="women-section" v-else-if="isWomensClothing">
        <div class="bg-container">
          <img src="@/assets/images/women-pink-background.jpg" alt="" class="bg-img" />
        </div>
        <div class="product">
          <div class="product-picture">
            <img :src="productData.image" alt="" class="product-preview" />
          </div>
          <div class="product-detail">
            <h2 class="product-name-women">{{ productData.title }}</h2>
            <div class="category-rating">
              <p class="category">{{ productData.category }}</p>
              <div class="rating">
                <p class="rating-number">{{ productData.rating.rate }}/5</p>
                <div class="circles-women" :style="{ '--rating': productData.rating.rate }"></div>
              </div>
            </div>
            <div class="description-container">
              <p class="description">{{ productData.description }}</p>
            </div>
            <p class="price-women">${{ productData.price }}</p>
            <div class="action-button">
              <button class="buy-button-women">Buy Now</button>
              <button class="next-button-women" @click="getNextProduct">Next Product</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Unavailable -->
      <section class="unavailable-section" v-else>
        <div class="bg-container">
          <img src="@/assets/images/gray-background.jpg" alt="" class="bg-img" />
        </div>
        <div class="unavailable-page">
          <p class="unavailable-message">This product is unavailable to show</p>
          <button class="next-button1" @click="getNextProduct">Next Product</button>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
let currentIndex = 1;

export default {
  name: "ProductPage",
  data() {
    return {
      productData: null,
      loading: false,
    };
  },
  computed: {
    isMensClothing() {
      return this.productData?.category === "men's clothing";
    },
    isWomensClothing() {
      return this.productData?.category === "women's clothing";
    },
  },
  mounted() {
    this.fetchProductData();
  },
  methods: {
    async fetchProductData() {
      try {
        this.loading = true;
        const response = await fetch(`https://fakestoreapi.com/products/${currentIndex}`);
        this.productData = await response.json();
      } catch (error) {
        console.error("Error fetching product data:", error);
      } finally {
        this.loading = false;
      }
    },
    getNextProduct() {
      currentIndex = (currentIndex % 20) + 1;
      this.fetchProductData();
    },
  },
};
</script>

<style scoped>
.product-page {
  padding-top: 80px; /* Biar tidak nutup navbar */
}

section {
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.bg-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 71%;
  z-index: 0;
}

.bg-img {
  width: 100%;
  height: 100%;
}

.product,
.unavailable-page {
  z-index: 1;
  background: white;
  border-radius: 10px;
  padding: 20px;
}

.loader-container {
  height: calc(100vh - 80px);
}
</style>
