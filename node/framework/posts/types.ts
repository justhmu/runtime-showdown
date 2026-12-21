export interface PostPreview {
  userId: number;
  id: number;
  date: Date;
  title: string;
}

export interface Post extends PostPreview {
  body: string;
}
