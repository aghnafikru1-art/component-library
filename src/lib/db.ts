import Database from 'better-sqlite3'
import path from 'path'

const DB_PATH = path.join(process.cwd(), 'data', 'components.db')

let db: Database.Database | null = null

export function getDb(): Database.Database {
  if (!db) {
    // Ensure data directory exists
    const fs = require('fs')
    const dir = path.dirname(DB_PATH)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }

    db = new Database(DB_PATH)
    db.pragma('journal_mode = WAL')
    db.pragma('foreign_keys = ON')

    // Initialize schema
    db.exec(`
      CREATE TABLE IF NOT EXISTS components (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE,
        description TEXT DEFAULT '',
        category TEXT DEFAULT '',
        thumbnail_url TEXT DEFAULT '',
        status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft', 'published')),
        html_content TEXT DEFAULT '',
        css_content TEXT DEFAULT '',
        js_content TEXT DEFAULT '',
        height INTEGER DEFAULT 500,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        updated_at TEXT NOT NULL DEFAULT (datetime('now'))
      );

      CREATE INDEX IF NOT EXISTS idx_components_slug ON components(slug);
      CREATE INDEX IF NOT EXISTS idx_components_status ON components(status);
      CREATE INDEX IF NOT EXISTS idx_components_category ON components(category);

      CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL UNIQUE,
        sort_order INTEGER DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `)

    // Seed sample components if empty
    const count = db.prepare('SELECT COUNT(*) as count FROM components').get() as { count: number }
    if (count.count === 0) {
      seedComponents(db)
    }

    // Seed categories if empty
    const catCount = db.prepare('SELECT COUNT(*) as count FROM categories').get() as { count: number }
    if (catCount.count === 0) {
      seedCategories(db)
    }
  }
  return db
}

function seedComponents(db: Database.Database) {
  const insert = db.prepare(`
    INSERT INTO components (id, name, slug, description, category, status, html_content, css_content, js_content, height)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)

  const now = new Date().toISOString()

  insert.run(
    'comp_pricing_card',
    'Pricing Card',
    'pricing-card',
    'A beautiful pricing card component with monthly/yearly toggle.',
    'Marketing',
    'published',
    `<div class="pricing-card">
  <div class="pricing-badge">Most Popular</div>
  <h3 class="pricing-name">Pro Plan</h3>
  <div class="pricing-price">
    <span class="currency">$</span>
    <span class="amount" id="price">29</span>
    <span class="period">/month</span>
  </div>
  <p class="pricing-desc">Perfect for professionals and small teams.</p>
  <ul class="pricing-features">
    <li>✓ Unlimited projects</li>
    <li>✓ Custom domains</li>
    <li>✓ Priority support</li>
    <li>✓ Advanced analytics</li>
    <li>✓ Team collaboration</li>
  </ul>
  <button class="pricing-btn">Get Started</button>
  <p class="pricing-footer">No credit card required · Cancel anytime</p>
</div>`,
    `.pricing-card {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  max-width: 380px;
  margin: 40px auto;
  padding: 40px 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  color: white;
  text-align: center;
  box-shadow: 0 20px 60px rgba(102, 126, 234, 0.4);
  position: relative;
  overflow: hidden;
}
.pricing-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 60%);
  animation: shimmer 3s ease-in-out infinite;
}
@keyframes shimmer {
  0%, 100% { transform: translateX(-30%) translateY(-30%); }
  50% { transform: translateX(30%) translateY(30%); }
}
.pricing-badge {
  display: inline-block;
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(10px);
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 20px;
  position: relative;
}
.pricing-name {
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 16px;
  position: relative;
}
.pricing-price {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 2px;
  margin-bottom: 12px;
  position: relative;
}
.currency { font-size: 24px; font-weight: 600; }
.amount { font-size: 64px; font-weight: 800; line-height: 1; }
.period { font-size: 16px; opacity: 0.8; }
.pricing-desc {
  font-size: 15px;
  opacity: 0.85;
  margin-bottom: 28px;
  position: relative;
}
.pricing-features {
  list-style: none;
  padding: 0;
  margin: 0 0 32px;
  text-align: left;
  position: relative;
}
.pricing-features li {
  padding: 10px 0;
  font-size: 15px;
  border-bottom: 1px solid rgba(255,255,255,0.15);
}
.pricing-features li:last-child { border-bottom: none; }
.pricing-btn {
  width: 100%;
  padding: 16px;
  border: none;
  border-radius: 12px;
  background: white;
  color: #667eea;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}
.pricing-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}
.pricing-footer {
  font-size: 12px;
  opacity: 0.7;
  margin-top: 16px;
  position: relative;
}`,
    `document.querySelector('.pricing-btn').addEventListener('click', function() {
  this.textContent = '✓ Let\'s go!';
  this.style.background = '#10b981';
  this.style.color = 'white';
  setTimeout(() => {
    this.textContent = 'Get Started';
    this.style.background = 'white';
    this.style.color = '#667eea';
  }, 2000);
});`,
    500
  )

  insert.run(
    'comp_button',
    'Interactive Button',
    'button',
    'A collection of interactive button styles with hover effects.',
    'UI Elements',
    'published',
    `<div class="button-showcase">
  <h2 class="button-title">Button Collection</h2>
  <div class="button-grid">
    <button class="btn btn-primary">Primary</button>
    <button class="btn btn-secondary">Secondary</button>
    <button class="btn btn-gradient">Gradient</button>
    <button class="btn btn-outline">Outline</button>
    <button class="btn btn-glow">Glow</button>
    <button class="btn btn-pill">Pill Shape</button>
  </div>
