import { type NextRequest, NextResponse } from "next/server";
import { getPublicProducts } from "@/lib/services/product.service";
import type { ProductSortOption } from "@/types/product";

const ALLOWED_SORTS: ProductSortOption[] = [
  "newest",
  "price-asc",
  "price-desc",
  "rating",
];

function parseOptionalNumber(
  raw: string | null,
  label: string
): { value?: number; error?: string } {
  if (raw === null || raw.trim() === "") {
    return {};
  }

  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return { error: `Invalid ${label} query parameter` };
  }

  return { value: parsed };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const rawSort = searchParams.get("sort");
    if (rawSort && !ALLOWED_SORTS.includes(rawSort as ProductSortOption)) {
      return NextResponse.json(
        { error: "Invalid sort query parameter" },
        { status: 400 }
      );
    }

    const minPriceResult = parseOptionalNumber(
      searchParams.get("minPrice"),
      "minPrice"
    );
    if (minPriceResult.error) {
      return NextResponse.json(
        { error: minPriceResult.error },
        { status: 400 }
      );
    }

    const maxPriceResult = parseOptionalNumber(
      searchParams.get("maxPrice"),
      "maxPrice"
    );
    if (maxPriceResult.error) {
      return NextResponse.json(
        { error: maxPriceResult.error },
        { status: 400 }
      );
    }

    if (
      minPriceResult.value !== undefined &&
      maxPriceResult.value !== undefined &&
      minPriceResult.value > maxPriceResult.value
    ) {
      return NextResponse.json(
        { error: "minPrice cannot be greater than maxPrice" },
        { status: 400 }
      );
    }

    const pageResult = parseOptionalNumber(searchParams.get("page"), "page");
    if (
      pageResult.error ||
      (pageResult.value !== undefined &&
        (!Number.isInteger(pageResult.value) || pageResult.value < 1))
    ) {
      return NextResponse.json(
        { error: "page must be a positive integer" },
        { status: 400 }
      );
    }

    const limitResult = parseOptionalNumber(searchParams.get("limit"), "limit");
    if (
      limitResult.error ||
      (limitResult.value !== undefined &&
        (!Number.isInteger(limitResult.value) ||
          limitResult.value < 1 ||
          limitResult.value > 50))
    ) {
      return NextResponse.json(
        { error: "limit must be an integer between 1 and 50" },
        { status: 400 }
      );
    }

    const result = await getPublicProducts({
      search: searchParams.get("search") ?? undefined,
      category: searchParams.get("category") ?? undefined,
      subCategory: searchParams.get("subCategory") ?? undefined,
      brand: searchParams.get("brand") ?? undefined,
      minPrice: minPriceResult.value,
      maxPrice: maxPriceResult.value,
      sort: (rawSort as ProductSortOption | null) ?? undefined,
      page: pageResult.value,
      limit: limitResult.value,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

