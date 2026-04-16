const stocks = [
  {
    symbol: 'RELIANCE',
    price: '3,090',
    change: '+1.8%',
    note: 'Strong volume above 3,000 support with energy and retail tailwinds.',
  },
  {
    symbol: 'TATAMOTORS',
    price: '575',
    change: '+2.4%',
    note: 'EV momentum and margin recovery remain key catalysts.',
  },
  {
    symbol: 'INFY',
    price: '1,820',
    change: '+0.9%',
    note: 'Order book strength and IT spending stability support the stock.',
  },
  {
    symbol: 'HDFC BANK',
    price: '1,510',
    change: '+0.6%',
    note: 'Retail loan growth and improving asset quality remain watchpoints.',
  },
];

const stockGrid = document.getElementById('stock-grid');
const form = document.getElementById('subscribe-form');
const message = document.getElementById('form-message');

function renderStocks() {
  stocks.forEach((stock) => {
    const card = document.createElement('article');
    card.className = 'stock-card';
    card.innerHTML = `
      <h3>${stock.symbol}</h3>
      <p>${stock.note}</p>
      <div class="stock-meta">
        <span>${stock.price}</span>
        <span>${stock.change}</span>
      </div>
    `;
    stockGrid.appendChild(card);
  });
}

function handleSubscribe(event) {
  event.preventDefault();
  const email = document.getElementById('email').value.trim();
  if (!email) return;
  message.textContent = `Thanks! ${email} has been added to the NSE insights list.`;
  form.reset();
}

form.addEventListener('submit', handleSubscribe);
renderStocks();
