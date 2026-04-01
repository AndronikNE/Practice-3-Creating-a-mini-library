import _ from 'lodash';

/**
 * Функция, которая переворачивает строку и делает заглавной первую букву
 */
export function reverseAndCapitalize(str) {
  if (!str || typeof str !== 'string') return '';
  const reversed = str.split('').reverse().join('');
  return _.capitalize(reversed);
}

/**
 * Функция, которая находит уникальные элементы в массиве
 */
export function uniqueElements(arr) {
  if (!Array.isArray(arr)) return [];
  return _.uniq(arr);
}