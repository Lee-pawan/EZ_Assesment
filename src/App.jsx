import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Statistics from './components/Statistics';
import Services from './components/Services';
import Video from './components/Video';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Statistics />
        <Services />
        <Video />
        <Contact />
      </main>
    </div>
  );
}

export default App;
