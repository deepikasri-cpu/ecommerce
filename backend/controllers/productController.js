 HEAD
//"Add product API and frontend product page"

import db from "../config/db.js";

export const getProducts = async (req, res) => {
  try {
    const { category_id, page = 1, q = "" } = req.query;
    const limit = 5;
    const offset = (page - 1) * limit;

    let query = "SELECT p.*, c.name as category_name FROM products p JOIN categories c ON p.category_id = c.id WHERE p.name LIKE ? OR p.description LIKE ?";
    const params = [`%${q}%`, `%${q}%`];

    if (category_id) {
      query += " AND p.category_id = ?";
      params.push(category_id);
    }

    query += " ORDER BY p.id DESC LIMIT ? OFFSET ?";
    params.push(limit, offset);

    const [products] = await db.query(query, params);

    const countQuery = category_id ? "SELECT COUNT(*) as total FROM products WHERE category_id = ?" : "SELECT COUNT(*) as total FROM products";
    const [countResult] = await db.query(countQuery, category_id ? [category_id] : []);
    const total = countResult[0].total;

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      products,
    });
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ message: "Server error" });
  }
};
