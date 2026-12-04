export function setAttributesToElement(element, attributesMap) {
  attributesMap.forEach( (value, key) => {
    if(value !== undefined) {
      element.setAttribute(key, value);
    }
  });
}
