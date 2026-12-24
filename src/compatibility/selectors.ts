const artistRow = '[data-encore-id="listRow"][aria-labelledby^="listrow-title-spotify:artist:"]';

export const selectors = {
  albumReleaseDate: '[data-testid="album-page"] [data-testid="release-date"]',
  albumHeaderSeparators: '[data-testid="album-page"] .main-entityHeader-metaData > [data-separator="true"]:not(:empty)',
  mainView: ".main-view-container",
  demoPreview: ".spiced-settings [data-spiced-demo]",
  motionControls: ["button", "buttonPrimary", "buttonSecondary", "buttonTertiary", "buttonIcon", "tabItem", "menuRow", "formToggle", "textLink"]
    .map(id => `[data-encore-id="${id}"]`).join(",\n"),
  headerIcons: {
    "tv-mode": "#fullscreen-tv-button",
    // 1.3.14 no longer renders the test ID, leaving the English label as the only distinguishing hook.
    "whats-new": `button[data-testid="whats-new-feed-button"], button:is(.main-actionButtons-button, .main-topBar-buddyFeed)[aria-label="What's New" i]`,
    "friend-activity": `button[data-testid="friend-activity-button"], button[data-restore-focus-key="buddy_feed"]`,
  },
  nowPlayingCards: {
    // 1.3.14 credits have no named class; they are the only card listing artist rows.
    credits: `.main-nowPlayingView-credits, section:has(> .main-nowPlayingView-credits), .main-nowPlayingView-section:has(.main-nowPlayingView-creditsHeader), :is(section, .main-nowPlayingView-section):has(${artistRow})`,
    artist: ".main-nowPlayingView-aboutArtist, .main-nowPlayingView-aboutArtistV2",
    videos: '.main-nowPlayingView-musicVideo, .main-nowPlayingView-section:has([aria-label="Related music videos" i])',
    tour: '.main-nowPlayingView-section:has(a[href*="/concert/"])',
    lyrics: '#SpicyLyricsNPVCard, [data-testid="lyrics-npv-section"], .lyrics-npv-card, .LoadingLyricsCard, section:has(> .lyrics-npv-card)',
    queue: ".main-nowPlayingView-queue, section:has(> .main-nowPlayingView-queue)",
    // Generated class from 1.3.14, where placeholders have no named hook; review after client updates.
    loading: '[data-testid="skeleton-section"], .yhXdEOJON0Yn6rcHRSAF, .Loading, .LoadingLyricsCard',
  },
} as const;
