import { useState } from "react";
import { useCategories, useCreateCategory } from "@/hooks/useCategories";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CategoriesPage() {
  const { data: categories } = useCategories();
  const create = useCreateCategory();
  const [name, setName] = useState("");

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader><CardTitle>Criar categoria</CardTitle></CardHeader>
        <CardContent className="flex gap-2">
          <Input placeholder="Nome" value={name} onChange={(e)=>setName(e.target.value)} />
          <Button onClick={() => { if(name.trim()) { create.mutate({ name }); setName(""); } }}>Adicionar</Button>
        </CardContent>
      </Card>

      <div className="card p-4">
        <ul className="space-y-2">
          {categories?.map(c => <li key={c.id} className="border rounded-lg px-3 py-2">{c.name}</li>)}
          {!categories?.length && <li className="text-muted-foreground">Nenhuma categoria</li>}
        </ul>
      </div>
    </div>
  );
}
