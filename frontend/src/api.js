const API_URL = "http://localhost:5000/api"; // Change this to match your API URL

// Fetch categories with search query and pagination
export const fetchCategories = async (page = 1, query = "") => {
  const res = await fetch(`${API_URL}/categories?page=${page}&q=${query}`);
  return res.json();
};

// Fetch products for a specific category with search query and pagination
export const fetchProducts = async (categoryId, page = 1, query = "") => {
  const res = await fetch(`${API_URL}/products?category_id=${categoryId}&page=${page}&q=${query}`);
  return res.json();
};

// Register user (SIGN UP)
export const registerUser = async (userData) => {
  const res = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
};

// Log in user (SIGN IN)
export const loginUser = async (userData) => {
  const res = await fetch(`${API_URL}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
};

// Search products and categories with a query
export const searchProducts = async (query) => {
  const res = await fetch(`${API_URL}/search?q=${query}`);
  return res.json();
};

// Fetch products by ID (for the ProductPage)
export const fetchProductById = async (productId) => {
  const res = await fetch(`${API_URL}/products/${productId}`);
  return res.json();
};

// Example of other useful endpoints (for user profile, etc.)
// export const fetchUserProfile = async () => {
//   const token = localStorage.getItem("token");
//   const res = await fetch(`${API_URL}/profile`, {
//     headers: { Authorization: `Bearer ${token}` },
//   });
//   return res.json();
// };
