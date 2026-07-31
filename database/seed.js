/* ============================================================
 * database/seed.js
 * ------------------------------------------------------------
 * Populates the messes table with sample data so the API has
 * something to return during local development/testing.
 *
 * Run with:  npm run seed
 * Safe to re-run — it clears the table first each time.
 * ============================================================ */

const db = require("./connection");

const sampleMesses = [
  {
    name: "Shree Annapurna Mess",
    photo: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    price: 2500,
    location: "Shirpur",
    rating: 4.6,
  },
  {
    name: "Home Taste Mess",
    photo: "https://images.unsplash.com/photo-1512058564366-18510be2db19",
    price: 2200,
    location: "Shirpur",
    rating: 4.3,
  },
  {
    name: "Maharaja Tiffin Center",
    photo: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445",
    price: 2800,
    location: "Nashik",
    rating: 4.8,
  },
  {
    name: "Sai Prasad Mess",
    photo: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    price: 2400,
    location: "Nashik",
    rating: 4.1,
  },
  {
    name: "Pune Ghar Ka Khana",
    photo: "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
    price: 3000,
    location: "Pune",
    rating: 4.7,
  },
];

const insert = db.prepare(`
  INSERT INTO messes (name, photo, price, location, rating)
  VALUES (@name, @photo, @price, @location, @rating)
`);

const seedAll = db.transaction((rows) => {
  db.prepare("DELETE FROM messes").run();
  rows.forEach((row) => insert.run(row));
});

seedAll(sampleMesses);

console.log(`Seeded ${sampleMesses.length} messes into the database.`);
