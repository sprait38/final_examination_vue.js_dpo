<template>
  <li class="catalog__item">
    <router-link class="catalog__pic" :to="{ name: 'product', params: { id } }">
      <img :src="activeImage" :alt="title">
    </router-link>

    <h3 class="catalog__title">
      <router-link :to="{ name: 'product', params: { id } }">
        {{ title }}
      </router-link>
    </h3>

    <span class="catalog__price">
      {{ price }} ₽
    </span>

    <ul class="colors colors--black">
      <li class="colors__item" v-for="color in colors" :key="color.id">
        <label class="colors__label" @click.prevent="changeImg(color.id)">
          <input class="colors__radio sr-only" type="radio" :name="'color-' + id" :value="color.color.code" :checked="color.id === activeImgId">
          <span class="colors__value" :style="{ 'background-color': color.color.code }">
          </span>
        </label>
      </li>
    </ul>
  </li>
</template>

<script>
const FALLBACK_IMAGE = 'img/product-square-1.jpg';

export default {
  props: {
    id: [Number, String],
    title: String,
    price: Number,
    colors: {
      type: Array,
      default: () => []
    },
    images: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      activeImgIdx: 0
    }
  },
  computed: {
    activeImage() {
      const image = this.images[this.activeImgIdx];
      return image && image.file ? image.file.url : FALLBACK_IMAGE;
    },
    activeImgId() {
      const color = this.colors[this.activeImgIdx];
      return color ? color.id : null;
    }
  },
  methods: {
    changeImg(val) {
      const idx = this.colors.findIndex((item) => item.id === val);
      if (idx !== -1) this.activeImgIdx = idx;
    }
  }
}
</script>
