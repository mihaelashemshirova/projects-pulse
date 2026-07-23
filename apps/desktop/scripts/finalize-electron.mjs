import { rename, rm } from 'node:fs/promises';

for (const name of ['main', 'preload', 'scanner', 'superbrain']) {
  await rm(`dist-electron/${name}.cjs`, { force: true });
  await rename(`dist-electron/${name}.js`, `dist-electron/${name}.cjs`);
}

let main = await import('node:fs/promises').then((fs) => fs.readFile('dist-electron/main.cjs', 'utf8'));
main = main.replace(/require\((['"])\.\/scanner\1\)/g, "require('./scanner.cjs')");
main = main.replace(/require\((['"])\.\/superbrain\1\)/g, "require('./superbrain.cjs')");
await import('node:fs/promises').then((fs) => fs.writeFile('dist-electron/main.cjs', main));
