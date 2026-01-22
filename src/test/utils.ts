export function hasModuleClass(
  element: HTMLElement,
  className: string,
): boolean {
  return Array.from(element.classList).some(
    (cls) => cls.includes(className) || cls.startsWith(`_${className}_`),
  );
}
