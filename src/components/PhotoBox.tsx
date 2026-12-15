import type { Photo } from '../data/projectData.ts'

/* A photo, or a placeholder box that says what photo should go there. */
export default function PhotoBox({ photo, big = false }: { photo: Photo; big?: boolean }) {
  return (
    <figure className={big ? 'photo-box big' : 'photo-box'}>
      {photo.src ? (
        <img src={photo.src} alt={photo.shows} style={{ objectFit: photo.fit ?? 'cover', objectPosition: photo.focus ?? 'center' }} />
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
