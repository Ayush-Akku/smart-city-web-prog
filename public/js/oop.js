/**
 * oop.js
 * Contains EventManager and NewsManager classes to fetch JSON from /api and render cards.
 * Demonstrates OOP usage on the front-end.
 */

class BaseManager {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
  }

  clear() {
    this.container.innerHTML = '';
  }

  renderCard({ title, summary, date, location, category }) {
    const card = document.createElement('div');
    card.className = 'news-card';
    const cat = document.createElement('span');
    cat.className = 'news-category';
    cat.textContent = category || 'general';
    card.appendChild(cat);

    const h3 = document.createElement('h3');
    h3.className = 'news-title';
    h3.textContent = title;
    card.appendChild(h3);

    const p = document.createElement('p');
    p.className = 'news-summary';
    p.textContent = summary || '';
    card.appendChild(p);

    if (date) {
      const d = document.createElement('p');
      d.style.color = '#64748b';
      d.style.fontSize = '.9rem';
      d.textContent = `Date: ${new Date(date).toLocaleString()} ${location ? ' — ' + location : ''}`;
      card.appendChild(d);
    }

    this.container.appendChild(card);
  }
}

class EventManager extends BaseManager {
  constructor(containerSelector) {
    super(containerSelector);
    this.endpoint = '/api/events';
  }

  async loadAndRender() {
    this.clear();
    try {
      const res = await fetch(this.endpoint);
      if (!res.ok) throw new Error('Failed to fetch events');
      const events = await res.json();
      events.forEach(ev => this.renderCard({ title: ev.title, summary: ev.summary, date: ev.date, location: ev.location, category: ev.category }));
    } catch (err) {
      this.container.innerHTML = '<p>Unable to load events.</p>';
      console.error(err);
    }
  }
}

class NewsManager extends BaseManager {
  constructor(containerSelector) {
    super(containerSelector);
    this.endpoint = '/api/news';
  }

  async loadAndRender() {
    this.clear();
    try {
      const res = await fetch(this.endpoint);
      if (!res.ok) throw new Error('Failed to fetch news');
      const news = await res.json();
      news.forEach(item => this.renderCard({ title: item.title, summary: item.summary, date: item.publishedAt, category: item.category }));
    } catch (err) {
      this.container.innerHTML = '<p>Unable to load news.</p>';
      console.error(err);
    }
  }
}

// Export to global for simple usage
window.EventManager = EventManager;
window.NewsManager = NewsManager;
