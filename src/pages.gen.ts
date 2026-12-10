// deno-fmt-ignore-file
// biome-ignore-all format: generated types do not need formatting
// prettier-ignore
import type { PathsForPages, GetConfigResponse, SearchCodecsForPages } from 'waku/router';

// prettier-ignore
import type { getConfig as File_IndexIndex_getConfig } from './pages/(index)/index';
// prettier-ignore
import type { getConfig as File_Slug_getConfig } from './pages/[slug]';
// prettier-ignore
import type { getConfig as File_Qr_getConfig } from './pages/qr';
// prettier-ignore
import type { getConfig as File_Layout_getConfig } from './pages/_layout';

// prettier-ignore
type Page =
| ({ path: '/' } & GetConfigResponse<typeof File_IndexIndex_getConfig>)
| ({ path: '/[slug]' } & GetConfigResponse<typeof File_Slug_getConfig>)
| ({ path: '/qr' } & GetConfigResponse<typeof File_Qr_getConfig>);

// prettier-ignore
type Layout =
| ({ path: '/' } & Awaited<ReturnType<typeof File_Layout_getConfig>>);

// prettier-ignore
declare module 'waku/router' {
  interface RouteConfig {
    paths: PathsForPages<Page>;
  }
  interface CreatePagesConfig {
    pages: Page;
    layouts: Layout;
  }
  interface SearchCodecsConfig extends SearchCodecsForPages<Page> {}
}
