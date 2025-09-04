const { By, until } = require('selenium-webdriver');

module.exports = {
  runDropdownTest: async (driver) => {
    try {
      await driver.get('https://the-internet.herokuapp.com/dropdown');
      console.log('Test de Dropdown: Iniciando...');

      const option1 = await driver.findElement(By.css('option[value="1"]'));
      await option1.click();

      const isSelected = await option1.isSelected();
      if (isSelected) {
        console.log('✅ Test de Dropdown: La opción "Option 1" fue seleccionada correctamente.');
      } else {
        console.log('❌ Test de Dropdown: Falló al seleccionar la opción "Option 1".');
      }

    } catch (error) {
      console.error('❌ Error durante el test de Dropdown:', error);
    }
  }
};