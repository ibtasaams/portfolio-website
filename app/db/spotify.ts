export type CurrentlyPlaying = {
  albumImageUrl: string;
  albumName: string;
  albumId: string;
  artist: string;
  artistId: string;
  isPlaying: boolean;
  songUrl: string;
  title: string;
};

// Static favorite track — no API calls needed
const favorite: CurrentlyPlaying = {
  artist: "Bear McCreary",
  albumName: "The Lord of the Rings: The Rings of Power",
  albumId: "2Oe6kYDU9YQhun0YrXL9eV",
  artistId: "2ifvIECHAlEgPMBuBOJ0lG",
  title: "The Sun Yet Shines",
  albumImageUrl:
    "https://i.scdn.co/image/ab67616d0000b2735cf2a1df961de6e7d7d3c113",
  songUrl: "https://open.spotify.com/track/5hcRWT88VLlbhEMh4efCMy",
  isPlaying: false,
};

// Returns static data instead of calling the Spotify API
export async function getCurrentlyPlaying(): Promise<CurrentlyPlaying | false> {
  return favorite;
}
