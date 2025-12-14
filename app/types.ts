export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  createdAt: string;
}

export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  category?: string;
}

export interface Order {
  id: number;
  customerName: string;
  totalAmount: number;
  createdAt: string;
}

export interface OrderItem {
  productId: number;
  quantity: number;
}

export interface CreateOrderDto {
  customerName: string;
  items: OrderItem[];
}

export interface CreateOrderResponse {
  orderId: number;
  status: string;
  total: number;
}
