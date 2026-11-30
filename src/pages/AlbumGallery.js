'use client'

import React, { useCallback, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Navbar from '../components/layout/Navbar'
import WorstCaseToggle from '../components/dev/WorstCaseToggle'
import { useDataset, WORST_ALBUMS } from '../data/worstCase'
import './App.css'
import './AlbumGallery.css'

const GROOVE_RATIOS = [0.22, 0.32, 0.42, 0.52, 0.62, 0.72, 0.82]

/** Albums — edit tracks, thoughts, and links in this list */
const ALBUMS = [
  {
    id: '52nd-street',
    artist: 'Billy Joel',
    image: '/images/albums/52nd-street.jpg',
    link: 'https://open.spotify.com/album/1HmCO8VK98AU6EXPOjGYyI',
    tracks: ['Rosalinda\'s Eyes', 'Zanzibar']
  },
  {
    id: 'pogues-peace-and-love',
    artist: 'The Pogues',
    image: '/images/albums/pogues-peace-and-love.jpg',
    link: 'https://open.spotify.com/album/3tXDO01loDIUNfOWqBK4XD',
    tracks: ['Misty Morning, Albert Bridge', 'Lorelei'],
  },
  {
    id: 'naked',
    artist: 'Talking Heads',
    image: '/images/albums/naked.jpg',
    link: 'https://open.spotify.com/album/45wuU0jx8Lh0x3Xy8qJ5KP',
    tracks: ['The Facts of Life']
  },
  {
    id: 'bts-hyyh-pt2',
    artist: 'BTS',
    image: '/images/albums/bts-hyyh-pt2.jpg',
    link: 'https://open.spotify.com/album/4XUjT19ECh20zKV0R0ZCT1',
    tracks: ['Run', 'Butterfly', 'Autumn Leaves'],
  },
  {
    id: 'you-seem-pretty-sad',
    artist: 'Olivia Rodrigo',
    image: '/images/albums/you-seem-pretty-sad.jpg',
    link: 'https://open.spotify.com/album/18qJgKH8dyYe2RRp6TbnNY',
    tracks: ['maggots for brains', 'cigarette smoke', 'honeybee'],
  },
  {
    id: 'london-calling',
    artist: 'The Clash',
    image: '/images/about/favorites/music/clash.jpg',
    link: 'https://en.wikipedia.org/wiki/London_Calling',
    tracks: ['The Guns of Brixton', 'Lost in the Supermarket'],
  },
  {
    id: 'stop-making-sense',
    artist: 'Talking Heads',
    image: '/images/about/favorites/music/sms.jpg',
    link: 'https://letterboxd.com/laurenyip/film/stop-making-sense/',
    tracks: ['Heaven', 'This Must Be the Place', 'Genius of Love'],
    thought: 'please let me watch this in a theatre before i die',
  },
  {
    id: 'graceland',
    artist: 'Paul Simon',
    image: '/images/about/favorites/music/graceland.jpg',
    link: 'https://open.spotify.com/album/6WgGWYw6XXQyLTsWt7tXky',
    tracks: ['Diamonds on the Soles of Her Shoes'],
    thought: 'A PERFECT ALBUM',
  },
  {
    id: 'your-name',
    artist: 'RADWIMPS',
    image: '/images/about/favorites/music/yn.jpg',
    link: 'https://open.spotify.com/album/4qApTp9557qYZzRLEih4uP',
    tracks: ['no skips'],
  },
  {
    id: 'encore',
    artist: 'Joe Hisaishi',
    image: '/images/albums/encore.jpg',
    link: 'https://open.spotify.com/album/1xcyRQYdFJ3zHOdCiucghn',
    tracks: ["One Summer's Day", 'Ashitaka and San', 'Summer'],
  },
  {
    id: 'the-bends',
    artist: 'Radiohead',
    image: '/images/albums/the-bends.jpg',
    link: 'https://open.spotify.com/album/641E4wTo4033NjhsWlgrAc',

  },
  {
    id: 'ok-computer',
    artist: 'Radiohead',
    image: '/images/albums/ok-computer.jpg',
    link: 'https://open.spotify.com/album/6dVIqQRBqpZIbA1s2Km3Rj',
  },
  {
    id: 'in-rainbows',
    artist: 'Radiohead',
    image: '/images/albums/in-rainbows.jpg',
    link: 'https://open.spotify.com/album/5vkqprenCBwEekWpPIdRYQ',

  },
  {
    id: 'first-band-on-moon',
    artist: 'The Cardigans',
    image: '/images/albums/first-band-on-moon.jpg',
    link: 'https://open.spotify.com/album/0YI7QPNUGq8NTB6Nd8nWfd',
    tracks: ['Lovefool', 'Your New Cuckoo'],
    
  },
  {
    id: 'sour',
    artist: 'Olivia Rodrigo',
    image: '/images/albums/sour.jpg',
    link: 'https://open.spotify.com/album/6s84UzGEzBDJ0uFddkl5M9',
    tracks: ['favorite crime', 'good 4 u'],
    thought: 'special',
  },
  {
    id: 'guts',
    artist: 'Olivia Rodrigo',
    image: '/images/albums/guts.jpg',
    link: 'https://open.spotify.com/album/4Z5fXuoMdB2cv30qJZI7m',
    tracks: ['love is embarrassing', 'vampire'],
    thought: 'i am the girl i\'ve always been',
  },
  {
    id: 'on-the-corner',
    artist: 'Miles Davis',
    image: '/images/albums/on-the-corner.jpg',
    link: 'https://open.spotify.com/album/4K7w2LiKZz0CyHXl6OtkOu',
 

  },
  {
    id: 'disintegration',
    artist: 'The Cure',
    image: '/images/albums/disintegration.jpg',
    link: 'https://open.spotify.com/album/0L5FVlA7lYy5Fc0RP18oMj',
    tracks: ['Untitled, Lullaby'],
  },
  {
    id: 'lets-dance',
    artist: 'David Bowie',
    image: '/images/albums/lets-dance.jpg',
    link: 'https://open.spotify.com/album/2yIwhWAH9M3r9ZQ0S7w0VI',
    tracks: [ 'China Girl'],
    
  },
  {
    id: 'pogues-grace',
    artist: 'The Pogues',
    image: '/images/albums/pogues-grace.jpg',
    link: 'https://open.spotify.com/album/4V92Puney9WxGPecKtLG4L',
    tracks: ['Fairytale of New York',  'The Broad Majestic Shannon'],
    thought: 'Irish folk-punk Christmas — accordion and chaos.',
  },
  {
    id: 'my-love-is-cool',
    artist: 'Wolf Alice',
    image: '/images/albums/my-love-is-cool.jpg',
    link: 'https://open.spotify.com/album/0k5PHXVakV1aq3UmacxELa',
    tracks: ['Bros', 'The Wonderwhy'],
    
  },
  {
    id: 'pang',
    artist: 'Caroline Polachek',
    image: '/images/albums/pang.jpg',
    link: 'https://open.spotify.com/album/4ClyeVlAKJJViIyfVW0yQD',
    tracks: [ "So Hot You're Hurting My Feelings", 'Pang'],
  
  },
  {
    id: 'desire',
    artist: 'Caroline Polachek',
    image: '/images/albums/desire.jpg',
    link: 'https://open.spotify.com/album/22PkV1Le9P3X4RY4xtmK0q',
    tracks: ['Desire, I want to turn into you', 'Sunset'],
    
  },
  {
    id: 'melodrama',
    artist: 'Lorde',
    image: '/images/albums/melodrama.jpg',
    link: 'https://open.spotify.com/album/1EWpZzB4gOjw0vqsxU8fgl',
    tracks: ['Green Light', 'The Louvre', 'Perfect Places']
    
  },
  {
    id: 'cranberries',
    artist: 'The Cranberries',
    image: '/images/albums/cranberries.jpg',
    link: 'https://open.spotify.com/album/0AP5O47kJWlaKVnnybKvQI',
    tracks: ['Linger', 'Dreams', 'Sunday'],
 
  },
  {
    id: 'tapestry',
    artist: 'Carole King',
    image: '/images/albums/tapestry.jpg',
    link: 'https://open.spotify.com/album/12n11cgnpjXKLeqrnIERoS',
    tracks: ["It's Too Late", "You've Got a Friend"],

  },
  {
    id: 'remain-in-light',
    artist: 'Talking Heads',
    image: '/images/albums/remain-in-light.jpg',
    link: 'https://open.spotify.com/album/1JvXxLsm0PxlGH4LXzqMGq',
    tracks: ['Once in a Lifetime', 'Crosseyed and Painless', 'The Great Curve'],
    
  },
  {
    id: 'speaking-in-tongues',
    artist: 'Talking Heads',
    image: '/images/albums/speaking-in-tongues.jpg',
    link: 'https://open.spotify.com/album/78MM8HrabEGPLVWaJkM2t1',
    tracks: ['Burning Down the House', 'This Must Be the Place', 'Swamp'],
    thought: 'bought the disc in Vienna'
  },
  {
    id: 'bol4-red-diary',
    artist: 'BOL4',
    image: '/images/albums/bol4-red-diary.jpg',
    link: 'https://open.spotify.com/album/0d3mf5fBaIBbozCgeEI9AE',
    tracks: ['Some'],

  },
  {
    id: 'bts-tear',
    artist: 'BTS',
    image: '/images/albums/bts-tear.jpg',
    link: 'https://open.spotify.com/album/4NIqCxqP9o8Tp6tGLBqd8O',
    tracks: ['Magic Shop', 'Love Maze', '134340'],
    
  },
  {
    id: 'name-of-love',
    artist: 'cinema staff',
    image: '/images/albums/name-of-love.jpg',
    link: 'https://open.spotify.com/album/1ISP5p4p9DKnw7LUIpoSjA',
    
  },
  {
    id: 'ella-louis-verve',
    artist: 'Ella Fitzgerald & Louis Armstrong',
    image: '/images/albums/ella-louis-verve.jpg',
    link: 'https://open.spotify.com/album/2uqlkJu6vckJahCsp6Hfcn',
    tracks: ['Under a Blanket of Blue', 'Cheek to Cheek', 'Stompin\' at the Savoy'], 
  },
  {
    id: 'fear-of-music',
    artist: 'Talking Heads',
    image: '/images/albums/fear-of-music.jpg',
    link: 'https://open.spotify.com/album/5dVZpNJraoqCo3BssinMoo',
    tracks: ['Heaven', 'Life During Wartime', 'Cities'],
  },
  {
    id: 'yours-truly',
    artist: 'Ariana Grande',
    image: '/images/albums/yours-truly.jpg',
    link: 'https://open.spotify.com/album/2VSBGJ8bUuNgmOYXHIQagM',
    tracks: ['Daydreaming', 'Honeymoon Avenue', 'Tattooed Heart'],
  }, 
  {
    id: 'ningen-kaika',
    artist: 'RADWIMPS',
    image: '/images/albums/ningen-kaika.jpg',
    link: 'https://open.spotify.com/album/5TZ0bVy0tqIriXse4qk1HY',

    thought: 'underrated',
  },
  {
    id: 'essex-honey',
    artist: 'Blood Orange',
    image: '/images/albums/essex-honey.jpg',
    link: 'https://open.spotify.com/album/5RUma3H9uzDLXxwT7JzTel',
  },
  {
    id: 'pure-heroine',
    artist: 'Lorde',
    image: '/images/albums/pure-heroine.jpg',
    link: 'https://open.spotify.com/album/0rmhjUgoVa17LZuS8xWQ3v',
    tracks: ['Ribs', 'A World Alone', '400 Lux'],
  },
  {
    id: 'negro-swan',
    artist: 'Blood Orange',
    image: '/images/albums/negro-swan.jpg',
    link: 'https://open.spotify.com/album/7bvmGyFDwpHNRRRZJ0AHvn',
  },
  {
    id: '1989',
    artist: 'Taylor Swift',
    image: '/images/albums/1989.jpg',
    link: 'https://open.spotify.com/album/5fy0X0JmZRZnVa2UEicIOl',
    tracks: ['How You Get The Girl', 'Clean', 'Style'],
  },
  {
    id: 'dopamine',
    artist: 'BØRNS',
    image: '/images/albums/dopamine.jpg',
    link: 'https://open.spotify.com/album/17l7MIu0Jh0tdgK7or9ovw',
    tracks: ['Dug My Heart', '10,000 Emerald Pools', 'Electric Love'],
  },
  {
    id: 'everyone-for-ten-minutes',
    artist: 'Bleachers',
    image: '/images/albums/everyone-for-ten-minutes.jpg',
    link: 'https://open.spotify.com/album/7fVpvNHItOKonMGgbhHL5o',
    tracks: ['you and forever'],
  },
  {
    id: 'how-to-quit-smoking',
    artist: 'Dominic Fike',
    image: '/images/albums/how-to-quit-smoking.jpg',
    link: 'https://open.spotify.com/album/4JxUxYheA8Xs2dvEZTWsyg',
  },
  {
    id: 'stick-around-for-joy',
    artist: 'The Sugarcubes',
    image: '/images/albums/stick-around-for-joy.jpg',
    link: 'https://open.spotify.com/album/752HxjdGbf4OZRmsCQLmYp',
  },
  {
    id: 'lifes-too-good',
    artist: 'The Sugarcubes',
    image: '/images/albums/lifes-too-good.jpg',
    link: 'https://open.spotify.com/album/5I0rvDfkvXR89ext3Edr1j',
  },
  {
    id: 'rubber-soul',
    artist: 'The Beatles',
    image: '/images/albums/rubber-soul.jpg',
    link: 'https://open.spotify.com/album/50o7kf2wLwVmOTVYJOTplm',
    tracks: ['In My Life'],
  },
  {
    id: 'venus-and-mars',
    artist: 'Wings',
    image: '/images/albums/venus-and-mars.jpg',
    link: 'https://open.spotify.com/album/4P12KrXWSN8CspOvIuD4rl',
    tracks: ['Venus and Mars', 'Venus and Mars (Reprise)'],
  },
  {
    id: 'bol4-puberty-book-bom',
    artist: 'BOL4',
    image: '/images/albums/bol4-puberty-book-bom.jpg',
    link: 'https://open.spotify.com/album/4pR0eatWzDISWS8LHv5dzZ',
  },
  {
    id: 'bol4-puberty-book-pum',
    artist: 'BOL4',
    image: '/images/albums/bol4-puberty-book-pum.jpg',
    link: 'https://open.spotify.com/album/7bokVbwwFlYf6dqzdSUXEp',
    tracks: ['Leo'],
  },
  {
    id: 'getting-killed',
    artist: 'Geese',
    image: '/images/albums/getting-killed.jpg',
    link: 'https://open.spotify.com/album/0eeXb23yMW6EaIgm63xxPC',
  },
  {
    id: 'so-tonight-that-i-might-see',
    artist: 'Mazzy Star',
    image: '/images/albums/so-tonight-that-i-might-see.jpg',
    link: 'https://open.spotify.com/album/5K18gTgac0q6Jma5HkV1vA',
  },
  {
    id: 'sunburn',
    artist: 'Dominic Fike',
    image: '/images/albums/sunburn.jpg',
    link: 'https://open.spotify.com/album/2T7LuxZRr6SQMgABLtoYTH',
  },
]

function sortAlbumsByArtist(albums) {
  return [...albums].sort((a, b) => a.artist.localeCompare(b.artist, undefined, { sensitivity: 'base' }))
}

// Two taps closer together than this count as a double tap.
const DOUBLE_TAP_MS = 350

function VinylAlbum({ album, isOpen, onToggle }) {
  const [coverFailed, setCoverFailed] = useState(false)
  const tracks = album.tracks ?? []
  const thought = album.thought ?? ''
  const lastTapRef = useRef(0)

  // Touch: first tap opens, a later tap closes, a quick double tap goes to the link.
  // Mouse / keyboard: a click goes straight to the link (hover and focus already show the record).
  const handleClick = useCallback(() => {
    const touchPrimary =
      typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

    if (touchPrimary) {
      const now = Date.now()
      const isDoubleTap = now - lastTapRef.current < DOUBLE_TAP_MS
      lastTapRef.current = isDoubleTap ? 0 : now
      if (isDoubleTap && album.link) {
        window.open(album.link, '_blank', 'noopener,noreferrer')
        onToggle(null)
        return
      }
      onToggle(isOpen ? null : album.id)
      return
    }

    if (album.link) {
      window.open(album.link, '_blank', 'noopener,noreferrer')
    }
  }, [album, isOpen, onToggle])

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        handleClick()
      }
    },
    [handleClick]
  )

  return (
    <li className="album-gallery-item">
      <button
        type="button"
        className={`album-gallery-vinyl${isOpen ? ' album-gallery-vinyl--open' : ''}`}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        aria-label={
          tracks.length > 0
            ? thought
              ? `${tracks.join(', ')}. ${thought}`
              : tracks.join(', ')
            : thought || album.artist
        }
      >
        <div className="album-gallery-disc-wrap" aria-hidden="true">
          <div className="album-gallery-disc">
            {GROOVE_RATIOS.map((r) => (
              <span
                key={r}
                className="album-gallery-groove"
                style={{ width: `${r * 100}%`, height: `${r * 100}%` }}
              />
            ))}
            <span
              className="album-gallery-label-hole"
              style={{ width: '30%', height: '30%' }}
            />
          </div>
        </div>

        <div className="album-gallery-sleeve">
          {coverFailed ? <span className="album-gallery-sleeve-fallback">{album.artist}</span> : null}
          <Image
            src={album.image}
            alt=""
            onError={() => setCoverFailed(true)}
            className="album-gallery-sleeve-img"
            width={400}
            height={400}
            sizes="(max-width: 539px) 45vw, (max-width: 899px) 30vw, 20vw"
            style={{
              objectPosition: album.coverPosition ?? 'center',
              transform: album.coverScale ? `scale(${album.coverScale})` : undefined,
            }}
          />
        </div>

        <div className="album-gallery-overlay">
          {tracks.length > 0 ? (
            <>
              <p className="album-gallery-tracks-label">top tracks</p>
              <ol className="album-gallery-tracks">
                {tracks.map((track) => (
                  <li key={track} className="album-gallery-track">
                    {track}
                  </li>
                ))}
              </ol>
            </>
          ) : null}
          {thought ? <p className="album-gallery-thought">{thought}</p> : null}
          {album.link ? (
            <p className="album-gallery-listen" aria-hidden="true">
              <span className="album-gallery-hint--mouse">click to listen ↗</span>
              <span className="album-gallery-hint--touch">double tap to listen ↗</span>
            </p>
          ) : null}
        </div>
      </button>
    </li>
  )
}

export default function AlbumGallery() {
  const [openId, setOpenId] = useState(null)

  const source = useDataset({ demo: ALBUMS, worst: WORST_ALBUMS, empty: [], one: ALBUMS.slice(0, 1) })
  const albums = useMemo(() => sortAlbumsByArtist(source), [source])

  const onToggle = useCallback((id) => {
    setOpenId(id)
  }, [])

  return (
    <div className="album-gallery-page min-h-screen">
      <Navbar />
      <WorstCaseToggle />

      <main className="album-gallery-main">
        <header className="album-gallery-header">
          <h1 className="album-gallery-title">record shelf</h1>
          <p className="album-gallery-lede">yeah i have a record player</p>
          <p className="album-gallery-hint">
            <span className="album-gallery-hint--mouse">hover a record for its top tracks · click to listen</span>
            <span className="album-gallery-hint--touch">
              tap a record for its top tracks · tap again to close · double tap to listen
            </span>
          </p>
        </header>

        <ul className="album-gallery-grid">
          {albums.map((album) => (
            <VinylAlbum
              key={album.id}
              album={album}
              isOpen={openId === album.id}
              onToggle={onToggle}
            />
          ))}
        </ul>

      </main>
    </div>
  )
}
