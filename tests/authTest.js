const { Builder, By, Key, until } = require('selenium-webdriver');

module.exports = {
  runAuthTest: async (driver) => {
    try {
      await driver.get('https://the-internet.herokuapp.com/login');
      console.log('Test de Autenticación: Iniciando...');

      await driver.findElement(By.id('username')).sendKeys('tomsmith');
      await driver.findElement(By.id('password')).sendKeys('SuperSecretPassword!');
      await driver.findElement(By.css('button[type="submit"]')).click();

      await driver.wait(until.urlContains('/secure'), 5000);
      const message = await driver.findElement(By.id('flash')).getText();
      if (message.includes('You logged into a secure area!')) {
        console.log('✅ Test de Autenticación: ¡Pasó!');
      } else {
        console.log('❌ Test de Autenticación: ¡Falló!');
      }

    } catch (error) {
      console.error('❌ Error durante el test de Autenticación:', error);
    }
  }
};