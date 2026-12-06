import { type Page, type Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class DynamicCatalogPage extends BasePage {
  // Lazy Load locators
  readonly lazyLoadContainer: Locator;
  readonly lazyLoadItemImages: Locator;
  readonly lazyLoadItemPrices: Locator;
  readonly lazyLoadPlaceholders: Locator;
  readonly lazyLoadSentinel: Locator;

  // Spinner locators
  readonly spinnerContainer: Locator;
  readonly spinnerStatus: Locator;
  readonly spinnerGrid: Locator;
  readonly spinnerItemImages: Locator;
  readonly spinnerItemPrices: Locator;

  // Slider locators
  readonly sliderContainer: Locator;
  readonly sliderItem: Locator;
  readonly sliderItemImage: Locator;
  readonly sliderItemName: Locator;
  readonly sliderItemPrice: Locator;
  readonly sliderDots: Locator;

  constructor(page: Page) {
    super(page);

    this.lazyLoadContainer = page.getByTestId('dynamic-catalog-lazy-load-container');
    this.lazyLoadItemImages = this.lazyLoadContainer.getByRole('img');
    this.lazyLoadItemPrices = this.lazyLoadContainer.getByText(/^\$\d+\.\d{2}$/);
    this.lazyLoadPlaceholders = this.lazyLoadContainer.getByText('Loading…');
    this.lazyLoadSentinel = page.getByTestId('dynamic-catalog-lazy-load-sentinel');

    this.spinnerContainer = page.getByTestId('dynamic-catalog-spinner-container');
    this.spinnerStatus = page.getByRole('status', { name: 'Loading' });
    this.spinnerGrid = page.getByTestId('dynamic-catalog-spinner-grid');
    this.spinnerItemImages = this.spinnerGrid.getByRole('img');
    this.spinnerItemPrices = this.spinnerGrid.getByText(/^\$\d+\.\d{2}$/);

    this.sliderContainer = page.getByTestId('dynamic-catalog-slider-container');
    this.sliderItem = page.getByTestId('dynamic-catalog-slider-item');
    this.sliderItemImage = page.getByTestId('dynamic-catalog-slider-item-img');
    this.sliderItemName = page.getByTestId('dynamic-catalog-slider-item-name');
    this.sliderItemPrice = page.getByTestId('dynamic-catalog-slider-item-price');
    this.sliderDots = page.getByRole('button', { name: /^Show / });
  }

  /**
   * Open Dynamic Catalog -> Lazy Load from the sidebar menu
   */
  async openLazyLoad() {
    await this.navigateToDynamicCatalogSection('Lazy Load');
  }

  /**
   * Scroll the lazy-load sentinel into view to trigger loading the next batch of items
   */
  async scrollToLoadMoreItems() {
    await this.lazyLoadSentinel.scrollIntoViewIfNeeded();
  }

  /**
   * Open Dynamic Catalog -> Spinner from the sidebar menu
   */
  async openSpinner() {
    await this.navigateToDynamicCatalogSection('Spinner');
  }

  /**
   * Get locator for a specific product card title inside the spinner grid
   */
  getSpinnerProduct(productName: string): Locator {
    return this.spinnerGrid.getByText(productName, { exact: true });
  }

  /**
   * Open Dynamic Catalog -> Slider from the sidebar menu
   */
  async openSlider() {
    await this.navigateToDynamicCatalogSection('Slider');
  }

  /**
   * Get the slider dot button locator for a specific product name
   */
  getSliderDot(productName: string): Locator {
    return this.page.getByRole('button', { name: `Show ${productName}` });
  }

  /**
   * Select a slide by clicking its dot button for the target product
   */
  async selectSlide(productName: string) {
    await this.getSliderDot(productName).click();
  }
}
