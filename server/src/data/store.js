const users = [
  {
    id: 'usr_1001',
    name: 'Keshav Sharma',
    email: 'keshav@commercedesk.dev',
    role: 'owner',
    createdAt: '2026-03-18T09:30:00.000Z'
  },
  {
    id: 'usr_1002',
    name: 'Nina Patel',
    email: 'nina@commercedesk.dev',
    role: 'manager',
    createdAt: '2026-03-23T14:10:00.000Z'
  },
  {
    id: 'usr_1003',
    name: 'Aarav Mehta',
    email: 'aarav@commercedesk.dev',
    role: 'support',
    createdAt: '2026-04-02T08:45:00.000Z'
  },
  {
    id: 'usr_1004',
    name: 'Olivia Reed',
    email: 'olivia@commercedesk.dev',
    role: 'customer',
    createdAt: '2026-04-04T11:20:00.000Z'
  }
];

const products = [
  {
    id: 'prd_1001',
    name: 'Wireless Headphones',
    description: 'Noise-isolated over-ear headphones for desk and travel use.',
    price: 129,
    category: 'Electronics',
    stock: 24,
    createdAt: '2026-04-01T08:00:00.000Z'
  },
  {
    id: 'prd_1002',
    name: 'Desk Lamp',
    description: 'Minimal task lamp with adjustable warmth settings.',
    price: 49,
    category: 'Home',
    stock: 42,
    createdAt: '2026-04-05T10:15:00.000Z'
  },
  {
    id: 'prd_1003',
    name: 'Ergonomic Mouse',
    description: 'Wireless productivity mouse designed for long admin sessions.',
    price: 79,
    category: 'Accessories',
    stock: 31,
    createdAt: '2026-04-07T09:00:00.000Z'
  },
  {
    id: 'prd_1004',
    name: 'Standing Desk Mat',
    description: 'Support mat for standing workstations and retail counters.',
    price: 95,
    category: 'Office',
    stock: 17,
    createdAt: '2026-04-10T12:30:00.000Z'
  }
];

const orders = [
  {
    id: 'ord_2001',
    userId: 'usr_1004',
    customerName: 'Olivia Reed',
    customerEmail: 'olivia@commercedesk.dev',
    items: [
      {
        id: 'itm_9001',
        orderId: 'ord_2001',
        productId: 'prd_1001',
        productName: 'Wireless Headphones',
        quantity: 1,
        price: 129
      }
    ],
    total: 129,
    status: 'Pending',
    createdAt: '2026-04-08T10:00:00.000Z'
  },
  {
    id: 'ord_2002',
    userId: 'usr_1002',
    customerName: 'Nina Patel',
    customerEmail: 'nina@commercedesk.dev',
    items: [
      {
        id: 'itm_9002',
        orderId: 'ord_2002',
        productId: 'prd_1002',
        productName: 'Desk Lamp',
        quantity: 1,
        price: 49
      },
      {
        id: 'itm_9003',
        orderId: 'ord_2002',
        productId: 'prd_1003',
        productName: 'Ergonomic Mouse',
        quantity: 1,
        price: 79
      }
    ],
    total: 128,
    status: 'Processing',
    createdAt: '2026-04-10T13:30:00.000Z'
  },
  {
    id: 'ord_2003',
    userId: 'usr_1001',
    customerName: 'Keshav Sharma',
    customerEmail: 'keshav@commercedesk.dev',
    items: [
      {
        id: 'itm_9004',
        orderId: 'ord_2003',
        productId: 'prd_1004',
        productName: 'Standing Desk Mat',
        quantity: 2,
        price: 95
      }
    ],
    total: 190,
    status: 'Completed',
    createdAt: '2026-04-12T09:20:00.000Z'
  },
  {
    id: 'ord_2004',
    userId: 'usr_1003',
    customerName: 'Aarav Mehta',
    customerEmail: 'aarav@commercedesk.dev',
    items: [
      {
        id: 'itm_9005',
        orderId: 'ord_2004',
        productId: 'prd_1002',
        productName: 'Desk Lamp',
        quantity: 1,
        price: 49
      }
    ],
    total: 49,
    status: 'Cancelled',
    createdAt: '2026-04-13T15:45:00.000Z'
  }
];

export const store = {
  users,
  products,
  orders
};
