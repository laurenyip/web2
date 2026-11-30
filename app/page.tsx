import type { Metadata } from 'next'

import Work from '../src/pages/Work'
import { buildPageMetadata } from './metadata'

export const metadata: Metadata = buildPageMetadata({
  description:
    'lauren yip is a design engineer, artist, and explorer, currently based in vancouver, bc.',
  path: '/',
  image: '/images/home/og-preview-v3.png',
})

export default function Page() {
  return <Work />
}
