/* =====================================================================
   HeroVideo.js  --  Home page ka video (navbar ke theek neeche)
   Video badalne ke liye data/siteData.js mein "heroVideo" badlein.
   YouTube link ya apni mp4 file, dono chalte hain.
   ===================================================================== */

import { siteData } from "../data/siteData";

// YouTube link se video ID nikalta hai
function getYouTubeId(url) {
  const match = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

export default function HeroVideo() {
  const { src, poster } = siteData.heroVideo;

  // Agar abhi video nahi lagaya, to ye dabba dikhega
  if (!src) {
    return (
      <section className="hero-video hero-empty">
        <div>
          <p className="hero-empty-title">{siteData.shopName}</p>
          <p>Video yahan aayega. Video lagane ka tareeka README mein likha hai.</p>
        </div>
      </section>
    );
  }

  const youtubeId = getYouTubeId(src);

  return (
    <section className="hero-video">
      {youtubeId ? (
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&rel=0&playsinline=1`}
          title="Dukaan ka video"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <video src={src} poster={poster || undefined} autoPlay muted loop playsInline />
      )}
    </section>
  );
}
