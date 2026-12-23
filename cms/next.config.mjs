import { withPayload } from '@payloadcms/next/withPayload'
export default withPayload({
  devIndicators: false,
  distDir: process.env.AVERON_NEXT_DIST_DIR || '.next',
  turbopack: { root: import.meta.dirname },
})
