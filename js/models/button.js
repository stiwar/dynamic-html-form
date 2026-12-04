import {setAttributesToElement} from './../common/attributes.js';

export function Button(type, value, classes) {
  this.type = type;
  this.value = value;
  this.classes = classes;
}

Button.prototype.getShortDescription = function() {
  return `Button type ${this.type}`;
}

Button.prototype.build = function() {
  let button = document.createElement("input");
  let attributesToSetMap = new Map([["type", this.type], ["value", this.value], ["class", this.classes]]);

  setAttributesToElement(button, attributesToSetMap);

  return button;
}
