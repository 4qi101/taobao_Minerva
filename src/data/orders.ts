export interface Order {
  id: string;
  status: "待付款" | "待发货" | "待收货" | "待评价" | "已完成";
  productTitle: string;
  productImage: string;
  price: number;
  quantity: number;
  specs: string;
  date: string;
}

export const orders: Order[] = [
  {
    id: "ORD001",
    status: "待付款",
    productTitle: "Apple iPhone 15 Pro Max 256GB",
    productImage: "https://picsum.photos/seed/phone1/100/100",
    price: 8999,
    quantity: 1,
    specs: "原色钛金属 256GB",
    date: "2024-01-22",
  },
  {
    id: "ORD002",
    status: "待发货",
    productTitle: "Nike Air Force 1 空军一号",
    productImage: "https://picsum.photos/seed/shoes1/100/100",
    price: 549,
    quantity: 1,
    specs: "纯白 42",
    date: "2024-01-20",
  },
  {
    id: "ORD003",
    status: "待收货",
    productTitle: "三只松鼠坚果大礼包",
    productImage: "https://picsum.photos/seed/nuts1/100/100",
    price: 69.9,
    quantity: 2,
    specs: "750g礼盒",
    date: "2024-01-18",
  },
  {
    id: "ORD004",
    status: "待评价",
    productTitle: "兰蔻小黑瓶精华肌底液",
    productImage: "https://picsum.photos/seed/skincare1/100/100",
    price: 799,
    quantity: 1,
    specs: "100ml",
    date: "2024-01-15",
  },
  {
    id: "ORD005",
    status: "已完成",
    productTitle: "优衣库宽松圆领T恤",
    productImage: "https://picsum.photos/seed/tshirt1/100/100",
    price: 59,
    quantity: 3,
    specs: "白色 M",
    date: "2024-01-10",
  },
];

export function getOrdersByStatus(status: string): Order[] {
  if (status === "全部") return orders;
  return orders.filter((o) => o.status === status);
}

export const orderStatuses = ["待付款", "待发货", "待收货", "待评价"] as const;
