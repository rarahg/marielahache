// deno-fmt-ignore-file
// biome-ignore format: generated types do not need formatting
// prettier-ignore
import type { PathsForPages, GetConfigResponse, SearchCodecsForPages } from 'waku/router';

// prettier-ignore
import type { getConfig as File_IndexIndex_getConfig } from './pages/(index)/index';
// prettier-ignore
import type { getConfig as File_Slug_getConfig } from './pages/[slug]';
// prettier-ignore
import type { getConfig as File_Root_getConfig } from './pages/_root';
// prettier-ignore
import type { getConfig as File_Qr_getConfig } from './pages/qr';

// prettier-ignore
type Page =
| ({ path: '/' } & GetConfigResponse<typeof File_IndexIndex_getConfig>)
| ({ path: '/[slug]' } & GetConfigResponse<typeof File_Slug_getConfig>)
| ({ path: '/_root' } & GetConfigResponse<typeof File_Root_getConfig>)
| ({ path: '/qr' } & GetConfigResponse<typeof File_Qr_getConfig>);

// prettier-ignore
type Layout =
| { path: '/' };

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
