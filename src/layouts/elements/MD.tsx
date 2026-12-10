import { createMarkdown } from '@prncss-xyz/react-utils/node'

import { A } from './A'
import { Blockquote } from './Blockquote'
import { H1, H2, H3 } from './Heading'
import { Li, Ol, Ul } from './list'
import { P } from './P'
import { Small, Sub, Sup } from './Small'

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
	li: Li,
	ol: Ol,
	p: P,
	small: Small,
	sub: Sub,
	sup: Sup,
	ul: Ul,
})
