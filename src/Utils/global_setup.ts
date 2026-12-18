// global-setup.ts
import fs from 'fs';
import path from 'path';

export default async () => {
  fs.rmSync(path.join(process.cwd(), 'auth-state'), { recursive: true, force: true });
};