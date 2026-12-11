import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, isAdminRole } from "@/lib/auth";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: {
              select: {
                slug: true,
                quantity: true,
                images: {
                  select: { url: true },
                  take: 1,
                },
              },
            },
          },
        },
        user: { select: { name: true, email: true, avatarUrl: true } },
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // Orders that belong to an account are visible only to that account or an admin.
    // Guest orders stay reachable by their unguessable id (order confirmation page).
    if (order.userId) {
      const sessionUser = await getSessionUser();
      const allowed = sessionUser && (sessionUser.id === order.userId || isAdminRole(sessionUser.role));
      if (!allowed) {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
      }
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error("Error fetching order:", error);
    return NextResponse.json({ error: "Failed to fetch order" }, { status: 500 });
  }
}
