export function getSelectFormHtml() {
  return `<tr>
          <th colspan="2">Set attributes for Select element</th>
        </tr>
        <tr>
          <th>Attribute</th>
          <th>Value(s)</th>
        </tr>
        <tr>
          <td><label for="labelSelect">label: </label></td>
          <td><input type="text" id="labelSelect"></td>
        </tr>
        <tr>
          <td><label for="idSelect">id: </label></td>
          <td><input type="text" id="idSelect"></td>
        </tr>
        <tr>
          <td><label for="nameSelect">name: </label></td>
          <td><input type="text" id="nameSelect"></td>
        </tr>
        <tr>
          <td><label for="classesSelect">classes: </label></td>
          <td><input type="text" id="classesSelect" placeholder="separated by a space"></td>
        </tr>
        <tr> 
          <td><label for="numberOptionsSelect">Number of options (between 1 and 20): </label></td>
          <td><input type="number" id="numberOptionsSelect" min="1" max="20"></td>
        </tr>`;
}
