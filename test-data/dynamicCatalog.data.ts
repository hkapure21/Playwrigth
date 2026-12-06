import { productsData } from './products.data';
import { ProductInfo } from '../types/testData';

export const dynamicCatalogData = {
  lazyLoad: {
    title: 'Dynamic Catalog - Lazy Load',
    initialItemCount: 8,
    initialPlaceholderCount: 4,
    totalItemCount: 24,
  },
  spinner: {
    title: 'Dynamic Catalog - Spinner',
    itemCount: 6,
    expectedProduct: productsData.sauceLabsBikeLight,
  },
  slider: {
    title: 'Dynamic Catalog - Slider',
    dotCount: 6,
    initialProduct: productsData.sauceLabsBikeLight,
    slidesToSelect: [
      productsData.sauceLabsBackpack,
      productsData.sauceLabsFleeceJacket,
    ] satisfies ProductInfo[],
  },
};
