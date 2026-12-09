import {TextField}                from './models/textField.js';
import {Button}                   from './models/button.js';
import {Select}                   from './models/select.js';
import {OptionSelect}             from './models/optionSelect.js';

import {getButtonFormHtml}        from './views/buttonForm.js';
import {getSelectFormHtml}        from './views/selectForm.js';
import {getOptionsSelectFormHtml} from './views/optionsSelectForm.js';
import {getTextFieldFormHtml}     from './views/textFieldForm.js';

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
let elementsCounter = null;
let optionSelected = null;
let btnAddElement = null;
let typeElementSelect = null;
let tableElementForm = null;
let tableList = null;
let btnHtmlOutput = null;

init();

function init() {
  initGlobalVariables();
  addEventListenerToElements();
  renderElementForm();
  
}

function initGlobalVariables() {
  htmlElements = new Map();
  elementsCounter = 0;
  btnAddElement = document.getElementById("addElement");
  typeElementSelect = document.getElementsByTagName("select")[0];
  tableElementForm = document.getElementsByTagName("table")[0];
  tableList = document.getElementById("elementsList");
  btnHtmlOutput = document.getElementById("htmlOutput");
}

function addEventListenerToElements() {
  typeElementSelect.onchange = renderElementForm;
  btnAddElement.onclick = addElement;
  btnHtmlOutput.onclick = printHtmlOutput;
}

function renderElementForm() {
  optionSelected = typeElementSelect.selectedIndex;

  if(optionSelected !== 0) {
    let renderForm = formForElementsToCreate.get(optionSelected);
    renderForm();
    setVisibilityElementForm(false);
  } else {
    tableElementForm.innerHTML = "";
    setVisibilityElementForm(true);
  }
}

function setVisibilityElementForm(isHidden) {
  tableElementForm.hidden = isHidden;
  btnAddElement.hidden = isHidden;
  setBtnHtmlOutputStatus();
}

function setBtnHtmlOutputStatus() {
  btnHtmlOutput.hidden = htmlElements.size === 0 ? true : false;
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
  let optionsHtml = getOptionsSelectFormHtml(numberOfOptions); /*``;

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
*/
  tableBody.querySelectorAll('tr[name="newOption"]').forEach(row => row.remove());
  tableBody.insertAdjacentHTML("beforeend", optionsHtml);
}

function addElement() {
  let addTypeOfElement = elementsToCreate.get(optionSelected);
  addTypeOfElement();
}

function printHtmlOutput() {
// aquí va el PopUp
}

function addTextFieldElement() {
  let labelTextField = document.getElementById("labelTextField").value;
  let typeTextField = document.getElementById("typeTextField").value;
  let idTextField = document.getElementById("idTextField").value;
  let nameTextField = document.getElementById("nameTextField").value;
  let classesTextField = document.getElementById("classesTextField").value;
  let inputTextObj = new TextField(typeTextField, idTextField, nameTextField, classesTextField, labelTextField);
  let inputTextContainer = inputTextObj.build();

  processNewRow(inputTextObj, inputTextContainer);

  cleanElementForm();
}

function addButtonElement() {
  let typeButton = document.getElementById("typeButton").value;
  let valueButton = document.getElementById("valueButton").value;
  let classesButton = document.getElementById("classesButton").value;
  let buttonObj = new Button(typeButton, valueButton, classesButton);
  let button = buttonObj.build();

  processNewRow(buttonObj, button);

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
  processNewRow(selectObj, selectContainer);

  cleanElementForm();
}

function processNewRow(elementObject, elementToAdd) {
  renderNewRow(elementObject);
  addNewElementToMap(elementToAdd);
}

function addNewElementToMap(htmlElementToAdd) {
  let key = `actions_${elementsCounter}`;
  htmlElements.set(key, htmlElementToAdd);
  ++elementsCounter;
}

function renderNewRow(elementObj) {
  let rowId = `actions_${elementsCounter}`;
  let tableListContent = `
        <tr id="${rowId}">
          <td>${elementObj.getShortDescription()}</td>
          <td>${elementObj.id}</td>
          <td>
            <button id="btn_detail_${elementsCounter}">Detail</button>
            <button id="btn_remove_${elementsCounter}">Delete</button>
          </td>
        </tr>
  `;

  tableList.insertAdjacentHTML("beforeend", tableListContent);

  addEventListenerActions(rowId);
}

function addEventListenerActions(currentRowId) {
  let buttonDetail = document.getElementById(`btn_detail_${elementsCounter}`);
  let buttonRemove = document.getElementById(`btn_remove_${elementsCounter}`);
  let currentRow = document.getElementById(`${currentRowId}`);

  buttonDetail.onclick = () => showElementDetail(currentRowId);
  buttonRemove.onclick = () => processRemoveElementRow(currentRow, currentRowId);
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

function processRemoveElementRow(rowToRemove, keyRowIdToRemove) {
  rowToRemove.remove();
  htmlElements.delete(keyRowIdToRemove);

  setBtnHtmlOutputStatus();
}

function showElementDetail(keyRowId) {
  let elementToShow = htmlElements.get(keyRowId);
  let popUpWindow = window.open();

  popUpWindow.document.body.style.backgroundColor = "#ffffff";
  popUpWindow.document.body.textContent = elementToShow.outerHTML;
}