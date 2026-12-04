export function OptionSelect(value, text) {
  this.value = value;
  this.text = text;
}

OptionSelect.prototype.build = function() {
  let option = document.createElement("option");

  option.setAttribute("value", this.value);
  option.textContent = this.text;

  return option;
}