import { useEffect } from 'react';
import { siteData } from '../data/site';

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${siteData.name}` : `${siteData.name} · ${siteData.title}`;
  }, [title]);
}
