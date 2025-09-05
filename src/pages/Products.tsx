import { useState } from "react";
import { useCategories } from "@/hooks/useCategories";
import { useDeleteProduct, useProducts } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ProductForm } from "@/components/forms/ProductForm";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<string | undefined>();
  const { data: products } = useProducts({ search, pageSize: 50 });
  const { data: categories } = useCategories();
  const del = useDeleteProduct();

  const editing = products?.find(p => p.id === editId);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Input placeholder="Buscar por nome" value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs" />
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button>Novo produto</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editId ? "Editar produto" : "Novo produto"}</DialogTitle></DialogHeader>
            <ProductForm
              id={editId}
              defaultValues={editing}
              onSuccess={() => { setOpen(false); setEditId(undefined); }}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="card p-4 overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead className="text-right">Preço</TableHead>
              <TableHead className="text-right">Estoque</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products?.map(p => (
              <TableRow key={p.id}>
                <TableCell className="font-medium">{p.name}</TableCell>
                <TableCell>{p.categoryName ?? categories?.find(c => c.id === p.categoryId)?.name}</TableCell>
                <TableCell className="text-right">R$ {p.price.toFixed(2)}</TableCell>
                <TableCell className={`text-right ${p.stock < 10 ? "text-red-600" : ""}`}>{p.stock}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button size="sm" variant="outline" onClick={() => { setEditId(p.id); setOpen(true); }}>Editar</Button>
                  <Button size="sm" variant="destructive" onClick={() => del.mutate(p.id)}>Excluir</Button>
                </TableCell>
              </TableRow>
            ))}
            {!products?.length && (
              <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground">Nenhum produto</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
