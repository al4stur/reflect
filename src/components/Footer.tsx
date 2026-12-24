import { site } from '../content/site';
import { photographers } from '../content/images';

export function Footer() {
  return (
    <footer className="colophon">
      <p className="headline colophon__line">Not launching a product. <mark>Inviting you into an idea.</mark></p>
      {site.contact && <a className="pill" href={site.contact}>{site.contactLabel}</a>}
      <div className="colophon__meta">
        <p>{site.name} is a concept by {site.author}, since {site.started}. Nothing is for sale. No partnerships exist.</p>
        {photographers.length > 0 && <p>Photos via Unsplash by {photographers.join(', ')}.</p>}
        <p><a href="#top">Back to the top</a></p>
      </div>
    </footer>
  );
}
