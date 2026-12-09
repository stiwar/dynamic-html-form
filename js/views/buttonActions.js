export function getButtonActionsHtml(elementObject, rowId, suffix) {
    return `
        <tr id="${rowId}">
          <td>${elementObject.getShortDescription()}</td>
          <td>${elementObject.id}</td>
          <td>
            <button id="btn_detail_${suffix}">Detail</button>
            <button id="btn_remove_${suffix}">Delete</button>
          </td>
        </tr>
  `
}