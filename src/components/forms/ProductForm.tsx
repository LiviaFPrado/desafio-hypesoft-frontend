import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCategories } from "@/hooks/useCategories";
import { useCreateProduct, useUpdateProduct } from "@/hooks/useProducts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCategories as useCats } from "@/hooks/useCategories";
import { useEffect } from "react";

const Schema = z.object({
  name: z.string().min(2, "Informe o nome"),
  description: z.string().optional(),
  price: z.coerce.number().min(0),
  categoryId: z.string().min(1, "Selecione a categoria"),
  stock: z.coerce.number().int().min(0),
});

type Values = z.infer<typeof Schema>;

export function ProductForm(props: {
  defaultValues?: Partial<Values>;
  id?: string;
  onSuccess?: () => void;
}) {
  const { defaultValues, id, onSuccess } = props;
  const { data: categories } = useCats();
  const create = useCreateProduct();
  const update = useUpdateProduct();

  const form = useForm<Values>({
    resolver: zodResolver(Schema),
    defaultValues: { name: "", price: 0, stock: 0, categoryId: "", ...defaultValues },
  });

  useEffect(() => { if (defaultValues) form.reset(defaultValues as any); }, [defaultValues]);

  const onSubmit = async (v: Values) => {
    if (id) await update.mutateAsync({ id, ...v });
    else await create.mutateAsync(v);
    onSuccess?.();
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label>Nome</Label>
        <Input {...form.register("name")} />
        {form.formState.errors.name && <p className="text-red-500 text-sm">{form.formState.errors.name.message}</p>}
      </div>

      <div>
        <Label>Descrição</Label>
        <Input {...form.register("description")} />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <Label>Preço</Label>
          <Input type="number" step="0.01" {...form.register("price")} />
        </div>
        <div>
          <Label>Estoque</Label>
          <Input type="number" {...form.register("stock")} />
        </div>
        <div>
          <Label>Categoria</Label>
          <Select onValueChange={(v) => form.setValue("categoryId", v)} value={form.watch("categoryId")}>
            <SelectTrigger><SelectValue placeholder="Escolha" /></SelectTrigger>
            <SelectContent>
              {categories?.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
            </SelectContent>
          </Select>
          {form.formState.errors.categoryId && <p className="text-red-500 text-sm">{form.formState.errors.categoryId.message}</p>}
        </div>
      </div>

      <Button type="submit" className="w-full">{id ? "Salvar alterações" : "Criar produto"}</Button>
    </form>
  );
}
