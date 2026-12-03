import type { AppService } from '../types';

export type SortDirection = 'asc' | 'desc';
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
    case '학교행정': return 'bg-[#f5f7fa] border-[#dce3ec] text-[#526b8a] dark:bg-[#202733] dark:border-[#354357] dark:text-[#b0c1d7]';
    case '학급운영': return 'bg-[#f5f8f6] border-[#dde6df] text-[#587464] dark:bg-[#222c27] dark:border-[#3b4b41] dark:text-[#b6cbbc]';
    case '수업&놀이': return 'bg-[#faf8f4] border-[#e8e1d6] text-[#8a7050] dark:bg-[#302a23] dark:border-[#514537] dark:text-[#d3c1a6]';
    default: return 'bg-[#f8f6fa] border-[#e3dfe9] text-[#766386] dark:bg-[#2b2531] dark:border-[#493e53] dark:text-[#cabbd8]';
  }
}
const numeric = (value: number | undefined) => typeof value === 'number' && Number.isFinite(value) ? value : 0;
export function sortServices(services: AppService[], order: ServiceSort, direction: SortDirection = order === 'registered' || order === 'usage' ? 'desc' : 'asc') {
  const byName = (a: AppService, b: AppService) => collator.compare(a.name || '', b.name || '') || collator.compare(a.id, b.id);
  // 원본 수신 자료를 바꾸지 않고 복사본을 정렬합니다.
  const factor = direction === 'asc' ? 1 : -1;
  return [...services].sort((a, b) => {
    if (order === 'category') return factor * compareCategories(a.category, b.category) || byName(a, b);
    if (order === 'registered') return factor * (numeric(a.createdAt) - numeric(b.createdAt)) || byName(a, b);
    if (order === 'usage') return factor * (numeric(a.clickCount) - numeric(b.clickCount)) || byName(a, b);
    return factor * byName(a, b);
  });
}
