"use client";

import { useState } from "react";
import "./dashboard.css";

const products = [
  {
    name: "Wireless Headphones",
    sku: "WH-2045",
    category: "Electronics",
    stock: 124,
    reorder: 50,
    status: "In Stock",
  },
  {
    name: "Smart Watch Pro",
    sku: "SW-1098",
    category: "Wearables",
    stock: 42,
    reorder: 40,
    status: "Low Stock",
  },
  {
    name: "Mechanical Keyboard",
    sku: "MK-3301",
    category: "Accessories",
    stock: 86,
    reorder: 30,
    status: "In Stock",
  },
  {
    name: "USB-C Charger",
    sku: "UC-5521",
    category: "Accessories",
    stock: 18,
    reorder: 35,
    status: "Critical",
  },
  {
    name: "Laptop Stand",
    sku: "LS-7812",
    category: "Office",
    stock: 67,
    reorder: 25,
    status: "In Stock",
  },
];

const suppliers = [
  {
    name: "TechSource Pvt. Ltd.",
    contact: "Rajesh Kumar",
    products: 42,
    status: "Active",
  },
  {
    name: "Global Electronics",
    contact: "Priya Shah",
    products: 28,
    status: "Active",
  },
  {
    name: "Prime Components",
    contact: "Amit Joshi",
    products: 19,
    status: "Pending",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="inventory-app">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>StockFlow</h2>
            <span>Inventory System</span>
          </div>
        </div>

        <nav className="navigation">
          {[
            ["▦", "Dashboard"],
            ["□", "Inventory"],
            ["↗", "Forecast"],
            ["♙", "Suppliers"],
            ["⚠", "Alerts"],
            ["▤", "Reports"],
          ].map(([icon, name]) => (
            <button
              key={name}
              className={`nav-button ${
                activePage === name ? "active" : ""
              }`}
              onClick={() => setActivePage(name)}
            >
              <span>{icon}</span>
              {name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="online-dot"></span>
            <div>
              <strong>System Online</strong>
              <small>All services operational</small>
            </div>
          </div>

          <div className="user">
            <div className="user-avatar">VM</div>
            <div>
              <strong>Vedant</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>

      </aside>

      {/* MAIN */}
      <main className="main-content">

        {/* HEADER */}
        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>Monitor and manage your supply chain operations.</p>
          </div>

          <div className="header-actions">
            <div className="search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search inventory..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button className="notification-button">
              🔔
              <span className="notification-dot"></span>
            </button>
          </div>
        </header>

        {/* KPI CARDS */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-heading">
              <span>Total Inventory</span>
              <div className="stat-icon blue">□</div>
            </div>
            <h2>12,486</h2>
            <p className="positive">↑ 8.4% <span>vs last month</span></p>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              <span>Inventory Value</span>
              <div className="stat-icon purple">₹</div>
            </div>
            <h2>₹48.6L</h2>
            <p className="positive">↑ 5.2% <span>vs last month</span></p>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              <span>Low Stock Items</span>
              <div className="stat-icon orange">⚠</div>
            </div>
            <h2>18</h2>
            <p className="negative">↑ 3 items <span>need attention</span></p>
          </div>

          <div className="stat-card">
            <div className="stat-heading">
              <span>Active Suppliers</span>
              <div className="stat-icon green">♙</div>
            </div>
            <h2>36</h2>
            <p className="positive">↑ 2 <span>new this month</span></p>
          </div>

        </section>

        {/* MAIN GRID */}
        <section className="dashboard-grid">

          {/* FORECAST */}
          <div className="panel forecast-panel">

            <div className="panel-header">
              <div>
                <h3>Demand Forecast</h3>
                <p>Predicted demand for the next 6 months</p>
              </div>

              <select>
                <option>6 Months</option>
                <option>3 Months</option>
                <option>12 Months</option>
              </select>
            </div>

            <div className="chart">

              <div className="chart-labels">
                <span>12K</span>
                <span>9K</span>
                <span>6K</span>
                <span>3K</span>
                <span>0</span>
              </div>

              <div className="chart-content">

                <div className="chart-lines">
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                </div>

                <div className="chart-bars">
                  <div className="chart-column">
                    <div className="bar actual" style={{ height: "42%" }}></div>
                    <div className="bar forecast" style={{ height: "50%" }}></div>
                    <span>Jan</span>
                  </div>

                  <div className="chart-column">
                    <div className="bar actual" style={{ height: "52%" }}></div>
                    <div className="bar forecast" style={{ height: "58%" }}></div>
                    <span>Feb</span>
                  </div>

                  <div className="chart-column">
                    <div className="bar actual" style={{ height: "61%" }}></div>
                    <div className="bar forecast" style={{ height: "66%" }}></div>
                    <span>Mar</span>
                  </div>

                  <div className="chart-column">
                    <div className="bar actual" style={{ height: "56%" }}></div>
                    <div className="bar forecast" style={{ height: "72%" }}></div>
                    <span>Apr</span>
                  </div>

                  <div className="chart-column">
                    <div className="bar actual" style={{ height: "69%" }}></div>
                    <div className="bar forecast" style={{ height: "79%" }}></div>
                    <span>May</span>
                  </div>

                  <div className="chart-column">
                    <div className="bar actual" style={{ height: "77%" }}></div>
                    <div className="bar forecast" style={{ height: "88%" }}></div>
                    <span>Jun</span>
                  </div>

                </div>
              </div>
            </div>

            <div className="legend">
              <span><i className="actual-dot"></i> Actual demand</span>
              <span><i className="forecast-dot"></i> Forecast</span>
            </div>

          </div>

          {/* ALERTS */}
          <div className="panel alerts-panel">

            <div className="panel-header">
              <div>
                <h3>Stock Alerts</h3>
                <p>Items requiring attention</p>
              </div>

              <span className="alert-count">18</span>
            </div>

            <div className="alert-list">

              <div className="alert-item critical">
                <div className="alert-symbol">!</div>
                <div>
                  <strong>USB-C Charger</strong>
                  <p>Only 18 units remaining</p>
                </div>
                <button>Restock</button>
              </div>

              <div className="alert-item warning">
                <div className="alert-symbol">!</div>
                <div>
                  <strong>Smart Watch Pro</strong>
                  <p>Only 42 units remaining</p>
                </div>
                <button>Restock</button>
              </div>

              <div className="alert-item warning">
                <div className="alert-symbol">!</div>
                <div>
                  <strong>Bluetooth Speaker</strong>
                  <p>Only 31 units remaining</p>
                </div>
                <button>Restock</button>
              </div>

            </div>

            <button className="view-alerts">View all alerts →</button>

          </div>

        </section>

        {/* INVENTORY TABLE */}
        <section className="panel inventory-panel">

          <div className="panel-header">
            <div>
              <h3>Inventory Overview</h3>
              <p>Current stock levels across all products</p>
            </div>

            <button className="primary-button">+ Add Product</button>
          </div>

          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Stock Level</th>
                  <th>Reorder Point</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.sku}>

                    <td>
                      <div className="product-name">
                        <div className="product-icon">📦</div>
                        <strong>{product.name}</strong>
                      </div>
                    </td>

                    <td>{product.sku}</td>
                    <td>{product.category}</td>

                    <td>
                      <div className="stock-info">
                        <strong>{product.stock}</strong>
                        <div className="stock-bar">
                          <div
                            style={{
                              width: `${Math.min(
                                product.stock,
                                100
                              )}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    </td>

                    <td>{product.reorder}</td>

                    <td>
                      <span
                        className={`status ${product.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {product.status}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>

        </section>

        {/* SUPPLIERS */}
        <section className="panel suppliers-panel">

          <div className="panel-header">
            <div>
              <h3>Supplier Management</h3>
              <p>Manage your supply chain partners</p>
            </div>

            <button className="view-button">View All Suppliers</button>
          </div>

          <div className="supplier-grid">

            {suppliers.map((supplier) => (
              <div className="supplier-card" key={supplier.name}>

                <div className="supplier-avatar">
                  {supplier.name.charAt(0)}
                </div>

                <div className="supplier-info">
                  <strong>{supplier.name}</strong>
                  <span>{supplier.contact}</span>
                  <small>{supplier.products} products supplied</small>
                </div>

                <span
                  className={`supplier-status ${supplier.status.toLowerCase()}`}
                >
                  {supplier.status}
                </span>

              </div>
            ))}

          </div>

        </section>

        <footer>
          StockFlow Inventory Management System • 2026
        </footer>

      </main>
    </div>
  );
}