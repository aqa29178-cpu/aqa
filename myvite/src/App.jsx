
// import headr from "./component/headr";


// function App() {


//   return (
//     <>
   

// <div>
    
//       <headr
//       home="a"
//       services="h"
//       contectus="j"
//       />
    
//       <Student id="student"
//      name="Rahul"
//       classname="BCA"
//      qualification="Graduate"  
//  name="Priya" class="MCA"  qualification="pass"  
//  name="Amit" class="B.Tech" qualification="pass"
//       />
//       {<Student name="Rahul" class="BCA"  qualification="pass"  /> }
//       { <Student name="Priya" class="MCA"  qualification="pass"  /> }
//       { <Student name="Amit" class="B.Tech" qualification="pass"   /> }
//     </div>
                

//     </>
//   )
// }

// export default App

import Product from "./component/add";
import hero from './assets/hero.png'
import './App.css'

function App() {

  return (
    <>
    <div >
      
    </div>
      <h1>My E-commerce Store</h1>
 {/* <img src={hero} alt="Logo" width="200" /> */}

      <div className="product-box">
      {/* <img src={hero} alt="Logo" width="200" /> */}

        <Product
          name="iPhone 16"
          price={75000}
           image="https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/309729_0_mnt0xu.png"
        />

        <Product
          name="Samsung S25"
          price={65000}
          image="https://tse3.mm.bing.net/th/id/OIP.vbyLm7HDyDHjbCZqCr0THwHaD_?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
        />

        <Product
          name="OnePlus 13"
          price={55000}
          image="https://rukminim2.flixcart.com/image/300/300/xif0q/mobile/w/n/z/13-cph2649-oneplus-resized-original-imahavnqhgnhyukb.jpeg"
        />

      </div>
    </>
  )
}

export default App
