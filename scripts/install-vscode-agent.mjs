import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';

const workspaceRoot = process.cwd();
const sourcePath = path.join(
  workspaceRoot,
  '.github',
  'agents',
  'apex-forge-transcendent.agent.md',
);

function getDefaultPromptsDir() {
  const homeDir = os.homedir();

  if (process.platform === 'darwin') {
    return path.join(homeDir, 'Library', 'Application Support', 'Code', 'User', 'prompts');
  }

  if (process.platform === 'win32') {
    const appDataDir = process.env.APPDATA ?? path.join(homeDir, 'AppData', 'Roaming');
    return path.join(appDataDir, 'Code', 'User', 'prompts');
  }

  const configHome = process.env.XDG_CONFIG_HOME ?? path.join(homeDir, '.config');
  return path.join(configHome, 'Code', 'User', 'prompts');
}

async function main() {
  const targetDir = process.env.VSCODE_USER_PROMPTS_DIR || getDefaultPromptsDir();
  const targetPath = path.join(targetDir, path.basename(sourcePath));

  await fs.access(sourcePath);
  await fs.mkdir(targetDir, { recursive: true });

  const agentContent = await fs.readFile(sourcePath, 'utf8');
  await fs.writeFile(targetPath, agentContent, 'utf8');

  console.log(`Installed Apex Forge Transcendent agent to ${targetPath}`);
}

main().catch(error => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});