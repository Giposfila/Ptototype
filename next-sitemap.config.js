/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://aquatherm-ural.ru',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: ['/api/', '/admin/'] },
    ],
    additionalSitemaps: [
      `${process.env.SITE_URL || 'https://aquatherm-ural.ru'}/server-sitemap.xml`,
    ],
  },
  changefreq: 'weekly',
  priority: 0.7,
  exclude: ['/api/*', '/404'],
  additionalPaths: async (config) => {
    return []
  },
}
