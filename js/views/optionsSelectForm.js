export function getOptionsSelectFormHtml(optionsNumber) {
  let optionsTagHtml = ``;

  for(let i = 1; i <= optionsNumber; i++) {
    optionsTagHtml += `
        <tr name="newOption">
          <td><label for="textOption${i}">text option ${i}: </label></td>
          <td><input type="text" id="textOption${i}"></td>
        </tr>
        <tr name="newOption">
          <td><label for="valueOption${i}">value option ${i}: </label></td>
          <td><input type="text" id="valueOption${i}"></td>
        </tr>`
  }

  return optionsTagHtml;
}