import React from 'react';

function FoodHistory({ items }) {
  if (!items || items.length === 0) {
    return (
      <div className="food-history">
        <h2>Historial de Comidas</h2>
        <p className="empty-history">Aún no has analizado ninguna comida hoy. ¡Sube una foto!</p>
      </div>
    );
  }

  return (
    <div className="food-history">
      <h2>Historial de Comidas</h2>
      <ul className="history-list">
        {items.map((item) => (
          <li key={item.id} className="history-item">
            <div className="item-info">
              <h4>{item.foodName}</h4>
              <span className="item-date">{item.date}</span>
            </div>
            <div className="item-calories">
              {item.calories} kcal
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FoodHistory;
