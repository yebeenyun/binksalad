import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const windows = process.platform === 'win32';
const projectPython = fileURLToPath(new URL(windows ? '../.venv/Scripts/python.exe' : '../.venv/bin/python', import.meta.url));
export const statementPython = process.env.BINKSALAD_PYTHON || (existsSync(projectPython) ? projectPython : windows ? 'python' : 'python3');
