import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = 'BohoBlockPrinted',
  description = 'Luxury handcrafted block print clothing and home decor. Discover artisanal boho fashion, cotton kaftans, resort wear, and handmade home decor. Handcrafted With Soul.',
  keywords = 'boho clothing, hand block print, cotton kaftan, bohemian fashion, beachwear, resort wear',
  image = '/logo.png',
  url,
  type = 'website',
  schema,
}) => {
  const fullTitle = title.includes('BohoBlockPrinted') ? title : `${title} | BohoBlockPrinted`;
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://bohoblockprinted.com';
  const pageUrl = url ? `${siteUrl}${url}` : siteUrl;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={pageUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${siteUrl}${image}`} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="BohoBlockPrinted" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}${image}`} />
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
};

export default SEO;
