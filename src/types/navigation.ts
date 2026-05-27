import type { NavigatorScreenParams } from '@react-navigation/native';

export type NewsItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  publishedAt: string;
  source: string;
};

export type ContactItem = {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
};

export type NewsStackParamList = {
  Main: undefined;
  Details: { item: NewsItem };
};

export type RootDrawerParamList = {
  NewsStack: NavigatorScreenParams<NewsStackParamList>;
  Contacts: undefined;
};