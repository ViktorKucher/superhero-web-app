export const getFullImageUrl = (imageUrl: string) => {
    return `${process.env.REACT_APP_SUPERHERO_API_URL}${imageUrl}`;
  };