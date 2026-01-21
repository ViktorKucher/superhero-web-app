export type Superhero = {
  id?: number;
  nickname: string;
  realName: string;
  originDescription: string;
  catchPhrase: string;
  superpowers: Superpower[];
  images?: Image[];
}

export type SuperheroFormData = {
  nickname: string;
  realName: string;
  originDescription: string;
  catchPhrase: string;
  superpowers: string[];
  images: File[];
}

export type CreateFormValues = {
  nickname: string;
  realName: string;
  originDescription: string;
  catchPhrase: string;
  superpowers: { value: string }[];
  images?: FileList;
};

export type EditFormValues = {
  removeImages: number[];
} & CreateFormValues;

export type Image = {
  id?: number;
  imageUrl: string;
};

export type Superpower = {
  id?: number;
  powerName: string;
};

