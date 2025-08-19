<template>
  <!-- Loader -->
  <div class="loader-container" v-if="loading">
    <div class="loading-spinner"></div>
  </div>

  <!-- Konten -->
  <div class="container" v-else>
    <!-- MEN -->
    <section class="men-section" v-if="isMensClothing">
      <div class="bg-container">
        <img src="../../assets/images/men-blue-background.jpg" alt="" class="bg-img" />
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
              <p class="rating-number">
                {{ productData.rating.rate + "/" + 5 }}
              </p>
              <div class="circles-men" :style="{ '--rating': productData.rating.rate }"></div>
            </div>
          </div>
          <div class="description-container">
            <p class="description">{{ productData.description }}</p>
          </div>
          <p class="price-men">{{ "$" + productData.price }}</p>
          <div class="action-button">
            <button class="buy-button-men">Buy Now</button>
            <button class="next-button-men" @click="getNextProduct">Next Product</button>
          </div>
        </div>
      </div>
    </section>

    <!-- WOMEN -->
    <section class="women-section" v-else-if="isWomensClothing">
      <div class="bg-container">
        <img src="../../assets/images/women-pink-background.jpg" alt="" class="bg-img" />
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
              <p class="rating-number">
                {{ productData.rating.rate + "/" + 5 }}
              </p>
              <div class="circles-women" :style="{ '--rating': productData.rating.rate }"></div>
            </div>
          </div>
          <div class="description-container">
            <p class="description">{{ productData.description }}</p>
          </div>
          <p class="price-women">{{ "$" + productData.price }}</p>
          <div class="action-button">
            <button class="buy-button-women">Buy Now</button>
            <button class="next-button-women" @click="getNextProduct">Next Product</button>
          </div>
        </div>
      </div>
    </section>

    <!-- UNAVAILABLE -->
    <UnavailablePage v-else :getNextProduct="getNextProduct" />
  </div>
</template>

<script>
let currentIndex = 1;
import UnavailablePage from "../pages/UnavailablePage.vue";

export default {
  name: "ProductDisplay",
  data() {
    return {
      productData: null,
      loading: false,
    };
  },

  components: {
    UnavailablePage,
  },

  computed: {
    isMensClothing() {
      return this.productData && this.productData.category === "men's clothing";
    },
    isWomensClothing() {
      return this.productData && this.productData.category === "women's clothing";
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
        this.productData = null;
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

<style>
  @import url("../../assets/styles.css");
</style>
