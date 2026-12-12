import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Hrishik Arora, game developer',
    short_name: 'Hrishik Arora',
    description:
      'Game developer building mobile games, web games and playable ads in Unity, Godot, Phaser and Three.js.',
    start_url: '/',
    display: 'browser',
    background_color: '#0b0d10',
    theme_color: '#0b0d10',
    icons: [{ src: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  }
}
