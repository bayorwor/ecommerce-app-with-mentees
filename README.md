# 🛒 Ecommerce App — Mentee Guide

Welcome! This is a small ecommerce platform you'll finish building as a learning exercise. The backend (Node + Express + MongoDB) is mostly scaffolded for you. Your job is to **finish the products feature** and then **build the frontend with plain HTML, CSS, and vanilla JavaScript — no frameworks**.

Read this whole document before you start coding. It tells you what's done, what's left, and how to verify each step.

---

## 📁 Project Structure

```
ecommerce-app/
├── backend/
│   ├── config/
│   │   └── connectdb.js          ✅ Done
│   ├── controllers/
│   │   ├── user.controllers.js   ✅ Done
│   │   └── product.controllers.js ⚠️  Started — needs review + fixes
│   ├── models/
│   │   ├── user.model.js         ✅ Done
│   │   └── product.model.js      ✅ Done
│   ├── routes/
│   │   ├── user.routes.js        ✅ Done
│   │   └── product.routes.js     ❌ YOU need to create this
│   ├── .env                       (not committed — see below)
│   ├── index.js                   ⚠️  Needs product routes wired in
│   └── package.json
└── frontend/
    └── index.html                 ❌ Empty — YOU build this
```

Legend: ✅ done · ⚠️ partially done · ❌ not started

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v18 or newer
- A MongoDB connection string (MongoDB Atlas free tier works great)
- Any code editor (VS Code recommended)
- A way to test HTTP requests: [Postman](https://www.postman.com/), [Thunder Client](https://www.thunderclient.com/), or `curl`

### 2. Clone and install dependencies

```bash
cd backend
npm install
```

### 3. Create your `.env` file

Inside the `backend/` folder, create a file named `.env` with:

```
PORT=8000
DB_URI=your-mongodb-connection-string-here
```

> ⚠️ Never commit your `.env` file. It's already in `.gitignore`.

### 4. Run the backend

```bash
npm run dev
```

You should see:
```
Server started on PORT 8000
Connected to DB
```

If you don't, re-check your `.env` and your MongoDB connection.

### 5. Run the frontend

The frontend is plain static files — open `frontend/index.html` in your browser, or use the **Live Server** VS Code extension for auto-reload.

---

## ✅ Task 1 — Finish the Product Controllers

Open [backend/controllers/product.controllers.js](backend/controllers/product.controllers.js).

You will see three functions: `addNewProduct`, `getAllProducts`, and `deleteProduct`. **Two of them work. One has a bug.** Find it and fix it.

> 💡 **Mentor hint:** Mongoose models don't have a `.delete(id)` method. Look up [`findByIdAndDelete`](https://mongoosejs.com/docs/api/model.html#Model.findByIdAndDelete) in the Mongoose docs.

After fixing the bug, **export** all three functions at the bottom of the file the same way `user.controllers.js` does. Without exports, the routes won't be able to import them.

### Then add a fourth controller: `updateProduct`

Requirements:
- Accept the product `id` from `req.params.id`.
- Accept the new fields from `req.body`.
- Use `findByIdAndUpdate` and return the updated document (`{ new: true }`).
- Follow the same `{ success, msg, data }` JSON response shape used by the other controllers.
- Wrap it in `try/catch` like the others.

Don't forget to export it.

---

## ✅ Task 2 — Create the Product Routes

Create a new file: `backend/routes/product.routes.js`.

Use [backend/routes/user.routes.js](backend/routes/user.routes.js) as your template. You need these endpoints:

| Method | Path             | Controller         | Purpose             |
| ------ | ---------------- | ------------------ | ------------------- |
| GET    | `/products`      | `getAllProducts`   | List all products   |
| POST   | `/products`      | `addNewProduct`    | Create a product    |
| PUT    | `/products/:id`  | `updateProduct`    | Update a product    |
| DELETE | `/products/:id`  | `deleteProduct`    | Delete a product    |

Export the router as a named export called `productRoutes` (matching the user-routes pattern).

### Wire it into `index.js`

Open [backend/index.js](backend/index.js) and:
1. Import `productRoutes`.
2. Mount it with `app.use("/", productRoutes)`.

> 💡 **Bonus check (you'll need this for the frontend):** the backend imports `cors` but never actually uses it. Add `app.use(cors())` before your routes — otherwise the browser will block frontend → backend requests with a CORS error.

### Verify with Postman / Thunder Client

Before touching the frontend, test every endpoint:

```
POST   http://localhost:8000/products
       Body (JSON): { "name": "Sample Bag", "price": 25, "owner": "<paste a real user _id here>" }

GET    http://localhost:8000/products

PUT    http://localhost:8000/products/<product-id>
       Body (JSON): { "price": 30 }

DELETE http://localhost:8000/products/<product-id>
```

> ⚠️ The product model requires `owner` to be a valid User `_id`. Create a user first via `POST /users`, copy the returned `_id`, and use it as the `owner` when creating products.

**Do not move on until all four endpoints work in Postman.** If the API is broken, the frontend will only multiply the confusion.

---

## ✅ Task 3 — Build the Frontend (HTML + CSS + Vanilla JS only)

> 🚫 **No React, Vue, Svelte, jQuery, Tailwind CDN, or any framework.** This task is about understanding the fundamentals: the DOM, `fetch`, and event listeners.

Open [frontend/index.html](frontend/index.html) — it's empty. Build the following on a single page:

### Required UI

1. **Page header** — the shop name.
2. **"Add Product" form** with inputs for:
   - `name` (text)
   - `price` (number)
   - `owner` (the user's `_id` — for now a text input is fine)
   - a submit button
3. **Product list** — a section that displays every product fetched from `GET /products`. For each product show:
   - Name
   - Price
   - A **Delete** button
   - (Optional stretch) An **Edit** button that lets you update the price.

### Recommended file layout

```
frontend/
├── index.html
├── styles.css
└── app.js
```

Link the CSS in `<head>` and the JS at the end of `<body>` with `<script src="app.js"></script>`.

### What your `app.js` needs to do

Use the `fetch` API. Here's the shape — fill in the rest yourself:

```js
const API = "http://localhost:8000";

async function loadProducts() {
  const res = await fetch(`${API}/products`);
  const products = await res.json();
  // TODO: render each product into the DOM
}

async function createProduct(event) {
  event.preventDefault();
  // TODO: read form values, POST them to `${API}/products`,
  //       then call loadProducts() to refresh the list
}

async function deleteProduct(id) {
  // TODO: DELETE `${API}/products/${id}`, then refresh the list
}

document.addEventListener("DOMContentLoaded", loadProducts);
// TODO: attach the form's submit handler to createProduct
```

### Styling

Keep it simple but presentable. A flexbox or grid layout, some padding, readable fonts, and a hover state on buttons will go a long way. **No CSS framework** — write your own rules in `styles.css`.

---

## 🧪 How to Know You're Done

You're done when **all** of these pass:

- [ ] `npm run dev` starts the backend with no errors and connects to MongoDB.
- [ ] All four product endpoints work in Postman: GET, POST, PUT, DELETE.
- [ ] `app.use(cors())` is enabled so the browser can call the API.
- [ ] Opening `frontend/index.html` shows products from the database.
- [ ] Submitting the form creates a product, and the new product appears in the list without a manual refresh.
- [ ] Clicking **Delete** removes the product from the database and from the page.
- [ ] No frameworks are used in the frontend — only HTML, CSS, and vanilla JS.

---

## 🧠 Stretch Goals (only after the checklist above is green)

- Add the **Edit** button so you can update a product's price inline.
- Show a friendly error message in the UI when a request fails.
- Replace the raw `owner` text input with a `<select>` dropdown populated from `GET /users`.
- Add a small loading spinner while products are being fetched.

---

## 🆘 If You Get Stuck

1. **Read the error message.** Most bugs in this project will tell you exactly what's wrong if you actually read the terminal or the browser console.
2. **Open the Network tab** in your browser DevTools when debugging the frontend — you can see the exact request and response.
3. **Re-test the API in Postman** before assuming the frontend is the problem. Backend bugs disguise themselves as frontend bugs all the time.
4. **Google the exact error message** before asking. You'll learn faster.
5. Still stuck? Reach out — but come with: what you tried, what you expected, and what actually happened.

Good luck. Ship something you're proud of. 🚀
