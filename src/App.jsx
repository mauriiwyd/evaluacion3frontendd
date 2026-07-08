import { useState } from 'react'
import Header from './components/Header'
import PhotoCapture from './components/PhotoCapture'
import AnalysisResult from './components/AnalysisResult'
import FoodHistory from './components/FoodHistory'
import './index.css'

function App() {
  const [history, setHistory] = useState([])
  const [currentAnalysis, setCurrentAnalysis] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  // Simula el envío de la foto a la IA
  const handlePhotoCapture = (photoData) => {
    setIsAnalyzing(true)
    setCurrentAnalysis(null)
    
    // Simulamos un retraso de la API de IA
    setTimeout(() => {
      const mockResult = {
        id: Date.now(),
        foodName: "Plato de Salmón con Vegetales",
        calories: 450,
        macros: {
          protein: "35g",
          carbs: "15g",
          fat: "25g"
        },
        date: new Date().toLocaleDateString(),
        photoUrl: photoData // Usualmente sería una URL temporal
      }
      setCurrentAnalysis(mockResult)
      setIsAnalyzing(false)
    }, 2000)
  }

  // Guarda el resultado en el historial
  const handleSaveToHistory = () => {
    if (currentAnalysis) {
      setHistory([currentAnalysis, ...history])
      setCurrentAnalysis(null) // Resetea la vista para tomar otra foto
    }
  }

  // Permite descartar y tomar otra foto
  const handleDiscard = () => {
    setCurrentAnalysis(null)
  }

  return (
    <div className="app-container">
      <Header />
      
      <main className="main-content">
        <section className="capture-section">
          <h2>Analiza tu comida</h2>
          {!currentAnalysis && !isAnalyzing && (
            <PhotoCapture onCapture={handlePhotoCapture} />
          )}

          {isAnalyzing && (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>La IA está analizando tu comida...</p>
            </div>
          )}

          {currentAnalysis && (
            <AnalysisResult 
              data={currentAnalysis} 
              onSave={handleSaveToHistory}
              onDiscard={handleDiscard}
            />
          )}
        </section>

        <section className="history-section">
          <FoodHistory items={history} />
        </section>
      </main>
    </div>
  )
}

export default App
