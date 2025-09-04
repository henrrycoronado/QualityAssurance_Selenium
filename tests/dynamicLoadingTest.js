const { By, until } = require('selenium-webdriver');

module.exports = {
  runDynamicLoadingTest: async (driver) => {
    try {
      await driver.get('https://the-internet.herokuapp.com/dynamic_loading/1');
      console.log('Test de Carga Dinámica: Iniciando...');

      await driver.findElement(By.css('#start button')).click();

      const hiddenElement = await driver.findElement(By.css('#finish h4'));
      await driver.wait(until.elementIsVisible(hiddenElement), 10000);

      const text = await hiddenElement.getText();
      if (text === 'Hello World!') {
        console.log('✅ Test de Carga Dinámica: El elemento "Hello World!" apareció correctamente.');
      } else {
        console.log('❌ Test de Carga Dinámica: El texto del elemento no coincide. Texto: ' + text);
      }

    } catch (error) {
      console.error('❌ Error durante el test de Carga Dinámica:', error);
    }
  }
};