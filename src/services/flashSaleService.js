import axios from "axios";

const BASE_URL = "http://localhost:8080/api/flash-sale";

// Lấy danh sách sản phẩm từ backend
export const getProducts = async () => {
  const response = await axios.get(`${BASE_URL}/products`);
  return response.data;
};

// Đặt hàng
export const placeOrder = async (productId, userId, quantity) => {
  const response = await axios.post(`${BASE_URL}/order`, {
    productId,
    userId,
    quantity,
  });
  return response.data;
};
