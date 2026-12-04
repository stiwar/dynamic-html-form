import {setAttributesToElement} from './../common/attributes.js';

export function TextField(type, id, name, classes, labelText) {
  this.type = type;
  this.id = id;
  this.name = name;
  this.classes = classes;
  this.labelText = labelText;
}

TextField.prototype.getShortDescription = function() {
  return `Input text type ${this.type}`;
}

TextField.prototype.build = function() {
  let labelElement = buildLabel(this.id, this.labelText);
  let inputTextElement = buildInputText(this.type, this.id, this.name, this.classes);

  return  buildDivContainer(labelElement, inputTextElement);
};

function buildLabel(idTextField, labelTextContent) {
  let label = document.createElement("label");
  let labelText = document.createTextNode(labelTextContent);
  
  label.setAttribute("for", idTextField);
  label.appendChild(labelText);

  return label;
}

function buildInputText(type, id, name, classes) {
  let inputText = document.createElement("input");
  let attributesToSetMap = new Map([["type", type], ["id", id], ["name", name], ["class", classes]]);

  setAttributesToElement(inputText, attributesToSetMap);

  return inputText;
}

function buildDivContainer(label, inputText) {
  let divElement = document.createElement("div");

  divElement.appendChild(label);
  divElement.appendChild(inputText);

  return divElement;
}
