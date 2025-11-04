 HEAD
//"Add category API and frontend category page"

 
import db from "../config/db.js";

export const getCategories = async (req, res) => {
  try {
    const { page = 1, limit = 5, q = "" } = req.query;
    const offset = (page - 1) * limit;

    const [categories] = await db.query(
      "SELECT * FROM categories WHERE name LIKE ? LIMIT ? OFFSET ?", 
      [`%${q}%`, limit, offset]
    );

    const [[{ total }]] = await db.query("SELECT COUNT(*) as total FROM categories WHERE name LIKE ?", [`%${q}%`]);

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      categories,
    });
  } catch (err) {
    console.error("Error fetching categories:", err);
    res.status(500).json({ message: "Server error" });
  }
};
