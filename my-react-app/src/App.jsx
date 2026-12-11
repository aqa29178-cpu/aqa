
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

// function Header() {
//   return <h1>Welcome to My Website</h1>;
// }

// function Footer() {
//   return <p>This is my website footer .</p>;
// }

// function App() {
//   return (
//     <div>
//       <Header />
//       <h2>Hello React!</h2>
//       <Footer />
//     </div>
//   );
// }

// export default App;

// function Student(props) {
//   return (
//     <div>
//       <h2>Student Name: {props.name}</h2>
//       <p>Course: {props.course}</p>
//     </div>
//   );
// }

// function App() {
//   return (
//     <div>
//       <Student name="Rahul" course="BCA" />
//       <Student name="Priya" course="MCA" />
//       <Student name="Amit" course="B.Tech" />
//     </div>
//   );
// }

// export default App;
// function Student({ name, course }) {
//   return (
//     <div>
//       <h2>{name}</h2>
//       <p>{course}</p>
//     </div>
//   );
// }
function App() {
  const a = 10;
  const b = 200;
  const student=" hello";

  return (
    <div>
      <h1>Sum: {a + b}</h1>
      <h2>Multiply: {a * b}</h2>
      <h1>hello:{a*b}</h1>
      <h1>hii:{a/b}</h1>
      <h1>name{student}</h1>
    </div>
  );
}

export default App;


