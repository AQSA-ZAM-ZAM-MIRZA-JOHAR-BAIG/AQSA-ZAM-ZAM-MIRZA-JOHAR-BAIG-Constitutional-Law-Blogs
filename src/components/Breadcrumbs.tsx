import Link from 'next/link';
import { SITE_URL } from '@/lib/seo';

interface BreadcrumbItem {
  label: string;
  href: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const schemaList = items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 2,
    "name": item.label,
    "item": `${SITE_URL}${item.href}`
  }));

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${SITE_URL}/`
      },
      ...schemaList
    ]
  };

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-400">
        <li>
          <Link href="/" className="transition hover:text-indigo-300">Home</Link>
        </li>
        {items.map((item, index) => (
          <li key={item.href} className="flex items-baseline gap-2">
            <span aria-hidden="true">/</span>
            {index === items.length - 1 ? (
              <span className="font-medium text-slate-200" aria-current="page">{item.label}</span>
            ) : (
              <Link href={item.href} className="transition hover:text-indigo-300">{item.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
