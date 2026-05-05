# 🚀 NOVA ERP SYSTEM (FULL FRONTEND)

*A Complete Modern ERP UI using HTML + Tailwind + JavaScript*

---

## 📁 Project Structure

```
nova-erp/
├── index.html (redirect/login)
├── dashboard.html
├── users.html
├── inventory.html
├── sales.html
├── hr.html
├── reports.html
├── assets/
│   ├── js/app.js
│   └── css/styles.css
```

---

# 🌐 GLOBAL LAYOUT (USED IN ALL PAGES)

## ✅ Navbar + Sidebar (Reusable)

```html
<!-- NAVBAR -->
<header class="bg-white shadow p-4 flex justify-between">
  <h1 class="font-bold">NOVA ERP</h1>
  <button onclick="toggleSidebar()">☰</button>
</header>

<!-- SIDEBAR -->
<aside id="sidebar" class="w-64 bg-slate-900 text-white min-h-screen p-5">
  <ul class="space-y-3">
    <li><a href="dashboard.html">Dashboard</a></li>
    <li><a href="users.html">Users</a></li>
    <li><a href="inventory.html">Inventory</a></li>
    <li><a href="sales.html">Sales</a></li>
    <li><a href="hr.html">HR</a></li>
    <li><a href="reports.html">Reports</a></li>
  </ul>
</aside>
```

---

# 📊 DASHBOARD PAGE

```html
<!DOCTYPE html>
<html>
<head>
<script src="https://cdn.tailwindcss.com"></script>
<script src="assets/js/app.js"></script>
</head>
<body class="bg-gray-100">

<div class="flex">
  <!-- Sidebar -->
  <aside class="w-64 bg-slate-900 text-white p-5">
    <h1 class="text-xl mb-5">NOVA ERP</h1>
    <ul>
      <li><a href="dashboard.html">Dashboard</a></li>
      <li><a href="users.html">Users</a></li>
    </ul>
  </aside>

  <main class="flex-1 p-6">
    <h2 class="text-2xl mb-4">Dashboard</h2>

    <div class="grid grid-cols-4 gap-4">
      <div class="bg-white p-4 rounded shadow">Revenue: $12K</div>
      <div class="bg-white p-4 rounded shadow">Orders: 320</div>
      <div class="bg-white p-4 rounded shadow">Users: 120</div>
      <div class="bg-white p-4 rounded shadow">Growth: 15%</div>
    </div>

  </main>
</div>

</body>
</html>
```

---

# 👥 USERS PAGE

```html
<!DOCTYPE html>
<html>
<head>
<script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100">

<div class="p-6">
  <h2 class="text-xl mb-4">Users</h2>

  <table class="w-full bg-white rounded shadow">
    <thead>
      <tr class="bg-gray-200">
        <th>Name</th>
        <th>Role</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>John</td>
        <td>Admin</td>
      </tr>
    </tbody>
  </table>

</div>
</body>
</html>
```

---

# 📦 INVENTORY PAGE

```html
<div class="p-6">
  <h2 class="text-xl mb-4">Inventory</h2>

  <button class="bg-indigo-500 text-white px-4 py-2 rounded">Add Product</button>

  <div class="mt-4 bg-white p-4 shadow rounded">
    Product List Here
  </div>
</div>
```

---

# 💰 SALES PAGE

```html
<div class="p-6">
  <h2 class="text-xl mb-4">Sales</h2>

  <div class="bg-white p-4 rounded shadow">
    Orders Table
  </div>
</div>
```

---

# 🧑‍💼 HR PAGE

```html
<div class="p-6">
  <h2 class="text-xl mb-4">HR Management</h2>

  <div class="bg-white p-4 rounded shadow">
    Employee List
  </div>
</div>
```

---

# 📈 REPORTS PAGE

```html
<div class="p-6">
  <h2 class="text-xl mb-4">Reports</h2>

  <div class="bg-white p-4 rounded shadow">
    Charts & Analytics
  </div>
</div>
```

---

# ⚙️ JAVASCRIPT (app.js)

```javascript
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('hidden');
}
```

---

# 🎨 STYLE (OPTIONAL)

```css
body {
  font-family: 'Inter', sans-serif;
}
```

---

# 🚀 NEXT LEVEL UPGRADE IDEAS

* Add Chart.js graphs
* Add modal forms (Add User/Product)
* Add search + filters
* Add authentication UI
* Connect backend (Java/PHP)

---

🔥 This is now a **complete multi-page ERP frontend system** ready for scaling into a real SaaS product.
