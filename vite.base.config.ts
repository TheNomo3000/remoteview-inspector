import type { ConfigEnv, Plugin, UserConfig } from 'vite';

export const pluginExposeRenderer = (name: string): Plugin => {
  return {
    name: `@electron-forge/plugin-vite:expose-renderer:${name}`,
    configureServer(server) {
      process.viteDevServers ??= {};
      process.viteDevServers[name] = server;
    },
  };
};

export const getBuildConfig = (env: ConfigEnv<'build'>): UserConfig => {
  const { root, mode, command } = env;
  return {
    root,
    mode,
    build: {
      lib: {
        entry: 'src/main.ts',
        formats: ['cjs'],
        fileName: () => '[name].js',
      },
      rollupOptions: {
        external: ['electron', /^node:/, ...Object.keys('dependencies' in process ? (process as any).dependencies || {} : {})],
      },
      outDir: '.vite/build',
      emptyOutDir: true,
      sourcemap: command === 'serve' ? 'inline' : false,
    },
  };
};

export const getDefineKeys = (names: string[]) => {
  const define: Record<string, string> = {};

  for (const name of names) {
    const DEFINE_KEY = `${name.toUpperCase().replace(/[-/]/g, '_')}_VITE`;
    define[`${DEFINE_KEY}_DEV_SERVER_URL`] = JSON.stringify(process.env[`${DEFINE_KEY}_DEV_SERVER_URL`]);
    define[`${DEFINE_KEY}_NAME`] = JSON.stringify(name);
  }

  return define;
};
