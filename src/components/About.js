import React from "react";

export default function About(props) {
  // const [myStyle, setMyStyle] = useState({
  //   color: "black",
  //   backgroundColor: "white",
   
    // we will use camelcase also in react css
  // });

   let myStyle = {
    color:props.mode ==='dark'?'white':'"#042743"',
    backgroundColor:props.mode ==='dark'?'rgb(36 74 104)':'white',
   
   }

 

 

  return (
    <>
      {/* we will write css like this in react as a object and then set there style. we can use this tyle object more then one place */}
      <div className="container" style={{color:props.mode ==='dark'?'white':"#042743",}}>
        <h2 className="my-2">About Us</h2>
        <div class="accordion" id="accordionExample">
          <div class="accordion-item">
            <h2 class="accordion-header">
              <button
                style={myStyle}
                class="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
              <strong> Analyze your text</strong>
              </button>
            </h2>
            <div
              id="collapseOne"
              class="accordion-collapse collapse show"
              data-bs-parent="#accordionExample"
            >
              <div class="accordion-body" style={myStyle}>
              Texo give you a way to Analyze your text  quickly and efficiently .Be it word count and character count.
              </div>
            </div>
          </div>
          <div class="accordion-item">
            <h2 class="accordion-header">
              <button
                style={myStyle}
                class="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseTwo"
                aria-expanded="false"
                aria-controls="collapseTwo"
              >
              <strong> Free to use</strong>
              </button>
            </h2>
            <div
              id="collapseTwo"
              class="accordion-collapse collapse"
              data-bs-parent="#accordionExample"
            >
              <div class="accordion-body" style={myStyle}>
               Texo is a free character count tool that provide instant character count and word count statics for a given text. 
              </div>
            </div>
          </div>
          <div class="accordion-item">
            <h2 class="accordion-header">
              <button
                style={myStyle}
                class="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseThree"
                aria-expanded="false"
                aria-controls="collapseThree"
              >
              <strong> Browser compatible </strong>
              </button>
            </h2>
            <div
              id="collapseThree"
              class="accordion-collapse collapse"
              data-bs-parent="#accordionExample"
            >
              <div class="accordion-body" style={myStyle}>
              This word count software works in any browser such as Chrome, Firefox,Internet Explorar,Safari tec.It is easy to use
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
