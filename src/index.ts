import _ from 'lodash';

/**
 * Функция, которая переворачивает строку и делает заглавной первую букву
 * @param str - Входная строка
 * @returns Обработанная строка
 */
export function reverseAndCapitalize(str: string): string {
  if (!str || typeof str !== 'string') return '';
  const reversed: string = str.split('').reverse().join('');
  return _.capitalize(reversed);
}

/**
 * Функция, которая находит уникальные элементы в массиве
 * @param arr - Входной массив
 * @returns Массив уникальных элементов
 */
export function uniqueElements<T>(arr: T[]): T[] {
  if (!Array.isArray(arr)) return [];
  return _.uniq(arr);
}

// Для обратной совместимости с CommonJS
module.exports = { reverseAndCapitalize, uniqueElements };