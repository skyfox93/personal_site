const playerParams = {
  autoplay: true,
  muted: true,
  loop: true,
  // Vimeo pauses every other player on the page when one starts; with two
  // previews on screen at once, one would sit frozen on its first frame.
  autopause: false,
  title: false,
  byline: false,
  portrait: false
};
// Muted, looping Vimeo embed for the card, with Vimeo's own player controls
export const previewUrlFor = (videoURL) => {
  if (!videoURL?.includes('player.vimeo.com')) return null;
  const url = new URL(videoURL);

  for (const [param, val] of Object.entries(playerParams)) url.searchParams.set(param, val);
  return url.toString();
};
