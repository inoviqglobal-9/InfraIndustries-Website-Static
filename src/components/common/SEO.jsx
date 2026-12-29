import { Helmet } from 'react-helmet-async';
import { companyConfig } from '../../config/company';

export default function SEO({
  title,
  description,
  path = '/',
  image = '/images/hero/hero-01.webp',
  breadcrumbs = [],
}) {
  const fullTitle = title
    ? `${title} | ${companyConfig.name}`
    : `${companyConfig.name} | Infrastructure & Civil Engineering`;
  const metaDescription = description || companyConfig.description;
  const baseUrl = (companyConfig.websiteUrl || 'https://example.com').replace(/\/$/, '');
  const canonicalUrl = `${baseUrl}${path === '/' ? '' : path}`;
  const ogImage = image.startsWith('http') ? image : `${baseUrl}${image}`;

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: companyConfig.name,
    url: baseUrl,
    description: companyConfig.description,
    logo: `${baseUrl}${companyConfig.logo}`,
    ...(companyConfig.phone ? { telephone: companyConfig.phone } : {}),
    ...(companyConfig.email ? { email: companyConfig.email } : {}),
    ...(companyConfig.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: companyConfig.address,
          },
        }
      : {}),
  };

  const breadcrumbSchema =
    breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.label,
            item: `${baseUrl}${crumb.path === '/' ? '' : crumb.path}`,
          })),
        }
      : null;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={companyConfig.name} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data (verified / configurable details only) */}
      <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      {breadcrumbSchema && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      )}
    </Helmet>
  );
}
