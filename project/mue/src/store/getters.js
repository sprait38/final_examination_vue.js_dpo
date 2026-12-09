export default {
  cart(state) {
    return state.cartData.map((item) => {
      const product = state.cartProductsData.find((p) => p.id === item.basketItemId)
        || state.cartProductsData.find((p) => p.product.id === item.productId);
      return {
        ...(product || {}),
        ...item
      }
    });
  },
  cartTotalPrice(_, getters) {
    return getters.cart.reduce((acc, item) => acc + ((Number(item.price) || 0) * item.quantity), 0);
  },
  cartTotalQuantity(_, getters) {
    return getters.cart.reduce((acc, item) => acc + (item.quantity || 0), 0);
  },
}
