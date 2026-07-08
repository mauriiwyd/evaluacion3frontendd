import React from 'react';

function AnalysisResult({ data, onSave, onDiscard }) {
  return (
    <div className="analysis-result">
      <h3>Resultado de la IA:</h3>
      <h2 style={{ color: 'var(--primary-color)', margin: '10px 0' }}>
        {data.foodName}
      </h2>
      <p style={{ fontSize: '1.2rem' }}>Total: <strong>{data.calories} kcal</strong></p>
      
      <div className="macros-grid">
        <div className="macro-item">
          <span className="macro-label">Proteínas</span>
          <span className="macro-value">{data.macros.protein}</span>
        </div>
        <div className="macro-item">
          <span className="macro-label">Carbohidratos</span>
          <span className="macro-value">{data.macros.carbs}</span>
        </div>
        <div className="macro-item">
          <span className="macro-label">Grasas</span>
          <span className="macro-value">{data.macros.fat}</span>
        </div>
      </div>

      <div className="action-buttons">
        <button className="btn-discard" onClick={onDiscard}>Descartar</button>
        <button className="btn-save" onClick={onSave}>Guardar en Historial</button>
      </div>
    </div>
  );
}

export default AnalysisResult;
