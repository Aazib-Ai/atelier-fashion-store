export interface DashboardOrder {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: number;
  status: "Completed" | "Processing" | "Shipped" | "Pending";
  date: string;
}

export interface DashboardStat {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  icon: string;
}

export const stats: DashboardStat[] = [
  {
    title: "Total Revenue",
    value: "Rs. 13,522,600",
    change: "+12.5%",
    changeType: "positive",
    icon: "dollar",
  },
  {
    title: "Total Orders",
    value: "1,248",
    change: "+8.2%",
    changeType: "positive",
    icon: "package",
  },
  {
    title: "Customers",
    value: "3,427",
    change: "+15.3%",
    changeType: "positive",
    icon: "users",
  },
  {
    title: "Conversion Rate",
    value: "3.24%",
    change: "-0.4%",
    changeType: "negative",
    icon: "trending",
  },
];

export const revenueData = [
  { month: "Jan", revenue: 1176000, orders: 89 },
  { month: "Feb", revenue: 1428000, orders: 102 },
  { month: "Mar", revenue: 1344000, orders: 95 },
  { month: "Apr", revenue: 1764000, orders: 128 },
  { month: "May", revenue: 1652000, orders: 117 },
  { month: "Jun", revenue: 2016000, orders: 145 },
  { month: "Jul", revenue: 1904000, orders: 138 },
  { month: "Aug", revenue: 2268000, orders: 162 },
  { month: "Sep", revenue: 2100000, orders: 151 },
  { month: "Oct", revenue: 2576000, orders: 184 },
  { month: "Nov", revenue: 2464000, orders: 176 },
  { month: "Dec", revenue: 2912000, orders: 208 },
];

export const recentOrders: DashboardOrder[] = [
  {
    id: "ORD-7291",
    customer: "Sophia Laurent",
    email: "sophia@email.com",
    product: "Deconstructed Blazer",
    amount: 80920,
    status: "Completed",
    date: "2025-05-05",
  },
  {
    id: "ORD-7290",
    customer: "Marcus Chen",
    email: "marcus@email.com",
    product: "Graffiti Oversized Hoodie",
    amount: 40600,
    status: "Shipped",
    date: "2025-05-05",
  },
  {
    id: "ORD-7289",
    customer: "Isabella Rivera",
    email: "isabella@email.com",
    product: "Geometric Leather Bag",
    amount: 107800,
    status: "Processing",
    date: "2025-05-04",
  },
  {
    id: "ORD-7288",
    customer: "James Okafor",
    email: "james@email.com",
    product: "Monochrome Cashmere Knit",
    amount: 89600,
    status: "Completed",
    date: "2025-05-04",
  },
  {
    id: "ORD-7287",
    customer: "Lena Müller",
    email: "lena@email.com",
    product: "Asymmetric Drape Coat",
    amount: 124600,
    status: "Pending",
    date: "2025-05-03",
  },
  {
    id: "ORD-7286",
    customer: "Amir Patel",
    email: "amir@email.com",
    product: "Patchwork Cargo Pants",
    amount: 54600,
    status: "Shipped",
    date: "2025-05-03",
  },
  {
    id: "ORD-7285",
    customer: "Clara Johansson",
    email: "clara@email.com",
    product: "Chain-Link Statement Belt",
    amount: 43400,
    status: "Completed",
    date: "2025-05-02",
  },
  {
    id: "ORD-7284",
    customer: "Rafael Santos",
    email: "rafael@email.com",
    product: "Sculptural Shoulder Top",
    amount: 49840,
    status: "Processing",
    date: "2025-05-02",
  },
];

export const topProducts = [
  { name: "Graffiti Oversized Hoodie", sales: 312, revenue: 12667200, percentage: 100 },
  { name: "Mesh Layer Tee", sales: 245, revenue: 6105400, percentage: 78 },
  { name: "Structured Linen Shirt", sales: 203, revenue: 9378600, percentage: 65 },
  { name: "Architectural Earrings", sales: 201, revenue: 6753600, percentage: 64 },
  { name: "Patchwork Cargo Pants", sales: 198, revenue: 10810800, percentage: 63 },
];
