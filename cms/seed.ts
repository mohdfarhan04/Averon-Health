import { getPayload } from 'payload'
import config, { serviceSlugs } from './payload.config'
import { articles } from '../frontend/data/articles.js'

const cms = await getPayload({ config })
try {
  for (const article of articles) {
    const found = await cms.find({ collection: 'posts', draft: true, where: { slug: { equals: article.slug } }, limit: 1 })
    if (!found.totalDocs) {
      const service = serviceSlugs.find(slug => slug === article.service)
      if (!service) throw new Error('Unknown service for ' + article.slug)
      await cms.create({ collection: 'posts', data: { ...article, service, _status: 'published' } })
      console.log('Imported', article.slug)
    }
  }
} finally {
  await cms.destroy()
}
