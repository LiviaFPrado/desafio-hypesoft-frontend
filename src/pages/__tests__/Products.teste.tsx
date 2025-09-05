import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ProductsPage from "../Products";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

describe("ProductsPage", () => {
  it("renderiza título e botão criar", () => {
    const qc = new QueryClient();
    render(
      <QueryClientProvider client={qc}>
        <ProductsPage />
      </QueryClientProvider>
    );
    expect(screen.getByText(/Novo produto/i)).toBeInTheDocument();
  });
});
