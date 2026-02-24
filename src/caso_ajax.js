const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
require('chromedriver');

async function esperarElemento(driver, locator, tiempo = 10000) {
    let elemento = await driver.wait(until.elementLocated(locator), tiempo);
    await driver.wait(until.elementIsVisible(elemento), tiempo);
    await driver.wait(until.elementIsEnabled(elemento), tiempo);
    return elemento;
}

async function testAjaxLoader() {

    let options = new chrome.Options();
    options.addArguments('--disable-notifications');
    options.excludeSwitches(['enable-logging']);

    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    try {
        await driver.manage().window().maximize();
        await driver.get('https://webdriveruniversity.com/Ajax-Loader/index.html');

        const inicio = Date.now();

        let boton = await esperarElemento(driver, By.id('button1'), 15000);

        const fin = Date.now();
        console.log("Tiempo de carga:", (fin - inicio) / 1000, "segundos");

        await boton.click();

        let modal = await esperarElemento(driver, By.className('modal-content'), 10000);

        console.log(" Modal mostrado correctamente");

    } finally {
        await driver.quit();
    }
}

testAjaxLoader();