import { Helmet } from 'react-helmet-async';
import { SITE_KEYWORDS, SITE_NAME } from '../../utils/seo';

const SEO = ({
  title = SITE_NAME,
  description = 'Maa Durga Collection — premium ethnic wear crafted with devotion. Traditional Indian clothing and divine beauty for every occasion.',
  keywords = SITE_KEYWORDS,
  image = '/logo.png',
  url,
  type = 'website',
  schema,
}) => {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://maadurgacollection.com';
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
      <meta property="og:site_name" content={SITE_NAME} />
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
