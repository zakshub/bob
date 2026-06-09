import { buildProjectManifest } from "@bob/generator";
import { generationRequestSchema, generationResponseSchema } from "@bob/shared";
import { NextResponse } from "next/server";
import { ZodError } from "zod";

export async function POST(request: Request) {
  const startedAt = Date.now();

  try {
    const body = await request.json();
    const payload = generationRequestSchema.parse(body);
    const manifest = buildProjectManifest(payload.input, startedAt);
    const response = generationResponseSchema.parse({ manifest });

    return NextResponse.json(response);
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          error: "Invalid generation request",
          issues: error.issues
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        error: "Generation failed"
      },
      { status: 500 }
    );
  }
}
