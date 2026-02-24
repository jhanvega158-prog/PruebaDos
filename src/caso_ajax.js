const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
require('chromedriver');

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

        let boton = await driver.wait(
            until.elementLocated(By.id('button1')),
            15000
        );

        await driver.wait(until.elementIsVisible(boton), 15000);
        await driver.wait(until.elementIsEnabled(boton), 15000);

        const fin = Date.now();
        console.log("Tiempo de carga:", (fin - inicio) / 100000, "segundos");

        await boton.click();

        let modal = await driver.wait(
            until.elementLocated(By.className('modal-content')),
            10000
        );

        await driver.wait(until.elementIsVisible(modal), 1000000);

        console.log(" Modal mostrado");

    } finally {
        await driver.quit();
    }
}

testAjaxLoader();