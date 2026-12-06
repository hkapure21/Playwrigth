import { test, expect } from '../Fixtures/my-fixtures';

test.describe('Dynamic Catalog @smoke @regression', () => {
  test('Lazy Load renders initial batch and loads remaining items on scroll', async ({
    page,
    inventoryPage,
    dynamicCatalogPage,
    dynamicCatalogData,
  }) => {
    const { title, initialItemCount, initialPlaceholderCount, totalItemCount } = dynamicCatalogData.lazyLoad;

    await inventoryPage.open();
    await dynamicCatalogPage.openLazyLoad();

    await expect(page).toHaveURL(/.*dynamic-catalog-lazy-load\.html/);
    await expect(dynamicCatalogPage.headerTitle).toHaveText(title);
    await expect(dynamicCatalogPage.lazyLoadContainer).toBeVisible();
    await expect(dynamicCatalogPage.lazyLoadItemImages).toHaveCount(initialItemCount);
    await expect(dynamicCatalogPage.lazyLoadPlaceholders).toHaveCount(initialPlaceholderCount);

    await expect(async () => {
      await dynamicCatalogPage.scrollToLoadMoreItems();
      await expect(dynamicCatalogPage.lazyLoadPlaceholders).toHaveCount(0);
    }).toPass({ timeout: 10000 });

    await expect(dynamicCatalogPage.lazyLoadItemImages).toHaveCount(totalItemCount);
    await expect(dynamicCatalogPage.lazyLoadItemPrices).toHaveCount(totalItemCount);
  });

  test('Spinner displays loading status before rendering catalog grid', async ({
    page,
    inventoryPage,
    dynamicCatalogPage,
    dynamicCatalogData,
  }) => {
    const { title, itemCount, expectedProduct } = dynamicCatalogData.spinner;

    await inventoryPage.open();
    await dynamicCatalogPage.openSpinner();

    await expect(page).toHaveURL(/.*dynamic-catalog-spinner\.html/);
    await expect(dynamicCatalogPage.headerTitle).toHaveText(title);
    await expect(dynamicCatalogPage.spinnerStatus).toBeVisible();
    await expect(dynamicCatalogPage.spinnerGrid).toBeHidden();

    await expect(dynamicCatalogPage.spinnerGrid).toBeVisible();
    await expect(dynamicCatalogPage.spinnerStatus).toBeHidden();
    await expect(dynamicCatalogPage.spinnerItemImages).toHaveCount(itemCount);
    await expect(dynamicCatalogPage.spinnerItemPrices).toHaveCount(itemCount);
    await expect(dynamicCatalogPage.getSpinnerProduct(expectedProduct.name)).toBeVisible();
  });

  test('Slider switches displayed product and active dot state on click', async ({
    page,
    inventoryPage,
    dynamicCatalogPage,
    dynamicCatalogData,
  }) => {
    const { title, dotCount, initialProduct, slidesToSelect } = dynamicCatalogData.slider;

    await inventoryPage.open();
    await dynamicCatalogPage.openSlider();

    await expect(page).toHaveURL(/.*dynamic-catalog-slider\.html/);
    await expect(dynamicCatalogPage.headerTitle).toHaveText(title);
    await expect(dynamicCatalogPage.sliderContainer).toBeVisible();
    await expect(dynamicCatalogPage.sliderDots).toHaveCount(dotCount);

    await expect(dynamicCatalogPage.sliderItemName).toHaveText(initialProduct.name);
    await expect(dynamicCatalogPage.sliderItemPrice).toHaveText(initialProduct.price!);
    await expect(dynamicCatalogPage.getSliderDot(initialProduct.name)).toHaveAttribute('aria-current', 'true');

    let previousProduct = initialProduct;
    for (const targetProduct of slidesToSelect) {
      await dynamicCatalogPage.selectSlide(targetProduct.name);

      await expect(dynamicCatalogPage.sliderItemName).toHaveText(targetProduct.name);
      await expect(dynamicCatalogPage.sliderItemPrice).toHaveText(targetProduct.price!);
      await expect(dynamicCatalogPage.sliderItemImage).toHaveAttribute('alt', targetProduct.name);
      await expect(dynamicCatalogPage.getSliderDot(targetProduct.name)).toHaveAttribute('aria-current', 'true');
      await expect(dynamicCatalogPage.getSliderDot(previousProduct.name)).toHaveAttribute('aria-current', 'false');

      previousProduct = targetProduct;
    }
  });
});
