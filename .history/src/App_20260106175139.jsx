import Navbar from "./components/navbar/Navbar.jsx";
import Products from "./pages/Products.jsx";

function App() {
  return (
   <>
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <Products />
    </div>
     <div className="min-h-screen bg-gray-100">
      {/* App Header */}
      <header className="bg-blue-600 text-white p-4 text-center text-xl font-bold">
        Product Listing App
      </header>

      {/* Main Content */}
      <main>
        <Products />
      </main>
    </div>
    </>
  );
}

export default App;
