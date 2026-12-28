// To parse this data:
//
//   import { Convert, Suggested } from "./file";
//
//   const suggested = Convert.toSuggested(json);
//
// These functions will throw an error if the JSON doesn't
// match the expected interface, even if the JSON is valid.

export interface Suggested {
  success: boolean;
  message: string;
  data: Data;
  meta: Meta;
}

export interface Data {
  suggestions: Suggestion[];
}

export interface Suggestion {
  _id: string;
  name: string;
  username: string;
  photo: string;
  mutualFollowersCount: number;
  followersCount: number;
}

export interface Meta {
  pagination: Pagination;
}

export interface Pagination {
  currentPage: number;
  limit: number;
  total: number;
  numberOfPages: number;
  nextPage: number | null;
}
