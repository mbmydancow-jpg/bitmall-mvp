import React from 'react';
import './Ticker.css';

const PromoTicker = () => {
  return (
    <div className="promo-ticker">
      <span className="font-bold">Info:</span> Dapatkan bonus deposit hingga 10% untuk pengguna baru! 
      <span className="ml-4 cursor-pointer" onClick={(e) => e.target.parentElement.style.display='none'}>&times;</span>
    </div>
  );
};

const TestimonialTicker = () => {
  const testimonials = [
    { icon: 'fas fa-trophy', text: 'ID 7215 berhasil meraih hadiah 1.5 ETH!' },
    { icon: 'fas fa-money-bill-wave', text: 'ID 9827 berhasil melakukan penarikan sebesar $50,000 USDT!' },
    { icon: 'fas fa-star', text: '"Trading di BITMALL sangat menguntungkan!" - Pengguna 1001' },
    { icon: 'fas fa-gem', text: 'ID 6523 memenangkan 0.2 BTC dalam event terbaru kami!' }
  ];

  return (
    <div className="testimonial-ticker">
      <div className="ticker-move-right">
        {[...testimonials, ...testimonials].map((item, index) => (
          <span key={index} className="ticker-item">
            <i className={`${item.icon} gold-text`}></i> {item.text}
          </span>
        ))}
      </div>
    </div>
  );
};

const MarketTicker = () => {
  const markets = [
    { symbol: 'BTC', price: '$65,123.45', change: '▲', color: 'text-green-500' },
    { symbol: 'ETH', price: '$3,876.90', change: '▲', color: 'text-green-500' },
    { symbol: 'USDT', price: '$1.00', change: '▲', color: 'text-green-500' },
    { symbol: 'BNB', price: '$589.12', change: '▼', color: 'text-red-500' },
    { symbol: 'ADA', price: '$0.4567', change: '▲', color: 'text-green-500' },
    { symbol: 'XRP', price: '$0.485', change: '▼', color: 'text-red-500' },
    { symbol: 'DOGE', price: '$0.125', change: '▲', color: 'text-green-500' }
  ];

  return (
    <div className="market-ticker">
      <div className="ticker-move">
        {[...markets, ...markets].map((item, index) => (
          <span key={index} className="ticker-item">
            {item.symbol} <span className={`${item.color} ml-2`}>{item.change} {item.price}</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export { PromoTicker, TestimonialTicker, MarketTicker };
