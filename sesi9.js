require('chromedriver'); // WAJIB TAMBAH INI

const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('SauceDemo Automation Test', function () {

    this.timeout(60000);

    let driver;

    before(async function () {
        driver = await new Builder()
            .forBrowser('chrome')
            .build();

        await driver.get('https://www.saucedemo.com');
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it('Sukses Login', async function () {

        let username = await driver.findElement(By.css('[data-test="username"]'));
        await username.sendKeys('standard_user');

        let password = await driver.findElement(By.css('[data-test="password"]'));
        await password.sendKeys('secret_sauce');

        let loginBtn = await driver.findElement(By.css('[data-test="login-button"]'));
        await loginBtn.click();

        let appLogo = await driver.wait(
            until.elementLocated(By.className('app_logo')),
            10000
        );

        let logoText = await appLogo.getText();
        assert.strictEqual(logoText, 'Swag Labs');
    });

    it('Urutkan Produk dari A-Z', async function () {

        let dropdown = await driver.wait(
            until.elementLocated(By.css('[data-test="product-sort-container"]')),
            10000
        );

        await dropdown.click();

        let optionAZ = await driver.findElement(By.css('option[value="az"]'));
        await optionAZ.click();

        let firstProduct = await driver.findElement(By.className('inventory_item_name'));
        let productText = await firstProduct.getText();

        assert.strictEqual(productText, 'Sauce Labs Backpack');
    });

});
