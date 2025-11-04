HEAD
//"Integrate Elasticsearch for product search and pagination"

import db from "../config/db.js";
import esClient from "../config/elasticsearch.js";

// Search products using Elasticsearch
export const searchProducts = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ message: "Search query is required" });

    const esResult = await esClient.search({
      index: "products",
      body: {
        query: {
          multi_match: {
            query: q,
            fields: ["name", "description", "category_name"],
          },
        },
      },
    });

    if (esResult.hits.hits.length > 0) {
      const results = esResult.hits.hits.map((hit) => hit._source);
      return res.json({ source: "elasticsearch", results });
    }

    const [mysqlResults] = await db.query(
      "SELECT * FROM products WHERE name LIKE ? OR description LIKE ?",
      [`%${q}%`, `%${q}%`]
    );
    res.json({ source: "mysql", results: mysqlResults });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Search failed" });
  }
};
