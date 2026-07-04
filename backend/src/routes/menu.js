import { Router } from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const router = Router();

// v1: reads from a static JSON file.
// When you enhance later, replace this with a Mongoose query,
// e.g. const items = await MenuItem.find();
router.get("/", async (_req, res) => {
  try {
    const raw = await readFile(
      path.join(__dirname, "../data/menu.json"),
      "utf-8"
    );
    res.json(JSON.parse(raw));
  } catch (err) {
    res.status(500).json({ error: "Could not load menu" });
  }
});

export default router;
