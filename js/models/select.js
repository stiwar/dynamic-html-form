import {setAttributesToElement} from './../common/attributes.js';

export function Select(id, name, classes, labelText) {
  this.id = id;
  this.name = name;
  this.classes = classes;
  this.labelText = labelText;
}

Select.prototype.getShortDescription = function() {
  return `Select tag`;
}

Select.prototype.build = function() {
  let labelElement = buildLabel(this.id, this.labelText);
  let selectElement = buildSelect(this.id, this.name, this.classes);

  return  buildDivContainer(labelElement, selectElement);
}

Select.prototype.appendOptions = function(selectElement, optionElementsArray) {
  selectElement.append(...optionElementsArray);
}

function buildLabel(idSelect, labelTextContent) {
  let label = document.createElement("label");

  label.setAttribute("for", idSelect);
  label.textContent = labelTextContent;

  return label;
}

function buildSelect(id, name, classes) {
  let select = document.createElement("select");
  let attributesToSetMap = new Map([["id", id], ["name", name], ["class", classes]]);

  setAttributesToElement(select, attributesToSetMap);

  return select;
}

function buildDivContainer(label, select) {
  let divElement = document.createElement("div");

  divElement.appendChild(label);
  divElement.appendChild(select);

  return divElement;
}
