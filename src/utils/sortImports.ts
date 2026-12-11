import { getAndValidateConfig } from './getAndValidateConfig';
import { groupLines } from './groupLines';
import { joinMapToFlatArray } from './joinMapToFlatArray';
import { splitImportsAndNonImports } from './splitImportsAndNonImports';

export const sortImports = (text: string) => {
  const configArray = getAndValidateConfig();
  const lines = text.split('\n');
  const { importLines, nonImportLines } = splitImportsAndNonImports(lines);

  // if no imports are detected, just stop
  if (!importLines.filter((line) => line).length) {
    return;
  }

  const linesMap = groupLines(importLines, configArray);
  const sortedImportLines = joinMapToFlatArray(linesMap, configArray)
    .filter((line, index, array) => !(!line && array[index + 1] === "")); // remove multiple empty lines in a row

  const result = [...sortedImportLines, ...nonImportLines];

  return result.join('\n');

};
