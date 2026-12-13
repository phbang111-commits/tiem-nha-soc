export type CategoryId =
  | 'all'
  | 'tra-trai-cay'
  | 'tra-sua'
  | 'matcha'
  | 'hong-tra'
  | 'soda'
  | 'sua-chua'
  | 'topping';

export type DrinkSize = '700ml' | '1L';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all' | 'topping'>;
  price700ml: number; // VND, e.g., 27000
  price1L?: number; // VND, optional if 1L available
  sizeNote?: string;
  featured?: boolean;
  badge?: string;
  shortDesc?: string;
  image: string;
}

export interface ToppingItem {
  id: string;
  name: string;
  price: number; // VND
  unit?: string; // e.g., "3 viên"
  image?: string;
}

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  size: DrinkSize;
  unitPrice: number;
  toppings: ToppingItem[];
  iceLevel: 'Ít đá' | 'Vừa đá' | 'Đá riêng';
  sweetLevel: 'Ít ngọt' | 'Vừa ngọt' | 'Ngọt đậm';
  quantity: number;
  note?: string;
}
