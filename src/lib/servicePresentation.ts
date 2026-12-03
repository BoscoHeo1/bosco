import type { AppService } from '../types';

export type ServiceSort = 'name' | 'category' | 'registered' | 'usage';
const collator = new Intl.Collator('ko', { numeric: true, sensitivity: 'base' });
const categoryOrder = ['학교 행정', '학급운영', '수업&놀이'];
export const categoryName = (value: string) => value?.trim() || '기본';
export function compareCategories(a: string, b: string) {
  const left = categoryName(a), right = categoryName(b);
  const li = categoryOrder.indexOf(left), ri = categoryOrder.indexOf(right);
  return (li < 0 ? categoryOrder.length : li) - (ri < 0 ? categoryOrder.length : ri) || collator.compare(left, right);
}
// 제목이나 문서 ID가 달라도 같은 카테고리는 같은 배경·테두리·아이콘 색을 사용합니다.
export function categoryTone(category: string) {
  switch (categoryName(category).replace(/\s/g, '')) {
    case '학교행정': return 'bg-blue-50 border-blue-200 text-blue-700 dark:bg-blue-950/50 dark:border-blue-800 dark:text-blue-300';
    case '학급운영': return 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-300';
    case '수업&놀이': return 'bg-orange-50 border-orange-200 text-orange-700 dark:bg-orange-950/50 dark:border-orange-800 dark:text-orange-300';
    default: return 'bg-violet-50 border-violet-200 text-violet-700 dark:bg-violet-950/50 dark:border-violet-800 dark:text-violet-300';
  }
}
const numeric = (value: number | undefined) => typeof value === 'number' && Number.isFinite(value) ? value : 0;
export function sortServices(services: AppService[], order: ServiceSort) {
  const byName = (a: AppService, b: AppService) => collator.compare(a.name || '', b.name || '') || collator.compare(a.id, b.id);
  // 원본 수신 자료를 바꾸지 않고 복사본을 정렬합니다.
  return [...services].sort((a, b) => {
    if (order === 'category') return compareCategories(a.category, b.category) || byName(a, b);
    if (order === 'registered') return numeric(b.createdAt) - numeric(a.createdAt) || byName(a, b);
    if (order === 'usage') return numeric(b.clickCount) - numeric(a.clickCount) || byName(a, b);
    return byName(a, b);
  });
}
