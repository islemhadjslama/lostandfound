export interface Item {
  id?: number;
  title: string;
  description: string;
  image: string;
  categoryId: number;
  categoryName: string;
  location: string;
  contactNumber: string;
  type: 'lost' | 'found';
  userId: number;
  userName: string;
  createdAt: string;
}
