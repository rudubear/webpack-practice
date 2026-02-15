// src/index.js

import "./styles.css";
import { greeting } from "./greeting.js";
import odinImage from "./odin.svg";

const image = document.createElement("img");
image.src = odinImage;

document.body.appendChild(image);

let mytext= document.createElement("text");
mytext.innerText = `testing a text ${greeting}` ;
document.body.appendChild(mytext);


console.log(greeting);

