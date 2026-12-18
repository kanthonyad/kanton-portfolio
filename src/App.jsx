import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Mail,
  Linkedin,
  Instagram,
  ArrowUpRight,
  Maximize2,
  Check,
  Copy,
  Link2
} from 'lucide-react';

/**
 * Pretty.Good — Advertising Portfolio for Kyle Anthony
 */

const SITE_TITLE = 'Kyle Anthony — Pretty.Good | Art Director & Copywriter';
const CONTACT_EMAIL = 'kanthony.ad@gmail.com';
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim() || '';

// --- Media Helpers ---
const isVideo = (url) => {
  if (!url) return false;
  const cleanUrl = url.split('?')[0].split('#')[0];
  return (
    /\.(mp4|webm|ogg)$/i.test(cleanUrl) ||
    cleanUrl.includes('adobe.com') ||
    cleanUrl.includes('cloudinary.com/video')
  );
};

const isCloudinaryVideo = (url) =>
  Boolean(url && url.includes('res.cloudinary.com') && url.includes('/video/upload/'));

const getOptimizedVideoUrl = (url) => {
  if (!isCloudinaryVideo(url)) return url;
  return url.replace('/video/upload/', '/video/upload/f_mp4,q_auto:good,w_1280/');
};

const getVideoPosterUrl = (url, sec = 3) => {
  if (!isCloudinaryVideo(url)) return undefined;
  const transformed = url.replace(
    '/video/upload/',
    `/video/upload/so_${sec},f_jpg,q_auto,w_960/`
  );
  return transformed.replace(/\.(mp4|webm|mov|ogg)$/i, '.jpg');
};

