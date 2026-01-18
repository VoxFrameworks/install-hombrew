import { mkdir } from './mkdir.cjs';
import { exec } from 'child_process';

mkdir('./output/brew')

const command = 'curl -L https://github.com/Homebrew/brew/tarball/master | tar xz --strip 1 -C ./output/brew'
exec(command, (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`Standard Error: ${stderr}`);
  }
  console.log(`Standard Output: ${stdout}`);
});
