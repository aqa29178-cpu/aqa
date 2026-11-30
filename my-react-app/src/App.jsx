
// function App() {
//   return (
//     <div>
//       <h1>Hello World!</h1>
//       <h2>Welcome to React JS</h2>
//       <p>My first React website.</p>
//     </div>
//   );
// }

// export default App;

function Header() {
  return <h1>Welcome to My Website</h1>;
}

function Footer() {
  return <p>This is my website footer .</p>;
}

function App() {
  return (
    <div>
      <Header />
      <h2>Hello React!</h2>
      <Footer />
    </div>
  );
}

export default App;

