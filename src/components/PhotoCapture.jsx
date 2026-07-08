import React from 'react';

function PhotoCapture({ onCapture }) {
  const handleSimulateCapture = () => {
    // Simulamos que se subió una foto.
    // En una app real, esto usaría la API de la cámara o un <input type="file" />
    onCapture("simulated_photo_url.jpg");
  };

  return (
    <div className="photo-capture">
      <div className="camera-placeholder" onClick={handleSimulateCapture}>
        <p>📸 Clic aquí para tomar foto a tu comida</p>
      </div>
      <button className="btn-capture" onClick={handleSimulateCapture}>
        Analizar con IA
      </button>
    </div>
  );
}

export default PhotoCapture;
