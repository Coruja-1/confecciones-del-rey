import { useMemo } from 'react';
import { getCatalogGroups, type CatalogGroup, type Product } from '@/data/catalog';
import { useI18n } from '@/lib/i18n';

export function useCatalog(): { groups: CatalogGroup[]; products: Product[] } {
  const { lang } = useI18n();
  return useMemo(() => {
    const groups = getCatalogGroups(lang);
    return { groups, products: groups.flatMap((group) => group.products) };
  }, [lang]);
}
