
/**
 * Filter items by search term
 * @param items - Array of items to filter
 * @param searchTerm - Search term to filter by
 * @param searchFields - Fields to search in
 * @returns Filtered array of items
 */
export const filterBySearch = <T extends Record<string, any>>(
  items: T[],
  searchTerm: string,
  searchFields: (keyof T)[]
): T[] => {
  if (!searchTerm.trim()) {
    return items;
  }

  const lowerSearchTerm = searchTerm.toLowerCase();

  return items.filter((item) =>
    searchFields.some((field) => {
      const value = item[field];
      if (value === null || value === undefined) {
        return false;
      }
      return String(value).toLowerCase().includes(lowerSearchTerm);
    })
  );
};

/**
 * Filter items by multiple criteria
 * @param items - Array of items to filter
 * @param filters - Object with filter criteria
 * @returns Filtered array of items
 */
export const filterByCriteria = <T extends Record<string, any>>(
  items: T[],
  filters: Partial<Record<keyof T, any>>
): T[] => {
  return items.filter((item) =>
    Object.entries(filters).every(([key, value]) => {
      if (value === null || value === undefined || value === '') {
        return true;
      }
      return item[key] === value;
    })
  );
};
