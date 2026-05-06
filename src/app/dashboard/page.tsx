"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  stats,
  revenueData,
  recentOrders,
  topProducts,
} from "@/data/dashboard";
import {
  DollarSign,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingBag,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  dollar: DollarSign,
  package: Package,
  users: Users,
  trending: TrendingUp,
};

const statusStyles: Record<string, string> = {
  Completed: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Processing: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Shipped: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Pending: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
};

export default function DashboardPage() {
  const maxRevenue = Math.max(...revenueData.map((d) => d.revenue));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold sm:text-4xl">
          Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Overview of your store performance
        </p>
      </div>

      <Tabs defaultValue="overview" className="space-y-8">
        <TabsList className="bg-white/5 border border-white/10">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          {/* KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = iconMap[stat.icon];
              return (
                <Card
                  key={stat.title}
                  className="border-white/5 bg-white/[0.02] transition-all hover:border-white/10 hover:bg-white/[0.04]"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-muted-foreground">
                        {stat.title}
                      </p>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/10">
                        <Icon className="h-4 w-4 text-rose-400" />
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <div className="mt-1 flex items-center gap-1">
                        {stat.changeType === "positive" ? (
                          <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <ArrowDownRight className="h-3.5 w-3.5 text-rose-400" />
                        )}
                        <span
                          className={`text-xs font-medium ${
                            stat.changeType === "positive"
                              ? "text-emerald-400"
                              : "text-rose-400"
                          }`}
                        >
                          {stat.change}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          vs last month
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Charts Row */}
          <div className="grid gap-6 lg:grid-cols-7">
            {/* Revenue Chart */}
            <Card className="border-white/5 bg-white/[0.02] lg:col-span-4">
              <CardHeader>
                <CardTitle className="text-base">Monthly Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex h-64 items-end gap-2">
                  {revenueData.map((d) => (
                    <div
                      key={d.month}
                      className="group relative flex flex-1 flex-col items-center"
                    >
                      {/* Tooltip */}
                      <div className="absolute -top-10 hidden rounded-md bg-zinc-800 px-2 py-1 text-xs font-medium shadow-lg group-hover:block">
                        Rs. {(d.revenue / 1000000).toFixed(1)}M
                      </div>

                      {/* Bar */}
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-rose-600 to-rose-400 transition-all duration-300 hover:from-rose-500 hover:to-amber-400"
                        style={{
                          height: `${(d.revenue / maxRevenue) * 100}%`,
                          minHeight: "8px",
                        }}
                      />

                      {/* Label */}
                      <span className="mt-2 text-[10px] text-muted-foreground sm:text-xs">
                        {d.month}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Products */}
            <Card className="border-white/5 bg-white/[0.02] lg:col-span-3">
              <CardHeader>
                <CardTitle className="text-base">Top Sellers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-5">
                  {topProducts.map((product, index) => (
                    <div key={product.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-xs font-bold text-muted-foreground">
                            {index + 1}
                          </span>
                          <span className="text-sm font-medium">
                            {product.name}
                          </span>
                        </div>
                        <span className="text-sm font-semibold text-foreground">
                          {product.sales} sold
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-700"
                          style={{ width: `${product.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Orders */}
          <Card className="border-white/5 bg-white/[0.02]">
            <CardHeader>
              <CardTitle className="text-base">Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-white/5 hover:bg-transparent">
                    <TableHead className="text-muted-foreground">
                      Order
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      Customer
                    </TableHead>
                    <TableHead className="hidden text-muted-foreground sm:table-cell">
                      Product
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      Status
                    </TableHead>
                    <TableHead className="text-right text-muted-foreground">
                      Amount
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order) => (
                    <TableRow
                      key={order.id}
                      className="border-white/5 hover:bg-white/[0.02]"
                    >
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-7 w-7">
                            <AvatarFallback className="bg-gradient-to-br from-rose-500/20 to-amber-500/20 text-xs">
                              {order.customer
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">
                              {order.customer}
                            </p>
                            <p className="hidden text-xs text-muted-foreground lg:block">
                              {order.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground sm:table-cell">
                        {order.product}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`text-xs ${statusStyles[order.status]}`}
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-semibold">
                        Rs. {order.amount.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          <Card className="border-white/5 bg-white/[0.02]">
            <CardHeader>
              <CardTitle className="text-base">All Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-white/5 hover:bg-transparent">
                    <TableHead className="text-muted-foreground">
                      Order ID
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      Customer
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      Product
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      Date
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      Status
                    </TableHead>
                    <TableHead className="text-right text-muted-foreground">
                      Amount
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order) => (
                    <TableRow
                      key={order.id}
                      className="border-white/5 hover:bg-white/[0.02]"
                    >
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-7 w-7">
                            <AvatarFallback className="bg-gradient-to-br from-rose-500/20 to-amber-500/20 text-xs">
                              {order.customer
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{order.customer}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {order.product}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {order.date}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`text-xs ${statusStyles[order.status]}`}
                        >
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-semibold">
                        Rs. {order.amount.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <Card className="border-white/5 bg-white/[0.02]">
            <CardHeader>
              <CardTitle className="text-base">Product Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {topProducts.map((product, index) => (
                  <div
                    key={product.name}
                    className="flex items-center gap-4 rounded-lg border border-white/5 bg-white/[0.02] p-4 transition-all hover:border-white/10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500/20 to-amber-500/20">
                      <ShoppingBag className="h-5 w-5 text-rose-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">{product.name}</h3>
                        <span className="text-sm font-bold">
                          Rs. {product.revenue.toLocaleString()}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-4">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-500"
                            style={{ width: `${product.percentage}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {product.sales} units
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