const getHeroPreviewVideoUrl = (url) => {
  if (!isCloudinaryVideo(url)) return undefined;
  return url.replace(
    '/video/upload/',
    '/video/upload/so_0,eo_4,ac_none,f_mp4,q_auto:eco,w_800/'
  );
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- Portfolio Data ---
const PROJECTS = [
  {
    id: 1,
    slug: 'a-chiefs-love-story',
    year: '2024',
    title: 'A Chiefs Love Story',
    client: 'Kansas City Chiefs',
    category: 'Fan Engagement',
    posterTime: 17,
    heroAlt: 'Still frame from A Chiefs Love Story spoof Hallmark movie trailer for the Kansas City Chiefs',
    primaryMedia:
      'https://res.cloudinary.com/drmuuarxv/video/upload/v1766375412/ChiefsLoveStory_CaseStudy_jl6j7p.mp4',
    gallery: [
      {
        url: '/images/Chiefs_Add_1.png',
        alt: 'A Chiefs Love Story promotional campaign creative 1'
      },
      {
        url: '/images/Chiefs_Add_2.png',
        alt: 'A Chiefs Love Story promotional campaign creative 2'
      }
    ],
    strategy:
      'The Kansas City Chiefs wanted to turn casual fans into lifelong fans. We made a spoof trailer for a Hallmark made-for-TV movie. Then things got out of control.',
    resultsLabel: 'The Results',
    results:
      '10.2B organic impressions. Then, our trailer turned into the most-watched cable movie of the year.',
    credits: 'AD: Kyle Anthony / CW: Deidre Lichty / Director: Parker Seaman / Production: Lord Danger',
    tags: ['3x Clio', 'Cannes Lion Shortlist']
  },
  {
    id: 2,
    slug: 'unfinished-legacies',
    year: '2024',
    title: 'Unfinished Legacies',
    client: 'Kansas City',
    category: 'Social Influencer',
    posterTime: 84,
    heroAlt: 'Still frame from the Unfinished Legacies fentanyl awareness campaign film for Kansas City',
    primaryMedia:
      'https://res.cloudinary.com/drmuuarxv/video/upload/v1776790990/2_UNFINISHED_LEGACIES_CaseFilm_ddfxud.mp4',
    gallery: [
      {
        url: '/images/optimized/UL_1.jpg',
        alt: 'Unfinished Legacies campaign visual 1'
      },
      {
        url: '/images/optimized/UL_2.jpg',
        alt: 'Unfinished Legacies campaign visual 2'
      },
      {
        url: 'https://res.cloudinary.com/drmuuarxv/video/upload/v1767200199/UL_JORDAN_wylyej.mp4',
        alt: 'Unfinished Legacies Jordan peer story video',
        posterTime: 3
      }
    ],
    strategy:
      "In 2023 the Kansas City metro was in the middle of a fentanyl crisis, with overdose deaths climbing 1200% since 2019. The mayor asked us to create a campaign that would break through to the most at-risk population — men aged 18–29 who thought that the fentanyl crisis couldn't reach them. So we created an influencer campaign featuring peers impacted by accidental fentanyl overdoses.",
    resultsLabel: 'The Results',
    results: '15.1 million earned impressions. A 34% drop in fentanyl deaths city-wide.',
    credits: 'AD: Kyle Anthony / CW: Deidre Lichty / Director: Brady Cackler / Production: Barkley Films',
    tags: ['One Show Merit', 'D&AD Wood Pencil', '2x Cannes Lion Shortlist']
  },
  {
    id: 3,
    slug: 'thrift-score',
    year: '2025',
    title: 'Thrift Score',
    client: 'The Salvation Army',
    category: 'Gaming',
    posterTime: 17,
    heroAlt: 'Still frame from Thrift Score, The Salvation Army secondhand marketplace on Roblox',
    primaryMedia:
      'https://res.cloudinary.com/drmuuarxv/video/upload/v1776790605/TSA_ThriftScore_SM_uuljm5.mp4',
    gallery: [],
    strategy:
      "Even though thrifting culture is booming with Gen Z, they're simply not shopping at The Salvation Army. So we developed a whole new kind of thrift store, and opened it on Roblox — creating the world's first marketplace to buy and donate secondhand digital clothes.",
    resultsLabel: 'The Results',
    results: '700K daily store visits. 43% more playing time vs. average Roblox game.',
    credits: 'AD: Kyle Anthony / CW: Deidre Lichty / Development: The Gang',
    tags: ['D&AD Wood Pencil', '3x Clio']
  },
  {
    id: 4,
    slug: 'any-reason-is-a-good-reason',
    year: '2024',
    title: 'Any Reason Is A Good Reason',
    client: 'The Salvation Army',
    category: 'Video',
    posterTime: 19,
    heroAlt: 'Still frame from Any Reason Is A Good Reason spot for The Salvation Army Thrift Stores',
    primaryMedia:
      'https://res.cloudinary.com/drmuuarxv/video/upload/v1767054497/TSA_ONEUP_60_dvv0dv.mp4',
    gallery: [
      {
        url: 'https://res.cloudinary.com/drmuuarxv/video/upload/v1767067594/TSA_LIKESHARE_30_ndki1p.mp4',
        alt: 'Any Reason Is A Good Reason 30-second Like/Share spot',
        posterTime: 19
      }
    ],
    strategy:
      "No matter the reason for donating or shopping at a thrift store — from altruistic to silly — you're amplifying the good when you do it at The Salvation Army Thrift Store.",
    resultsLabel: 'The Craft',
    results:
      'The films draw viewers in with light humor before grounding them with raw drama and emotional stakes.',
    credits: 'AD: Kyle Anthony / CW: Deidre Lichty / Director: Marek Partys / Production: Spark & Riot',
    tags: ['AdAge', 'LBB', 'Ads of the World']
  },
  {
    id: 5,
    slug: 'the-thrift-that-got-away',
    year: '2025',
    title: 'The Thrift That Got Away',
    client: 'The Salvation Army',
    category: 'Creative Data',
    posterTime: 47,
    heroAlt: 'Still frame from The Thrift That Got Away data-driven campaign for The Salvation Army',
    primaryMedia:
      'https://res.cloudinary.com/drmuuarxv/video/upload/v1776790558/TTTGA_CaseFilm_pccn8e.mp4',
    gallery: [
      {
        url: '/images/TTTGA_1.png',
        alt: 'The Thrift That Got Away editorial-style ad 1'
      },
      {
        url: '/images/TTTGA_2.png',
        alt: 'The Thrift That Got Away editorial-style ad 2'
      }
    ],
    strategy:
      'The Salvation Army Thrift Stores needed to show prospective shoppers that they have the goods, but due to the constantly changing inventory, there was no scalable process to advertise individual items before they were sold. We turned real-time sales data and lo-fi warehouse images into editorial fashion-style ads and served them in local markets where the items had just sold, creating a powerful sense of FOMO.',
    resultsLabel: 'The Results',
    results: '82% lower conversion cost. Beat monthly sales record by 10%.',
    credits: 'AD: Kyle Anthony / CW: Deidre Lichty / AI Partner: Google Lighthouse',
    tags: ['One Show Merit']
  },
  {
    id: 6,
    slug: 'the-3-pete',
    year: '2025',
    title: 'The 3-Pete',
    client: 'Kansas City Chiefs',
    category: 'Fan Engagement',
    posterTime: 57,
    heroAlt: 'Still frame from The 3-Pete campaign for the Kansas City Chiefs',
    primaryMedia:
      'https://res.cloudinary.com/drmuuarxv/video/upload/v1767065955/CHIEFS_MAGIC_NUMBER_aiqcuh.mp4',
    gallery: [
      {
        url: '/images/optimized/CHIEFS_3PETE_1.jpg',
        alt: 'The 3-Pete campaign creative 1'
      },
      {
        url: '/images/optimized/CHIEFS_3PETE_2.jpg',
        alt: 'The 3-Pete campaign creative 2'
      }
    ],
    strategy:
      "In 2025 the Kansas City Chiefs were on their way to their third Super Bowl. A feat so rare, there's a name for it. There's just one problem. The name is copyrighted. So how did we hype fans up for a three **** without saying three ****?",
    resultsLabel: 'The Results',
    results: '22 million earned impressions and $10.7 million in earned media.',
    credits: 'AD: Kyle Anthony / CW: Deidre Lichty / Director: Parker Seaman / Production: Lord Danger',
    tags: ['Clio Silver']
  },
  {
    id: 7,
    slug: 'mission-mixtape',
    year: '2017',
    title: 'Mission Mixtape',
    client: 'Dairy Queen',
    category: 'Social Activation',
    posterTime: 27,
    heroAlt: 'Still frame from Dairy Queen Mission Mixtape sweepstakes video',
    primaryMedia:
      'https://res.cloudinary.com/drmuuarxv/video/upload/v1767149357/DQ_MISSIONMIXTAPE_rfyf4m.mp4',
    gallery: [
      {
        url: '/images/optimized/MissionMixTape.jpg',
        alt: 'Dairy Queen Mission Mixtape cassette packaging'
      },
      {
        url: '/images/optimized/GOTG_PressOneSheet_Walkman.png',
        alt: 'Mission Mixtape press one-sheet featuring custom cassette player'
      }
    ],
    strategy:
      'When DQ teamed up with Marvel\'s Guardians of the Galaxy Vol. 2, we teamed up with some nostalgic technology to create the #MissionMixtape sweepstakes. Fans had a chance to claim one of 1,000 exclusive mixtapes inspired by the movie\'s "Awesome Mix." Then they faced the real challenge: finding a cassette player to listen to the mixtape to win prizes ranging from DQ gift cards to signed movie posters.',
    resultsLabel: 'The Results',
    results:
      '1,000 mixtapes sold out in 3 minutes. 39 million impressions. 9 million Blizzards sold. 1 galaxy guarded.',
    credits: 'AD: Kyle Anthony / CW: Joe DeSalvo / Design: Jen Beck / Music: Primary Colors',
    tags: []
  },
  {
    id: 8,
    slug: '1-2-3-floor',
    year: '2023',
    title: '1, 2, 3, Floor',
    client: 'LL Flooring',
    category: 'Video',
    posterTime: 3,
    heroAlt: 'Still frame from the LL Flooring 1, 2, 3, Floor commercial spot',
    primaryMedia:
      'https://res.cloudinary.com/drmuuarxv/video/upload/v1767053248/LLFLOORINGNOWWHAT_30_wdc1h3.mp4',
    gallery: [
      {
        url: 'https://res.cloudinary.com/drmuuarxv/video/upload/v1767053370/LLFLOORING123FLOOR_30_q8sgjo.mp4',
        alt: 'LL Flooring 1, 2, 3, Floor 30-second broadcast spot',
        posterTime: 3
      }
    ],
    strategy:
      'LL Flooring wanted to be known for their flooring expertise and specialized customer service.',
    resultsLabel: 'The Craft',
    results: 'We made these spots and their new customer journey, 1, 2, 3, Floor.',
    credits: 'AD: Kyle Anthony / CW: Deidre Lichty / Director: Adam Patch / Production: Stept',
    tags: []
  }
];

const RECOGNITION_LIST = [
  'Cannes Lions Shortlist',
  'D&AD Wood Pencil',
  'The One Show',
  'Clio Awards',
  'AdAge',
  'LBB',
  'Ads of the World'
];

const MARQUEE_IMAGES = [
  { url: '/images/Marquee1.png', alt: 'Selected creative detail from Kyle Anthony portfolio 1' },
  { url: '/images/Marquee2.png', alt: 'Selected creative detail from Kyle Anthony portfolio 2' },
  { url: '/images/optimized/Marquee3.jpg', alt: 'Selected creative detail from Kyle Anthony portfolio 3' },
  { url: '/images/optimized/Marquee4.jpg', alt: 'Selected creative detail from Kyle Anthony portfolio 4' },
  { url: '/images/optimized/Marquee5.jpg', alt: 'Selected creative detail from Kyle Anthony portfolio 5' },
  { url: '/images/optimized/Marquee6.jpg', alt: 'Selected creative detail from Kyle Anthony portfolio 6' },
  { url: '/images/optimized/Marquee7.jpg', alt: 'Selected creative detail from Kyle Anthony portfolio 7' }
];

// --- Sub-components ---

const MediaRenderer = ({ url, alt, posterTime = 3, className = '', forceContain = false, onVideoPlay }) => {
  if (isVideo(url)) {
    const optimizedUrl = getOptimizedVideoUrl(url);
    const posterUrl = getVideoPosterUrl(url, posterTime);

    return (
      <div className={`relative w-full aspect-video bg-black ${className}`}>
        <video
          src={optimizedUrl}
          poster={posterUrl}
          aria-label={alt}
          className={`w-full h-full ${forceContain ? 'object-contain' : 'object-cover'}`}
          controls
          preload="none"
          playsInline
          onPlay={onVideoPlay}
        />
      </div>
    );
  }

  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`w-full h-auto block object-cover ${className}`}
    />
  );
};

