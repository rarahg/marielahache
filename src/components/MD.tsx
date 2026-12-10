import { createMarkdown } from '@prncss-xyz/react-utils/node'

import { A } from './elements/A'
import { Blockquote } from './elements/Blockquote'
import { H1, H2, H3 } from './elements/Heading'
import { Ol, Ul } from './elements/list'
import { P } from './elements/P'
import { Small, Sub, Sup } from './elements/Small'

const { createMD } = createMarkdown({
	fontFamily: 'playfair',
	getFontCss: async () => '',
	shikiThemes: { dark: 'github-dark', light: 'github-light' },
})

export const MD = createMD({
	a: A,
	blockquote: Blockquote,
	h1: H1,
	h2: H2,
	h3: H3,
	ol: Ol,
	p: P,
	small: Small,
	sub: Sub,
	sup: Sup,
	ul: Ul,
})
