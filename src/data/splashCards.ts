export interface SplashCardData {
  name: string;
  title: string;
  desc: string;
}

export const splashCards: Record<'caully' | 'fred', SplashCardData> = {
  caully: {
    name: "Sweetn'Spicy",
    title: 'Software Developer',
    desc: '5+ years of fullstack development experience',
  },
  fred: {
    name: 'Frederson',
    title: 'Software Engineering Student',
    desc: '2 years of education and 1 Co-op experience',
  },
};
