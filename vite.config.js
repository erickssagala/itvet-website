import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub project pages are served from /<repository-name>/.
// User/organisation pages (<owner>.github.io) are served from the domain root.
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isUserOrOrganisationPage = repositoryName?.endsWith('.github.io');
const base = process.env.GITHUB_ACTIONS
  ? (isUserOrOrganisationPage ? '/' : `/${repositoryName}/`)
  : '/';

export default defineConfig({
  plugins: [react()],
  base,
});
