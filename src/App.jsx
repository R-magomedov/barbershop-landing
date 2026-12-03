import Header from './components/Header';
import Hero from './components/Hero';
import DikidiBooking from './components/DikidiBooking';
import PriceList from './components/PriceList';
import Contacts from './components/Contacts';
import Address from './components/Address';
import Footer from './components/Footer';

function App() {
  return (
    <>
      {/* Фиксированная шапка с навигацией */}
      <Header />

      {/* Основной контент с отступом для фиксированного header */}
      <main style={{ paddingTop: '70px' }}>
        <Hero />
        <DikidiBooking />
        <PriceList />
        <Contacts />
        <Address />
      </main>

      <Footer />
    </>
  );
}

export default App;
