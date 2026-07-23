import type { User } from "./user";
export interface Review {
  id: number;
  rating: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  user: User;
}
