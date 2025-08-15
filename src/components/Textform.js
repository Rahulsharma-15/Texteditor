import React,{useState} from "react";
import "./textform.css"



export default function Textform(props) {
const handleUpClick = ()=>{
  let newText = text.toUpperCase()
 
  //If we want to change something then we will use the setText function
  setText(newText)
};

const handleLowClick = ()=>{
  let lowerText = text.toLowerCase()
  setText(lowerText)
};

const handleClear = ()=>{
  let clear = ""
  setText(clear)
};

const handleCopy = ()=>{
let text = document.getElementById("myBox")
text.select();
document.getSelection().removeAllRanges(); //it is use to remove selected text
navigator.clipboard.writeText(text.value)
}



const handleOnChange = (event)=>{
  setText(event.target.value) //if we want to write somethinge then we have to use onchange function
}

  const [text,setText] = useState("");
  return (
    <>
    <div className="container" style= {{color:props.mode==='dark'?'white':'black'}}>

   
    <h4> {props.heading}</h4>
     
        <div className="mb-2">
          <label htmlFor="myBox" className="form-label">
           
          </label>
          <textarea className="form-control" value={text} style= {{backgroundColor:props.mode==='dark'?'#13466e':'white',color:props.mode==='dark'?'white':'042743'}} onChange={handleOnChange} id="myBox" rows="8"></textarea>
        </div>
        <button className="btn btn-primary" style={{border:'2px solid black'}} onClick={handleUpClick}>Convert to upper case</button>
        <button className="btn btn-primary mx-3 my-3" style={{border:'2px solid black'}}  onClick={handleLowClick}>Convert to lower case</button>
        <button className="btn btn-primary mx-3 my-3" style={{border:'2px solid black'}} onClick={handleClear}>Clear text</button>
        <button className="btn btn-primary mx-3 my-3" style={{border:'2px solid black'}} onClick={handleCopy}>Copy text</button>
      
        </div>
        <div className="container my-3" style= {{color:props.mode==='dark'?'white':'black'}}>
          <h2>Your text summary</h2>
          <p>{text.split(/ \s+ /).filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
          <p>{0.008*text.split(" ").filter((element)=>{return element.length!==0}).length} minutes takes to read </p>
          <h3>Preview</h3>
          <p>{text.length>0 ? text : "Nothing to preview"}</p>
        </div>
    </>
  );
}