const ProjectCard = ({ project, offset, onOpen }) => {
  const [isHovered, setIsHovered] = useState(false);
  const posterUrl = getVideoPosterUrl(project.primaryMedia, project.posterTime ?? 3);
  const previewUrl = getHeroPreviewVideoUrl(project.primaryMedia);
  const allowPreview = isHovered && previewUrl && !prefersReducedMotion();

  return (
    <button
      type="button"
      className={`group text-left w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-4 rounded-sm ${
        offset ? 'md:mt-32' : ''
      }`}
      onClick={() => onOpen(project)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      aria-label={`View case study: ${project.title} for ${project.client}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 mb-6 rounded-sm">
        <img
          src={posterUrl}
          alt={project.heroAlt}
          loading="lazy"
          decoding="async"
          width="960"
          height="540"
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0 transition-all duration-700 group-hover:scale-105"
        />

        {allowPreview && (
          <video
            src={previewUrl}
            poster={posterUrl}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none"
          />
        )}

        <div className="absolute inset-0 bg-[#A855F7]/20 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform shadow-lg">
            <Maximize2 size={24} className="text-[#A855F7]" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="flex justify-between items-start gap-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600 mb-2 block">
            {project.client} / {project.category} / {project.year}
          </span>
          <h3 className="text-3xl font-bold group-hover:text-[#A855F7] transition-colors">
            {project.title}
          </h3>
          {project.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-slate-100 text-slate-700 font-mono text-[10px] uppercase tracking-wider rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <ArrowUpRight
          className="flex-shrink-0 mt-1 opacity-40 group-hover:opacity-100 group-hover:text-[#A855F7] transition-all"
          aria-hidden="true"
        />
      </div>
    </button>
  );
};

const ProjectModal = ({ project, onClose, onNavigate, prevProject, nextProject }) => {
  const [linkCopied, setLinkCopied] = useState(false);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    setLinkCopied(false);
    if (modalRef.current) {
      modalRef.current.scrollTop = 0;
    }
  }, [project]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && nextProject) {
        onNavigate(nextProject);
      } else if (e.key === 'ArrowLeft' && prevProject) {
        onNavigate(prevProject);
      } else if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll(
          'button:not([disabled]), [href], video[controls], input, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [onClose, onNavigate, prevProject, nextProject]);

  const handleVideoPlay = useCallback((e) => {
    if (!modalRef.current) return;
    const videos = modalRef.current.querySelectorAll('video');
    videos.forEach((vid) => {
      if (vid !== e.currentTarget && !vid.paused) {
        vid.pause();
      }
    });
  }, []);

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}/work/${project.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    } catch {
      window.prompt('Copy this case study link:', shareUrl);
    }
  };

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-[100] flex items-start justify-center p-4 md:p-8 lg:p-12 bg-[#0F172A]/95 backdrop-blur-xl motion-fade overflow-y-auto"
      onClick={onClose}
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        className="fixed top-5 right-5 md:top-8 md:right-8 p-3.5 bg-white text-[#0F172A] rounded-full hover:bg-[#A855F7] hover:text-white transition-all z-[120] shadow-2xl group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
        aria-label="Close case study"
      >
        <X size={24} className="group-hover:rotate-90 transition-transform duration-300" aria-hidden="true" />
      </button>

      <div
        className="relative w-full max-w-7xl bg-[#1E293B] rounded-3xl shadow-2xl border border-white/10 motion-zoom overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col lg:flex-row w-full min-h-full">
          {/* Visual Column */}
          <div className="w-full lg:w-3/5 bg-black flex flex-col min-h-[300px]">
            <div className="w-full bg-[#0F172A] flex items-center justify-center">
              <MediaRenderer
                url={project.primaryMedia}
                alt={project.heroAlt}
                posterTime={project.posterTime}
                onVideoPlay={handleVideoPlay}
              />
            </div>

            {project.gallery && project.gallery.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px w-full bg-[#0F172A] border-t border-white/5">
                {project.gallery.map((item, index) => {
                  const isVid = isVideo(item.url);
                  return (
                    <div
                      key={`${project.id}-${index}`}
                      className={`w-full bg-slate-900 flex items-center justify-center overflow-hidden ${
                        isVid ? 'col-span-full aspect-video' : 'aspect-square'
                      }`}
                    >
                      <MediaRenderer
                        url={item.url}
                        alt={item.alt}
                        posterTime={item.posterTime ?? 3}
                        className="h-full w-full"
                        forceContain={isVid}
                        onVideoPlay={handleVideoPlay}
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sticky Project Info Column */}
          <div className="w-full lg:w-2/5 p-8 md:p-12 lg:p-14 flex flex-col justify-start bg-[#1E293B] lg:sticky lg:top-0 lg:max-h-screen lg:overflow-y-auto">
            <div className="max-w-xl">
              <span className="text-[#22D3EE] font-mono text-xs tracking-widest uppercase mb-4 block">
                {project.client} — {project.category} ({project.year})
              </span>
              <h2
                id="modal-project-title"
                className="text-4xl lg:text-5xl font-bold font-serif text-white mb-8 leading-tight"
              >
                {project.title}
              </h2>

              <div className="space-y-10">
                <section>
                  <h3 className="text-[#A855F7] font-mono text-xs uppercase tracking-wider mb-3 border-l-2 border-[#A855F7] pl-4">
                    The Strategy
                  </h3>
                  <p className="text-slate-200 leading-relaxed text-lg">
                    {project.strategy}
                  </p>
                </section>

                <section>
                  <h3 className="text-[#A855F7] font-mono text-xs uppercase tracking-wider mb-3 border-l-2 border-[#A855F7] pl-4">
                    {project.resultsLabel || 'The Results'}
                  </h3>
                  <p className="text-slate-200 leading-relaxed text-lg">
                    {project.results}
                  </p>
                </section>

                {project.credits && (
                  <section>
                    <h3 className="text-[#A855F7] font-mono text-xs uppercase tracking-wider mb-3 border-l-2 border-[#A855F7] pl-4">
                      Credits
                    </h3>
                    <ul className="space-y-2 text-slate-300 font-mono text-xs leading-relaxed uppercase tracking-wider">
                      {project.credits.split('/').map((credit, i) => (
                        <li key={i}>{credit.trim()}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 bg-[#0F172A] text-slate-300 text-[11px] font-mono rounded-full uppercase tracking-widest border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-4 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="flex-1 py-3.5 px-5 bg-[#0F172A] text-slate-200 border border-white/15 font-mono text-xs uppercase tracking-[0.15em] font-bold rounded-full hover:border-[#22D3EE] hover:text-[#22D3EE] transition-all flex items-center justify-center gap-2"
                    >
                      {linkCopied ? (
                        <>
                          <Check size={16} aria-hidden="true" />
                          Link Copied
                        </>
                      ) : (
                        <>
                          <Link2 size={16} aria-hidden="true" />
                          Copy Link
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 py-3.5 px-5 bg-white text-[#0F172A] font-mono text-xs uppercase tracking-[0.15em] font-bold rounded-full hover:bg-[#22D3EE] transition-all"
                    >
                      Return to Gallery
                    </button>
                  </div>

                  {/* Previous / Next Navigation */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10 gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigate(prevProject)}
                      className="flex items-center gap-2 text-slate-300 hover:text-[#22D3EE] font-mono text-[11px] uppercase tracking-wider transition-colors text-left"
                    >
                      <ChevronLeft size={16} className="flex-shrink-0" aria-hidden="true" />
                      <span className="truncate max-w-[140px]">{prevProject.title}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(nextProject)}
                      className="flex items-center gap-2 text-slate-300 hover:text-[#22D3EE] font-mono text-[11px] uppercase tracking-wider transition-colors text-right"
                    >
                      <span className="truncate max-w-[140px]">{nextProject.title}</span>
                      <ChevronRight size={16} className="flex-shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

const findProjectFromPath = () => {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/work\/([^/]+)\/?$/);
  if (!match) return null;
  return PROJECTS.find((p) => p.slug === match[1]) || null;
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState(findProjectFromPath);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState(null); // null | 'sending' | 'success' | 'mailto' | 'error'
  const [formError, setFormError] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const mobileCloseRef = useRef(null);

  // Sync URL & page title when modal opens/closes via UI
  const openProject = useCallback((project) => {
    setSelectedProject(project);
    const targetPath = `/work/${project.slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ slug: project.slug }, '', targetPath);
    }
    document.title = `${project.title} — Kyle Anthony | Pretty.Good`;
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    if (window.location.pathname.startsWith('/work/')) {
      window.history.pushState({}, '', '/');
    }
    document.title = SITE_TITLE;
  }, []);

  // Keep modal synced with browser back/forward
  useEffect(() => {
    if (selectedProject) {
      document.title = `${selectedProject.title} — Kyle Anthony | Pretty.Good`;
    } else {
      document.title = SITE_TITLE;
    }

    const handlePopState = () => {
      setSelectedProject(findProjectFromPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [selectedProject]);

  // Throttled scroll variable for parallax (skipped when reduced motion is preferred)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let rafId = null;
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--scroll-y', `${window.scrollY}px`);
        rafId = null;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Mobile menu scroll lock & Escape key
  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    mobileCloseRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      window.prompt('Copy email address:', CONTACT_EMAIL);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (FORM_ENDPOINT) {
      setFormStatus('sending');
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({ name, email, message })
        });
        if (!res.ok) {
          throw new Error('Request failed');
        }
        setFormStatus('success');
        e.currentTarget.reset();
      } catch {
        setFormStatus('error');
        setFormError(
          `Something went wrong sending that message. Email me directly at ${CONTACT_EMAIL}.`
        );
      }
      return;
    }

    // Honest fallback when no form backend endpoint is configured
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setFormStatus('mailto');
  };

  const selectedIndex = selectedProject
    ? PROJECTS.findIndex((p) => p.id === selectedProject.id)
    : -1;
  const prevProject =
    selectedIndex >= 0 ? PROJECTS[(selectedIndex - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject =
    selectedIndex >= 0 ? PROJECTS[(selectedIndex + 1) % PROJECTS.length] : null;

  return (
    <div id="home" className="min-h-screen bg-[#0F172A] text-slate-100 selection:bg-[#A855F7] selection:text-white">
      {/* Navigation */}
      <nav
        aria-label="Primary"
        className="fixed top-0 w-full z-40 px-6 py-4 md:px-12 flex justify-between items-center bg-[#0F172A]/90 backdrop-blur-md border-b border-white/5"
      >
        <a href="#home" className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded">
          <span className="text-3xl font-black text-[#A855F7] uppercase transition-colors duration-300 group-hover:text-white font-mono">
            Pretty<span className="text-white transition-colors duration-300 group-hover:text-[#A855F7]">.</span>Good
          </span>
        </a>
        <div className="hidden md:flex space-x-8 font-mono text-sm uppercase tracking-widest text-white">
          <a href="#work" className="hover:text-[#22D3EE] transition-colors">Work</a>
          <a href="#about" className="hover:text-[#22D3EE] transition-colors">About</a>
          <a href="#contact" className="hover:text-[#22D3EE] transition-colors">Contact</a>
        </div>
        <button
          type="button"
          className="md:hidden text-white p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          <Menu size={32} aria-hidden="true" />
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 bg-[#0F172A] z-[60] flex flex-col items-center justify-center space-y-8 font-serif text-5xl text-white motion-slide-right"
        >
          <button
            ref={mobileCloseRef}
            type="button"
            className="fixed top-5 right-6 text-white p-2 hover:text-[#22D3EE] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-full"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={32} aria-hidden="true" />
          </button>
          <a href="#home" onClick={() => setIsMenuOpen(false)} className="hover:text-[#22D3EE] transition-colors">Home.</a>
          <a href="#work" onClick={() => setIsMenuOpen(false)} className="hover:text-[#22D3EE] transition-colors">Work.</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="hover:text-[#22D3EE] transition-colors">About.</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)} className="hover:text-[#22D3EE] transition-colors">Contact.</a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <div className="parallax-bg absolute top-[-10%] left-[-5%] w-[110%] h-[120%] bg-gradient-to-br from-[#A855F7]/10 via-transparent to-[#22D3EE]/10 opacity-40 blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full opacity-20 animate-pulse pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-6xl w-full text-center md:text-left">
          <p className="font-mono text-[#22D3EE] text-sm uppercase tracking-[0.3em] mb-8 motion-fade-up">
            Portfolio Vol. 21
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-normal leading-[1.1] text-white tracking-tight motion-fade-up-delay-1">
            Kyle Anthony is a <span className="text-[#A855F7]">pretty good art director</span> and also{' '}
            <span className="text-[#22D3EE]">pretty good at writing</span> and also{' '}
            <span className="text-[#A855F7]">pretty humble,</span> too.
          </h1>

          <div className="mt-12 flex flex-col md:flex-row items-center gap-6 motion-fade-up-delay-2">
            <a
              href="#work"
              className="px-10 py-4 bg-white text-[#0F172A] font-mono text-sm uppercase tracking-widest font-bold rounded-full hover:bg-[#22D3EE] transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 group"
            >
              See the goods
              <Maximize2 size={18} className="group-hover:rotate-90 transition-transform" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50" aria-hidden="true">
          <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-px h-16 bg-gradient-to-b from-white to-transparent" />
        </div>
      </header>

      <main>
        {/* Project Gallery */}
        <section id="work" className="py-24 px-6 md:px-12 bg-white text-[#0F172A]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-10 gap-4">
              <h2 className="text-4xl md:text-6xl font-normal tracking-tighter leading-[0.9]">Selected Work.</h2>
              <span className="font-mono text-xs uppercase tracking-widest border-b border-[#0F172A] pb-1">
                (2017 — 2026)
              </span>
            </div>

            {/* Recognition strip */}
            <div className="mb-16 pb-6 border-b border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A855F7] font-bold">
                Recognized By
              </span>
              {RECOGNITION_LIST.map((award) => (
                <span key={award} className="font-mono text-[11px] uppercase tracking-wider text-slate-600">
                  {award}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20 md:gap-y-24">
              {PROJECTS.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  offset={idx % 2 !== 0}
                  onOpen={openProject}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Marquee */}
        <section
          aria-label="Creative reel stills"
          className="py-8 bg-white overflow-hidden whitespace-nowrap border-y border-slate-100"
        >
          <div className="animate-marquee flex gap-4 w-max">
            {[0, 1].map((groupIdx) => (
              <div key={groupIdx} className="flex gap-4" aria-hidden={groupIdx === 1}>
                {MARQUEE_IMAGES.map((img, idx) => (
                  <div
                    key={`${groupIdx}-${idx}`}
                    className="h-[240px] md:h-[280px] aspect-square flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-500"
                  >
                    <img
                      src={img.url}
                      loading="lazy"
                      decoding="async"
                      width="280"
                      height="280"
                      className="w-full h-full object-cover rounded-lg shadow-sm"
                      alt={groupIdx === 0 ? img.alt : ''}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-6 md:px-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#1E293B]/30 -skew-x-12 translate-x-1/2" aria-hidden="true" />

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
              <div className="md:col-span-4">
                <div className="sticky top-32">
                  <span className="font-mono text-[#22D3EE] text-xs uppercase tracking-widest block mb-4">
                    The Headshot
                  </span>
                  <div className="aspect-square bg-slate-800 rounded-2xl overflow-hidden mb-6 border border-white/10 flex items-center justify-center text-slate-500">
                    <img
                      src="/images/optimized/Profile.jpg"
                      alt="Portrait of Kyle Anthony"
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="800"
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-8 space-y-6">
                <h2 className="text-4xl md:text-5xl font-normal tracking-tighter leading-[0.95] text-white">
                  About.
                </h2>
                <p className="text-xl md:text-2xl text-slate-200 font-serif leading-relaxed">
                  Kyle Anthony is an Alaskan educated in Colorado living in Missouri in the city of Kansas.
                </p>
                <p className="text-lg text-slate-400 font-serif leading-relaxed">
                  Art director and copywriter focused on earned-first ideas, fan engagement, film, gaming, and creative data — recognized by Cannes Lions, D&amp;AD, The One Show, and Clio Awards.
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <a
                    href="https://www.linkedin.com/in/propaganic/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 border border-white/20 text-white font-mono text-xs uppercase tracking-widest rounded-full hover:border-[#22D3EE] hover:text-[#22D3EE] transition-colors inline-flex items-center gap-2"
                  >
                    LinkedIn
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="px-6 py-3 bg-[#A855F7] text-white font-mono text-xs uppercase tracking-widest font-bold rounded-full hover:bg-white hover:text-[#0F172A] transition-colors"
                  >
                    Get In Touch
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 md:px-12 bg-[#22D3EE] text-[#0F172A]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-6xl font-normal tracking-tighter leading-[0.9] mb-6">
                  Get In Touch.
                </h2>
                <p className="text-lg text-[#0F172A]/80 mb-6 max-w-md">
                  Have a brief, a weird idea, or just want to say hi? Drop a note directly.
                </p>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mb-6 inline-flex items-center gap-2 font-mono text-sm font-bold text-[#0F172A] border-b border-[#0F172A]/40 pb-1 hover:border-[#0F172A] transition-colors"
                >
                  {emailCopied ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      Copied {CONTACT_EMAIL}
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden="true" />
                      {CONTACT_EMAIL}
                    </>
                  )}
                </button>

                <div className="flex flex-row gap-4 pt-2">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    aria-label="Email Kyle Anthony"
                    className="p-3 border border-[#0F172A]/30 rounded-full hover:bg-[#0F172A] hover:text-white transition-all"
                  >
                    <Mail size={24} aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/propaganic/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kyle Anthony on LinkedIn"
                    className="p-3 border border-[#0F172A]/30 rounded-full hover:bg-[#0F172A] hover:text-white transition-all"
                  >
                    <Linkedin size={24} aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.instagram.com/thefakekyleanthony/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kyle Anthony on Instagram"
                    className="p-3 border border-[#0F172A]/30 rounded-full hover:bg-[#0F172A] hover:text-white transition-all"
                  >
                    <Instagram size={24} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="bg-[#0F172A] p-8 md:p-12 rounded-3xl text-white shadow-2xl">
                {formStatus === 'success' ? (
                  <div className="h-80 flex flex-col items-center justify-center text-center space-y-6 motion-zoom">
                    <div className="w-20 h-20 bg-[#A855F7] rounded-full flex items-center justify-center">
                      <Check size={36} className="text-white" aria-hidden="true" />
                    </div>
                    <h3 className="text-3xl font-bold">Message Sent.</h3>
                    <p className="font-mono text-sm text-slate-300">
                      I&apos;ll get back to you faster than a client feedback loop.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFormStatus(null)}
                      className="font-mono text-xs uppercase tracking-widest text-[#22D3EE] underline underline-offset-4"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="contact-name" className="font-mono text-[10px] uppercase tracking-widest text-slate-300 block">
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          required
                          autoComplete="name"
                          type="text"
                          placeholder="Jane Doe"
                          className="w-full bg-white/5 border-b border-white/25 px-3 py-3 text-white focus:border-[#A855F7] outline-none transition-colors placeholder:text-slate-500 rounded-t"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="contact-email" className="font-mono text-[10px] uppercase tracking-widest text-slate-300 block">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          required
                          autoComplete="email"
                          type="email"
                          placeholder="jane@studio.com"
                          className="w-full bg-white/5 border-b border-white/25 px-3 py-3 text-white focus:border-[#A855F7] outline-none transition-colors placeholder:text-slate-500 rounded-t"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="contact-message" className="font-mono text-[10px] uppercase tracking-widest text-slate-300 block">
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows="4"
                        placeholder="Let's build something pretty good."
                        className="w-full bg-white/5 border-b border-white/25 px-3 py-3 text-white focus:border-[#A855F7] outline-none transition-colors resize-none placeholder:text-slate-500 rounded-t"
                      />
                    </div>

                    {formStatus === 'mailto' && (
                      <p role="status" className="font-mono text-xs text-[#22D3EE] leading-relaxed">
                        Opened your email app with a pre-filled draft to {CONTACT_EMAIL}. Hit send there — or copy the address on the left.
                      </p>
                    )}

                    {formStatus === 'error' && (
                      <p role="alert" className="font-mono text-xs text-rose-400 leading-relaxed">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={formStatus === 'sending'}
                      className="w-full py-5 bg-[#A855F7] text-white font-mono text-sm uppercase tracking-[0.2em] font-bold rounded-full hover:bg-white hover:text-[#A855F7] transition-all flex items-center justify-center gap-3 disabled:opacity-60"
                    >
                      {formStatus === 'sending' ? (
                        'Sending...'
                      ) : (
                        <>
                          {FORM_ENDPOINT ? 'Send Message' : 'Open Email Draft'}
                          <ChevronRight size={18} aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-white/5 text-center text-slate-400 font-mono text-[10px] uppercase tracking-widest">
        <p>&copy; {new Date().getFullYear()} Kyle Anthony — Pretty.Good. All rights reserved.</p>
      </footer>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={closeProject}
          onNavigate={openProject}
          prevProject={prevProject}
          nextProject={nextProject}
        />
      )}

      {/* Floating Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden" aria-hidden="true">
        <div className="absolute top-10 right-10 w-48 h-48 border border-white/5 rounded-full parallax-text opacity-50" />
        <div className="absolute bottom-40 left-20 w-32 h-32 border border-white/5 rounded-full parallax-bg opacity-30" />
      </div>
    </div>
  );
}
