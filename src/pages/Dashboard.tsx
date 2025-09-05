import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from "recharts";
import { useMemo } from "react";

export default function Dashboard() {
  const { data: products } = useProducts({ pageSize: 1000 });
  const { data: categories } = useCategories();

  const metrics = useMemo(() => {
    const total = products?.length ?? 0;
    const totalValue = products?.reduce((acc, p) => acc + p.price * (p.stock ?? 0), 0) ?? 0;
    const low = products?.filter(p => (p.stock ?? 0) < 10).length ?? 0;

    const perCat = (categories ?? []).map(c => ({
      name: c.name,
      qty: products?.filter(p => p.categoryId === c.id).length ?? 0
    }));

    return { total, totalValue, low, perCat };
  }, [products, categories]);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <Card><CardHeader><CardTitle>Total produtos</CardTitle></CardHeader>
          <CardContent className="text-3xl font-semibold">{metrics.total}</CardContent></Card>

        <Card><CardHeader><CardTitle>Valor total do estoque</CardTitle></CardHeader>
          <CardContent className="text-3xl font-semibold">R$ {metrics.totalValue.toFixed(2)}</CardContent></Card>

        <Card><CardHeader><CardTitle>Estoque baixo (&lt;10)</CardTitle></CardHeader>
          <CardContent className="text-3xl font-semibold">{metrics.low}</CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Produtos por categoria</CardTitle></CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={metrics.perCat}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Bar dataKey="qty" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
