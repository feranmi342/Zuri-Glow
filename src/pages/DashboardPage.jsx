import React, { useState } from 'react';
import { TrendingUp, ShoppingBag, AlertTriangle, PackageCheck } from 'lucide-react';
import { WEEKLY_METRICS, RECENT_ORDERS, STOCK_ITEMS, formatNaira } from '../data/mockData';

const STATUS_FILTERS = ['All', 'Pending', 'Paid', 'Shipped', 'Delivered'];

export default function DashboardPage() {
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredOrders =
    statusFilter === 'All'
      ? RECENT_ORDERS
      : RECENT_ORDERS.filter((o) => o.status === statusFilter);

  const lowStockCount = STOCK_ITEMS.filter((item) => item.remaining <= item.lowThreshold).length;

  return (
    <section className="section-block">
      <div className="container">
        <div className="dash-banner">
          <span className="dash-demo-tag">Sample Data Preview • Front-end Design Only</span>
          <h1 style={{ fontSize: 'clamp(1.7rem, 4vw, 2.3rem)', fontWeight: 800 }}>
            Your shop at a glance
          </h1>
          <p style={{ color: '#ffdce9', maxWidth: '58ch', fontSize: '0.94rem' }}>
            See your sales, orders and stock in one place.
          </p>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Weekly sales</div>
            <div className="kpi-value">{formatNaira(WEEKLY_METRICS.weeklySales)}</div>
            <span className="kpi-delta">
              <TrendingUp size={14} />
              {WEEKLY_METRICS.salesDelta}
            </span>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">Number of orders</div>
            <div className="kpi-value">{WEEKLY_METRICS.ordersCount}</div>
            <span className="kpi-delta">
              <ShoppingBag size={14} />
              {WEEKLY_METRICS.ordersDelta}
            </span>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">Average order &amp; stock alerts</div>
            <div className="kpi-value">{formatNaira(WEEKLY_METRICS.avgOrderValue)}</div>
            <span className="kpi-delta">
              <AlertTriangle size={14} />
              {lowStockCount} products running low
            </span>
          </div>
        </div>

        <div className="dash-grid">
          <div className="dash-card">
            <div className="dash-card-head">
              <div>
                <h2 style={{ fontSize: '1.3rem', color: 'var(--hibiscus)' }}>Recent orders</h2>
                <p style={{ fontSize: '0.82rem', color: 'var(--muted-text)' }}>
                  {WEEKLY_METRICS.topMix}
                </p>
              </div>

              <div className="filter-row" role="tablist" aria-label="Filter order status">
                {STATUS_FILTERS.map((status) => (
                  <button
                    key={status}
                    type="button"
                    className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                    onClick={() => setStatusFilter(status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="table-scroll">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <strong style={{ color: 'var(--hibiscus)' }}>{order.id}</strong>
                        <div style={{ fontSize: '0.74rem', color: 'var(--muted-text)' }}>
                          {order.time}
                        </div>
                      </td>
                      <td>
                        <strong>{order.customer}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted-text)' }}>
                          {order.channel}
                        </div>
                      </td>
                      <td style={{ maxWidth: 200 }}>{order.items}</td>
                      <td>
                        <strong>{formatNaira(order.total)}</strong>
                      </td>
                      <td>
                        <span className={`status-tag status-${order.status}`}>{order.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dash-card">
            <div className="dash-card-head">
              <div>
                <h2 style={{ fontSize: '1.3rem', color: 'var(--hibiscus)' }}>Stock list</h2>
                <p style={{ fontSize: '0.82rem', color: 'var(--muted-text)' }}>
                  Items at 10 units or less are highlighted
                </p>
              </div>
            </div>

            <div className="stock-list">
              {STOCK_ITEMS.map((item) => {
                const isLow = item.remaining <= item.lowThreshold;
                const fillPct = Math.round((item.remaining / item.capacity) * 100);
                return (
                  <div key={item.id} className={`stock-row ${isLow ? 'is-low' : ''}`}>
                    <div className="stock-row-top">
                      <div>
                        <strong style={{ color: 'var(--hibiscus-ink)', fontSize: '0.96rem' }}>
                          {item.name}
                        </strong>
                        <div style={{ fontSize: '0.76rem', color: 'var(--muted-text)' }}>
                          {item.sku} • {formatNaira(item.price)}
                        </div>
                      </div>

                      {isLow ? (
                        <span className="low-badge">Low stock • {item.remaining} left</span>
                      ) : (
                        <span className="healthy-badge">
                          <PackageCheck
                            size={12}
                            style={{ verticalAlign: 'middle', marginRight: 4 }}
                          />
                          {item.remaining} in stock
                        </span>
                      )}
                    </div>

                    <div className="stock-bar-track">
                      <div className="stock-bar-fill" style={{ width: `${fillPct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