</div>`,
    `.button-showcase {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  padding: 40px;
  background: #0f0f23;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.button-title {
  color: white;
  font-size: 32px;
  margin-bottom: 40px;
  text-align: center;
}
.button-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  max-width: 600px;
}
.btn {
  padding: 14px 28px;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}
.btn::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255,255,255,0.3);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}
.btn:active::after {
  width: 300px;
  height: 300px;
}
.btn-primary {
  background: #3b82f6;
  color: white;
}
.btn-primary:hover {
  background: #2563eb;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);
}
.btn-secondary {
  background: #1e293b;
  color: white;
  border: 2px solid #334155;
}
.btn-secondary:hover {
  background: #334155;
  border-color: #475569;
}
.btn-gradient {
  background: linear-gradient(135deg, #f093fb, #f5576c);
  color: white;
}
.btn-gradient:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(245, 87, 108, 0.4);
}
.btn-outline {
  background: transparent;
  color: #818cf8;
  border: 2px solid #818cf8;
}
.btn-outline:hover {
  background: #818cf8;
  color: white;
}
.btn-glow {
  background: #7c3aed;
  color: white;
  box-shadow: 0 0 20px rgba(124, 58, 237, 0.5);
}
.btn-glow:hover {
  box-shadow: 0 0 40px rgba(124, 58, 237, 0.8);
  transform: translateY(-2px);
}
.btn-pill {
  background: #06b6d4;
  color: white;
  border-radius: 50px;
}
.btn-pill:hover {
  background: #0891b2;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(6, 182, 212, 0.4);
}`,
    `document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const original = this.textContent;
    this.textContent = '✓ Clicked!';
    setTimeout(() => { this.textContent = original; }, 1000);
  });
});`,
    400
  )

  insert.run(
    'comp_tabs',
    'Interactive Tabs',
    'tabs',
    'A tabbed interface component with smooth animations.',
    'Navigation',
    'published',
    `<div class="tabs-container">
  <div class="tabs-header">
    <button class="tab-btn active" data-tab="overview">Overview</button>
    <button class="tab-btn" data-tab="features">Features</button>
    <button class="tab-btn" data-tab="pricing">Pricing</button>
  </div>
  <div class="tabs-content">
    <div class="tab-panel active" id="overview">
      <h3>Product Overview</h3>
      <p>Our platform provides everything you need to build, ship, and scale your digital products. Designed for modern teams who value speed and simplicity.</p>
    </div>
    <div class="tab-panel" id="features">
      <h3>Key Features</h3>
      <div class="feature-grid">
        <div class="feature-item">
          <div class="feature-icon">⚡</div>
          <div class="feature-title">Lightning Fast</div>
          <div class="feature-desc">Built for speed with optimized performance.</div>
        </div>
        <div class="feature-item">
          <div class="feature-icon">🔒</div>
          <div class="feature-title">Secure</div>
          <div class="feature-desc">Enterprise-grade security out of the box.</div>
        </div>
        <div class="feature-item">
          <div class="feature-icon">🎨</div>
          <div class="feature-title">Beautiful</div>
          <div class="feature-desc">Designed with attention to every detail.</div>
        </div>
      </div>
    </div>
    <div class="tab-panel" id="pricing">
      <h3>Simple Pricing</h3>
      <div class="pricing-options">
        <div class="pricing-option">
          <div class="pricing-tier">Free</div>
          <div class="pricing-amount">$0/mo</div>
          <ul>
            <li>1 project</li>
            <li>Basic features</li>
          </ul>
        </div>
        <div class="pricing-option highlighted">
          <div class="pricing-tier">Pro</div>
          <div class="pricing-amount">$19/mo</div>
          <ul>
            <li>Unlimited projects</li>
            <li>All features</li>
            <li>Priority support</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</div>`,
    `.tabs-container {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  max-width: 640px;
  margin: 40px auto;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.08);
  overflow: hidden;
}
.tabs-header {
  display: flex;
  border-bottom: 1px solid #e5e7eb;
  background: #f9fafb;
}
.tab-btn {
  flex: 1;
  padding: 16px;
  border: none;
  background: transparent;
  font-size: 15px;
  font-weight: 500;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
}
.tab-btn::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: transparent;
  transition: background 0.3s;
}
.tab-btn.active {
  color: #3b82f6;
  background: white;
}
.tab-btn.active::after {
  background: #3b82f6;
}
.tab-btn:hover:not(.active) {
  color: #374151;
  background: #f3f4f6;
}
.tabs-content {
  padding: 32px;
}
.tab-panel {
  display: none;
  animation: fadeIn 0.3s ease;
}
.tab-panel.active {
  display: block;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
.tab-panel h3 {
  margin: 0 0 16px;
  font-size: 22px;
  color: #111827;
}
.tab-panel p {
  color: #6b7280;
  line-height: 1.6;
  margin: 0;
}
.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.feature-item {
  text-align: center;
  padding: 20px 12px;
  border-radius: 12px;
  background: #f9fafb;
  transition: transform 0.3s;
}
.feature-item:hover {
  transform: translateY(-4px);
}
.feature-icon {
  font-size: 32px;
  margin-bottom: 8px;
}
.feature-title {
  font-weight: 600;
  color: #111827;
  margin-bottom: 4px;
}
.feature-desc {
  font-size: 13px;
  color: #6b7280;
}
.pricing-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.pricing-option {
  padding: 24px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  text-align: center;
}
.pricing-option.highlighted {
  border-color: #3b82f6;
  background: #eff6ff;
}
.pricing-tier {
  font-weight: 600;
  color: #111827;
  margin-bottom: 8px;
}
.pricing-amount {
  font-size: 28px;
  font-weight: 800;
  color: #3b82f6;
  margin-bottom: 16px;
}
.pricing-option ul {
  list-style: none;
  padding: 0;
  margin: 0;
  text-align: left;
}
.pricing-option li {
  padding: 6px 0;
  font-size: 14px;
  color: #6b7280;
}`,
    `document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    this.classList.add('active');
    document.getElementById(this.dataset.tab).classList.add('active');
  });
});`,
    350
  )
}

function seedCategories(db: Database.Database) {
  const insert = db.prepare('INSERT INTO categories (id, name, sort_order) VALUES (?, ?, ?)')
  const categories = [
    ['cat_marketing', 'Marketing', 1],
    ['cat_ui', 'UI Elements', 2],
    ['cat_nav', 'Navigation', 3],
    ['cat_data', 'Data Display', 4],
    ['cat_layout', 'Layout', 5],
  ]
  for (const [id, name, order] of categories) {
    insert.run(id, name, order)
  }
}

export interface Component {
  id: string
  name: string
  slug: string
  description: string
  category: string
  thumbnail_url: string
  status: 'draft' | 'published'
  html_content: string
  css_content: string
  js_content: string
  height: number
  created_at: string
  updated_at: string
}

export type ComponentInput = Omit<Component, 'id' | 'created_at' | 'updated_at'>
