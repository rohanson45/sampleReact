import React, {useState} from 'react'


export default function TextForm(props) {
const handleUpClick = () => {
   let newText = text.toUpperCase();
    setText(newText)
    props.showAlert("converted to UpperCase!", "success")
}
const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText)
     props.showAlert("converted to LowerCase!", "success")
}
const handleClearClick = () => {
    let newText = '';
    setText(newText) 
     props.showAlert("Cleared all", "success")
}

const handleOnChange = (event) => {
   
    setText(event.target.value)
}

const handleCopy = () => {
    console.log("i am copy");
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
     props.showAlert("Copied to Clipboard!", "success")
}

const handleExtraSpaces = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "))
     props.showAlert("Removed All Spaces", "success")
}
    const [text, setText] = useState('');
  return (
    <>
<div className='container' style={{color :props.mode === 'dark'?'white':'#042743'}}>
    <h2>{props.heading}</h2>
<div className="mb-3">
<textarea className="form-control" value = {text} onChange={handleOnChange} style={{backgroundColor: props.mode === 'dark'?'grey':'white', color: props.mode === 'dark'?'white':'black'}} id="myBox" rows="8"></textarea>
</div>
<button className="btn btn-primary mx-3 my-2" onClick={handleUpClick}>Convert to UpperCase</button>
<button className="btn btn-primary mx-3" onClick={handleLoClick}>Convert to LowerCase</button>
<button className="btn btn-primary mx-3" onClick={handleClearClick}>Clear Text</button>
<button className="btn btn-primary mx-3" onClick={handleCopy}>Copy Text</button>
<button className="btn btn-primary mx-3" onClick={handleExtraSpaces}>Remove Extra Space</button>
</div>
<div className="container my-3" style={{color :props.mode === 'dark'?'white':'#042743'}}>
    <p>{text.split(" ").length} <b> Words </b>{text.length} <b>characters</b> </p>
    <p>{0.008 * text.split(" ").length} Minutes Read</p>
    <h2>Preview</h2>
    <p>{text}</p>
</div>
</>
  )
}
