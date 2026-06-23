import "./App.css";
import Main from "./main.js";
import Header from "./header.js";
import Footer from "./footer.js";

function App() {
  return (
    <>
      <meta name="description" content="Description" />
      <meta name="og:title" content="Open Graph Title" />
      <meta name="og:description" content="Open Graph Description" />
      <meta name="og:image" content="/image.jpg" />
      <div className="page">
        <Header />
        <Main />
        <Footer />
      </div>
    </>
  );
}

export default App;
