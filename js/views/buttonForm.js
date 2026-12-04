export function getButtonFormHtml() {
    return `<tr>
          <th colspan="2">Set attributes for button element</th>
        </tr>
        <tr>
          <th>Attribute</th>
          <th>Value(s)</th>
        </tr>
        <tr>
          <td><label for="typeButton">type: </label></td>
          <td>
            <select id="typeButton">
              <option value="button">button</option>
              <option value="submit">submit</option>
            </select>
          </td>
        </tr>
        <tr>
          <td><label for="valueButton">value: </label></td>
          <td><input type="text" id="valueButton"></td>
        </tr>
        <tr>
          <td><label for="classesButton">classes: </label></td>
          <td><input type="text" id="classesButton" placeholder="separated by a space"></td>
        </tr>`;
}