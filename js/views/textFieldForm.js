export function getTextFieldFormHtml() {
  return `<tr>
          <th colspan="2">Set attributes for text field</th>
        </tr>
        <tr>
          <th>Attribute</th>
          <th>Value(s)</th>
        </tr>
        <tr>
          <td><label for="labelTextField">label: </label></td>
          <td><input type="text" id="labelTextField"></td>
        </tr>
        <tr>
          <td><label for="typeTextField">type: </label></td>
	  <td>
            <select id="typeTextField">
              <option value="text">text</option>
              <option value="password">password</option>
            </select>
          </td>
        </tr>
        <tr>
          <td><label for="idTextField">id: </label></td>
          <td><input type="text" id="idTextField"></td>
        </tr>
        <tr>
          <td><label for="nameTextField">name: </label></td>
          <td><input type="text" id="nameTextField"></td>
        </tr>
        <tr>
          <td><label for="classesTextField">classes: </label></td>
          <td><input type="text" id="classesTextField" placeholder="separated by a space"></td>
        </tr>`;
}
