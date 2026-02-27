import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MovieRow from './components/MovieRow'
import Footer from './components/Footer'
import { MOVIE_CATEGORIES } from './services/omdbApi'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Hero />
        <div className="movie-rows">
          {MOVIE_CATEGORIES.map((category) => (
            <MovieRow 
              key={category.title}
              title={category.title}
              query={category.query}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default App
