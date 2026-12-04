import {TextField} from './models/textField.js';
import {Button} from './models/button.js';
import {Select} from './models/select.js';
import {OptionSelect} from './models/optionSelect.js';

import {getButtonFormHtml} from './views/buttonForm.js';
import {getSelectFormHtml} from './views/selectForm.js';
import {getTextFieldFormHtml} from './views/textFieldForm.js';

const formForElementsToCreate = new Map([
         [1, renderTextFieldForm],
         [2, renderButtonForm],
         [3, renderSelectForm]
      ]);

const elementsToCreate = new Map([
         [1, addTextFieldElement],
         [2, addButtonElement],
         [3, addSelectElement]
      ]);

let htmlElements = null;
let optionSelected = null;
let btnAddElement = null;
let typeElementSelect = null;
let tableElementForm = null;
let tableList = null;

init();

function init() {
  initGlobalVariables();
  addEventListenerToElements();
  renderElementForm();
  
}

function initGlobalVariables() {
  htmlElements = [];
  btnAddElement = document.getElementById("addElement");
  typeElementSelect = document.getElementsByTagName("select")[0];
  tableElementForm = document.getElementsByTagName("table")[0];
  tableList = document.getElementById("elementsList");
}

function addEventListenerToElements() {
  typeElementSelect.onchange = renderElementForm;
  btnAddElement.onclick = addElement;
}

function renderElementForm() {
  optionSelected = typeElementSelect.selectedIndex;

  if(optionSelected !== 0) {
    let renderForm = formForElementsToCreate.get(optionSelected);
    renderForm();
    setVisibilityElementForm("visible");
  } else {
    tableElementForm.innerHTML = "";
    setVisibilityElementForm("hidden");
  }
}

function setVisibilityElementForm(attributeValue) {
  tableElementForm.style.visibility = attributeValue;
  btnAddElement.style.visibility = attributeValue;
}

function renderTextFieldForm() {
  let tableContent = getTextFieldFormHtml();

  tableElementForm.innerHTML = tableContent;
}

function renderButtonForm () {
  let tableContent = getButtonFormHtml();

  tableElementForm.innerHTML = tableContent;
}

function renderSelectForm() {
  let tableContent = getSelectFormHtml();
  let elementNumbers = null;

  tableElementForm.innerHTML = tableContent;

  elementNumbers = document.getElementById("numberOptionsSelect");
  elementNumbers.onchange = function() {
    renderOptions(this.value);
  }
}

function renderOptions(numberOfOptions) {
  const tableBody = tableElementForm.querySelector("tbody");
  let optionsHtml = ``;

  for(let i = 1; i <= numberOfOptions; i++) {
    optionsHtml += `
        <tr name="newOption">
          <td><label for="textOption${i}">text option ${i}: </label></td>
          <td><input type="text" id="textOption${i}"></td>
        </tr>
        <tr name="newOption">
          <td><label for="valueOption${i}">value option ${i}: </label></td>
          <td><input type="text" id="valueOption${i}"></td>
        </tr>`
  }

  tableBody.querySelectorAll('tr[name="newOption"]').forEach(row => row.remove());
  tableBody.insertAdjacentHTML("beforeend", optionsHtml);
}

function addElement() {
  let addTypeOfElement = elementsToCreate.get(optionSelected);
  addTypeOfElement();
}

function addTextFieldElement() {
  let labelTextField = document.getElementById("labelTextField").value;
  let typeTextField = document.getElementById("typeTextField").value;
  let idTextField = document.getElementById("idTextField").value;
  let nameTextField = document.getElementById("nameTextField").value;
  let classesTextField = document.getElementById("classesTextField").value;
  let inputTextObj = new TextField(typeTextField, idTextField, nameTextField, classesTextField, labelTextField);
  let inputText = inputTextObj.build();

  renderNewRow(inputTextObj);

  htmlElements.push(inputText);
  cleanElementForm();
}

function addButtonElement() {
  let typeButton = document.getElementById("typeButton").value;
  let valueButton = document.getElementById("valueButton").value;
  let classesButton = document.getElementById("classesButton").value;
  let buttonObj = new Button(typeButton, valueButton, classesButton);
  let button = buttonObj.build();

  renderNewRow(buttonObj);

  htmlElements.push(button);
  cleanElementForm();
}

function addSelectElement() {
  let labelSelect = document.getElementById("labelSelect").value;
  let idSelect = document.getElementById("idSelect").value;
  let nameSelect = document.getElementById("nameSelect").value;
  let classesSelect = document.getElementById("classesSelect").value;
  let selectObj = new Select(idSelect, nameSelect, classesSelect, labelSelect);
  let selectContainer = selectObj.build();

  appendOptionsToSelectElement(selectObj, selectContainer);
  renderNewRow(selectObj);

  htmlElements.push(selectContainer);
  cleanElementForm();
}

function renderNewRow(elementObj) {
  let tableListContent = `
        <tr> 
          <td>${elementObj.getShortDescription()}</td>
          <td>${elementObj.id}</td>
          <td>
            <button id="">Detail</button>
            <button id="">Remove</button>
          </td>
        </tr>
  `;

  tableList.insertAdjacentHTML("beforeend", tableListContent);
}

function cleanElementForm() {
  typeElementSelect.value = "";
  renderElementForm();
}

function appendOptionsToSelectElement(selectObject, selectDivElement) {
  let selectElement = selectDivElement.lastElementChild;
  let options = [];
  let rows = document.getElementsByName("newOption");

  for(let i = 0, j = 0; i < rows.length / 2; i++, j += 2) {
    let textOption = rows[j].lastElementChild.firstElementChild.value;
    let valueOption = rows[j].nextElementSibling.lastElementChild.firstElementChild.value;

    let optionObj = new OptionSelect(valueOption, textOption);
    options.push(optionObj.build());
  }

  selectObject.appendOptions(selectElement, options);
}
