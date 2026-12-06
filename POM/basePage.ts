import { type Page, type Locator } from '@playwright/test';

export type DynamicCatalogSection = 'Lazy Load' | 'Spinner' | 'Slider';

export abstract class BasePage {
  readonly openMenuButton: Locator;
  readonly closeMenuButton: Locator;
  readonly allItemsMenuButton: Locator;
  readonly dynamicCatalogMenuButton: Locator;
  readonly lazyLoadMenuButton: Locator;
  readonly spinnerMenuButton: Locator;
  readonly sliderMenuButton: Locator;
  readonly headerTitle: Locator;

  constructor(protected readonly page: Page) {
    this.openMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.closeMenuButton = page.getByRole('button', { name: 'Close Menu' });
    this.allItemsMenuButton = page.getByRole('button', { name: 'All Items' });
    this.dynamicCatalogMenuButton = page.getByRole('button', { name: 'Dynamic Catalog' });
    this.lazyLoadMenuButton = page.getByRole('button', { name: 'Lazy Load' });
    this.spinnerMenuButton = page.getByRole('button', { name: 'Spinner' });
    this.sliderMenuButton = page.getByRole('button', { name: 'Slider' });
    this.headerTitle = page.getByTestId('title');
  }

  /**
   * Navigate to a URL path
   */
  async navigate(url: string) {
    await this.page.goto(url);
  }

  /**
   * Get the current page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Get the current page URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async goToCart() {
    await this.page.locator(".shopping_cart_container").click();
  }

  /**
   * Open the sidebar navigation menu if it is not already open
   */
  async openMenu() {
    if (!(await this.closeMenuButton.isVisible())) {
      await this.openMenuButton.click();
    }
    await this.dynamicCatalogMenuButton.waitFor({ state: 'visible' });
  }

  /**
   * Open the sidebar menu and expand the Dynamic Catalog submenu
   */
  async openDynamicCatalogMenu() {
    await this.openMenu();
    const isExpanded = await this.dynamicCatalogMenuButton.getAttribute('aria-expanded');
    if (isExpanded !== 'true') {
      await this.dynamicCatalogMenuButton.click();
    }
  }

  /**
   * Navigate to a specific Dynamic Catalog sub-page via the sidebar menu
   */
  async navigateToDynamicCatalogSection(section: DynamicCatalogSection) {
    await this.openDynamicCatalogMenu();
    const sectionButtons: Record<DynamicCatalogSection, Locator> = {
      'Lazy Load': this.lazyLoadMenuButton,
      'Spinner': this.spinnerMenuButton,
      'Slider': this.sliderMenuButton,
    };
    await sectionButtons[section].click();
  }

  /**
   * Navigate back to the main inventory list via the sidebar menu
   */
  async navigateToAllItems() {
    await this.openMenu();
    await this.allItemsMenuButton.click();
  }
}
