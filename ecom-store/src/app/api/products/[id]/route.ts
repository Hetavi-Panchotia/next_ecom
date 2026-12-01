import { type NextRequest, NextResponse } from "next/server";
import {
  getPublicProductById,
  InvalidProductIdError,
} from "@/lib/services/product.service";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const product = await getPublicProductById(id);

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ product }, { status: 200 });
  } catch (error) {
    if (error instanceof InvalidProductIdError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    console.error("GET /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}

