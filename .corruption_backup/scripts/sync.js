const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const packages = ['core', 'ui', 'supabase'];

function runCommand(command, cwd) {
  console.log(`Running: ${command} in ${cwd}`);
  execSync(command, { stdio: 'inherit', cwd });
}

function sync() {
  packages.forEach((pkg) => {
    const pkgPath = path.resolve(__dirname, '..', 'packages', pkg);
    if (!fs.existsSync(pkgPath)) {
      console.warn(`Package directory not found: ${pkgPath}`);
      return;
    }
    runCommand('pnpm install', pkgPath);
    runCommand('pnpm build', pkgPath);
  });
}

sync();
