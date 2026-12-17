import type { Photo } from '../data/projectData.ts'

/* A photo, a video, or a placeholder box that says what photo should go there.
   Used by the project pages and the interest pages. */
export default function PhotoBox({ photo, big = false }: { photo: Photo; big?: boolean }) {
  const fit = { objectFit: photo.fit ?? 'cover', objectPosition: photo.focus ?? 'center' } as const
  return (
    <figure className={big ? 'photo-box big' : 'photo-box'}>
      {photo.video ? (
        // only downloads when someone presses play, so it doesn't slow the page down
        <video src={photo.video} poster={photo.src} controls muted loop playsInline preload="none" aria-label={photo.shows} style={fit} />
      ) : photo.src ? (
        <img src={photo.src} alt={photo.shows} loading={big ? 'eager' : 'lazy'} style={fit} />
      ) : (
        <div className="placeholder" role="img" aria-label={photo.shows}>
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h3l2-2h6l2 2h3v12H4z M12 10a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7" />
          </svg>
          <span>{photo.shows}</span>
        </div>
      )}
      <figcaption>
        {photo.caption}
        {photo.credit && <span className="credit"> Photo: {photo.credit}</span>}
      </figcaption>
    </figure>
  )
}
