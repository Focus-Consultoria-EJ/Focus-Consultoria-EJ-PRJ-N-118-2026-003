import logo from '../../assets/logos/ExpandAzul.webp';

function urlAbsoluta(value, base) {
  if (!value || !base) return undefined;
  return new URL(value, base).href;
}

export default function PageMetadata({
  title,
  description,
  noindex = false,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  breadcrumbs = [],
  schema,
}) {
  const pageUrl = typeof window === 'undefined'
    ? undefined
    : `${window.location.origin}${window.location.pathname}`;
  const imageUrl = urlAbsoluta(image, pageUrl);
  const logoUrl = urlAbsoluta(logo, pageUrl);
  const breadcrumbSchema = breadcrumbs.length > 0 && pageUrl
    ? {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: urlAbsoluta(item.path, pageUrl),
        })),
      }
    : null;
  const structuredData = pageUrl && !noindex
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            name: 'Expand Jr.',
            url: window.location.origin,
            logo: logoUrl,
          },
          {
            '@type': 'WebSite',
            name: 'Expand Jr.',
            url: window.location.origin,
            inLanguage: 'pt-BR',
          },
          ...(breadcrumbSchema ? [breadcrumbSchema] : []),
          ...(schema ? [schema] : []),
        ],
      }
    : null;

  const safeStructuredData = structuredData
    ? JSON.stringify(structuredData).replace(/</g, '\\u003c')
    : null;

  return (
    <>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      {pageUrl && !noindex && <link rel="canonical" href={pageUrl} />}
      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
      {pageUrl && <meta property="og:url" content={pageUrl} />}
      <meta property="og:site_name" content="Expand Jr." />
      <meta property="og:type" content={type} />
      {imageUrl && <meta property="og:image" content={imageUrl} />}
      {title && <meta name="twitter:card" content={imageUrl ? 'summary_large_image' : 'summary'} />}
      {title && <meta name="twitter:title" content={title} />}
      {description && <meta name="twitter:description" content={description} />}
      {imageUrl && <meta name="twitter:image" content={imageUrl} />}
      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === 'article' && author && <meta property="article:author" content={author} />}
      {safeStructuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeStructuredData }}
        />
      )}
    </>
  );
}
