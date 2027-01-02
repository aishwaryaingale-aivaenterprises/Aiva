import { productsData } from '@/data/products';
import { CATEGORIES } from '@/data/categories';
import { guidesData } from '@/data/guides';
import { cropReportsData } from '@/data/cropReports';

export const dynamic = 'force-static';

const BASE_URL = 'https://www.aivaenterprises.com';

export default function sitemap() {
  const staticRoutes = [
    { url: `${BASE_URL}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/products`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/guides`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/crop-reports`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/why-aiva`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/case-studies`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/pomegranate-juice-concentrate`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/papaya-slice-dice`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/ginger-garlic-paste`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/jamun-pulp`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms-of-trade`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const categoryRoutes = CATEGORIES.map((slug) => ({
    url: `${BASE_URL}/products/${slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const productRoutes = productsData.map((product) => ({
    url: `${BASE_URL}/products/${product.slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const guideRoutes = guidesData.map((guide) => ({
    url: `${BASE_URL}/guides/${guide.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const cropReportRoutes = cropReportsData.map((report) => ({
    url: `${BASE_URL}/crop-reports/${report.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...guideRoutes,
    ...cropReportRoutes,
  ];
}
