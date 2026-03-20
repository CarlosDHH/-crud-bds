const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const outputFilename = 'proyecto_info.txt';
let output = '';

function append(text) {
  output += text + '\n\n';
}

function appendFile(title, filePath) {
  append(`=== ${title} ===`);
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    append(content);
  } catch (err) {
    append(`[Error reading file or file does not exist: ${filePath}]`);
  }
}

function appendDir(title, dirPath) {
  append(`=== ${title} ===`);
  try {
    const files = fs.readdirSync(dirPath);
    for (const file of files) {
      const fullPath = path.join(dirPath, file);
      if (fs.statSync(fullPath).isFile()) {
        append(`--- ${fullPath} ---`);
        const content = fs.readFileSync(fullPath, 'utf8');
        append(content);
      }
    }
  } catch (err) {
    append(`[Error reading dir or dir does not exist: ${dirPath}]`);
  }
}

function appendDirRecursive(title, dirPath) {
  append(`=== ${title} ===`);
  function readRec(currentPath) {
    try {
      const entries = fs.readdirSync(currentPath, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(currentPath, entry.name);
        if (entry.isDirectory()) {
          readRec(fullPath);
        } else {
          append(`--- ${fullPath} ---`);
          const content = fs.readFileSync(fullPath, 'utf8');
          append(content);
        }
      }
    } catch(err) {
      append(`[Error reading: ${currentPath}]`);
    }
  }
  readRec(dirPath);
}

// 1. Estructura completa
append('=== 1. Estructura completa de carpetas y archivos ===');
try {
  // Using tree command in windows
  const treeApp = execSync('tree /A /F app').toString();
  const treeSrc = execSync('tree /A /F src').toString();
  append('Estructura de app:\n' + treeApp);
  append('Estructura de src:\n' + treeSrc);
} catch (e) {
  append('Error al generar el arbol.');
}

// 2, 3, 4. factory, selector, response
appendFile('2. src/repositories/repository.factory.js', 'src/repositories/repository.factory.js');
appendFile('3. src/middleware/databaseSelector.js', 'src/middleware/databaseSelector.js');
appendFile('4. src/utils/response.js', 'src/utils/response.js');

// 5. mysql
appendDir('5. Archivos en src/repositories/mysql/', 'src/repositories/mysql');

// 6. mongodb, firebase, supabase
appendDir('6. Archivos en src/repositories/mongodb/', 'src/repositories/mongodb');
appendDir('6. Archivos en src/repositories/firebase/', 'src/repositories/firebase');
appendDir('6. Archivos en src/repositories/supabase/', 'src/repositories/supabase');

// 7. controllers
appendDir('7. Archivos en src/controllers/', 'src/controllers');

// 8. services
appendDir('8. Archivos en src/services/', 'src/services');

// 9. route handlers (recursive)
appendDirRecursive('9. Route handlers en app/api/', 'app/api');

// 10. Schema MySQL
append('=== 10. Schema MySQL ===');
try {
  const sql = fs.readFileSync('northwind_merged.sql', 'utf8');
  const tables = ['customers', 'employees', 'orders', 'products', 'suppliers', 'purchase_orders'];
  for (const table of tables) {
    // Basic regex to find CREATE TABLE for these tables
    const regex = new RegExp(`CREATE\\s+TABLE\\s+\`?${table}\`?\\s*\\([\\s\\S]*?;`, 'i');
    const match = sql.match(regex);
    if (match) {
      append(`Schema para ${table}:`);
      append(match[0]);
    } else {
      append(`[No se encontro CREATE TABLE para ${table}]`);
    }
  }
} catch (e) {
  append('[Error leyendo northwind_merged.sql]');
}

// 11. package.json
appendFile('11. package.json', 'package.json');

// 12. database connection files
appendDir('12. Archivos de conexion a base de datos en src/database/', 'src/database');

fs.writeFileSync(outputFilename, output);
console.log(`Archivo generado exitosamente: ${outputFilename}`);
