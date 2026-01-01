export interface Reel {
  month: string;
  monthNumber: number;
  image: string;
}

// 12 reels, one for each month of 2025
// Replace the image paths with your own meme images
export const reels: Reel[] = [
  { month: "January", monthNumber: 1, image: "/memes/01-january.jpg" },
  { month: "February", monthNumber: 2, image: "/memes/02-february.jpg" },
  { month: "March", monthNumber: 3, image: "/memes/03-march.jpg" },
  { month: "April", monthNumber: 4, image: "/memes/04-april.jpg" },
  { month: "May", monthNumber: 5, image: "/memes/05-may.jpg" },
  { month: "June", monthNumber: 6, image: "/memes/06-june.jpg" },
  { month: "July", monthNumber: 7, image: "/memes/07-july.jpg" },
  { month: "August", monthNumber: 8, image: "/memes/08-august.jpg" },
  { month: "September", monthNumber: 9, image: "/memes/09-september.jpg" },
  { month: "October", monthNumber: 10, image: "/memes/10-october.jpg" },
  { month: "November", monthNumber: 11, image: "/memes/11-november.jpg" },
  { month: "December", monthNumber: 12, image: "/memes/12-december.jpg" },
];
