import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'POWER CLOTHES — Women’s Fashion',
    short_name: 'POWER',
    description: 'Style Your Power. Define Your Style. Contemporary women’s ethnic, western, casual, party, traditional, and seasonal fashion.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8EDE4',
    theme_color: '#17100E',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
