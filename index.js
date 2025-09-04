const { Builder } = require('selenium-webdriver');
const readline = require('readline');
const chrome = require('selenium-webdriver/chrome');

const authTest = require('./tests/authTest');
const dropdownTest = require('./tests/dropdownTest');
const dynamicLoadingTest = require('./tests/dynamicLoadingTest');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const tests = {
  '1': { name: 'Autenticación (Login)', method: authTest.runAuthTest },
  '2': { name: 'Lista Desplegable (Dropdown)', method: dropdownTest.runDropdownTest },
  '3': { name: 'Carga Dinámica', method: dynamicLoadingTest.runDynamicLoadingTest },
};

async function runTest(testMethod) {
  let driver;
  try {
    let options = new chrome.Options();
    options.addArguments('--disable-blink-features=AutomationControlled');
    driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
    await testMethod(driver);
  } catch (error) {
    console.error('Error al ejecutar el test:', error);
  } finally {
    if (driver) {
      await driver.quit();
    }
  }
}

async function runAllTests() {
  console.log('Ejecutando TODOS los tests...');
  for (const key in tests) {
    const test = tests[key];
    console.log(`\n--- ${test.name} ---`);
    await runTest(test.method);
  }
  console.log('\nTodos los tests han sido ejecutados.');
}

function showMenu() {
  console.log('\n--- Selecciona un test para correr ---');
  for (const key in tests) {
    console.log(`${key}. ${tests[key].name}`);
  }
  console.log('-------------------------------------');
  console.log('A. Correr todos los tests');
  console.log('0. Salir');

  rl.question('Ingresa el número o letra del test que quieres ejecutar: ', (answer) => {
    if (answer === '0') {
      console.log('Saliendo del programa.');
      rl.close();
      return;
    }

    if (answer.toUpperCase() === 'A') {
      runAllTests().then(() => {
        showMenu();
      });
    } else {
      const test = tests[answer];
      if (test) {
        console.log(`Ejecutando: ${test.name}`);
        runTest(test.method).then(() => {
          showMenu();
        });
      } else {
        console.log('Opción no válida. Intenta de nuevo.');
        showMenu();
      }
    }
  });
}

showMenu();