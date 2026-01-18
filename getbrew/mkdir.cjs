const fs = require('fs').promises;

async function mkdir(directoryPath) {
  try {
    await fs.mkdir(directoryPath, { recursive: true });
    console.log(`Directory '${directoryPath}' created successfully!`);
  } catch (error) {
    console.error('Failed to create directory:', error);
  }
}
module.exports = { mkdir }
