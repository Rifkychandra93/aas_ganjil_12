import prisma from "@/config/prisma";

export const guardDashboardService = async (guardId: string) => {
  const validLogs = await prisma.systemLog.findMany({
    where: {
      userId: guardId,
      action: {
        startsWith: "Scan Tiket #",
        endsWith: "(Valid)",
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const logEntries = validLogs
    .map((log) => {
      const code = log.action
        .replace("Scan Tiket #", "")
        .replace(" (Valid)", "")
        .trim();
      return {
        ticketCode: code,
        scannedAt: log.createdAt,
      };
    })
    .filter((item) => item.ticketCode.length > 0);

  const uniqueCodes = Array.from(new Set(logEntries.map((l) => l.ticketCode)));

  if (uniqueCodes.length === 0) {
    return {
      statusCode: 200,
      success: true,
      data: {
        stats: {
          totalTicketsScanned: 0,
          totalOrdersScanned: 0,
          todayScanned: 0,
          totalEventsScanned: 0,
          totalTicketTypes: 0,
        },
        ticketTypeStats: [],
        eventStats: [],
        recentScans: [],
      },
    };
  }

  const orders = await prisma.order.findMany({
    where: {
      ticketCode: {
        in: uniqueCodes,
      },
    },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      items: {
        include: {
          ticketCategory: {
            include: {
              event: true,
            },
          },
        },
      },
    },
  });

  const orderMap = new Map(orders.map((o) => [o.ticketCode, o]));

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  let totalTicketsScanned = 0;
  let totalOrdersScanned = 0;
  let todayScanned = 0;

  const ticketTypeMap = new Map<string, number>();
  const eventMap = new Map<
    string,
    {
      eventId: string;
      title: string;
      location: string;
      eventDate: string;
      totalScanned: number;
      ticketTypes: Map<string, number>;
    }
  >();

  const seenCodes = new Set<string>();
  const recentScans: Array<{
    ticketCode: string;
    customerName: string;
    eventTitle: string;
    categoryName: string;
    quantity: number;
    scannedAt: string;
  }> = [];

  for (const entry of logEntries) {
    if (seenCodes.has(entry.ticketCode)) continue;
    seenCodes.add(entry.ticketCode);

    const order = orderMap.get(entry.ticketCode);
    if (!order) continue;

    totalOrdersScanned += 1;

    let orderQty = 0;
    const categoryNames: string[] = [];
    let primaryEventTitle = "Konser Musik";

    for (const item of order.items) {
      const qty = item.quantity || 1;
      orderQty += qty;

      const catName = item.ticketCategory?.name || "Reguler";
      if (!categoryNames.includes(catName)) {
        categoryNames.push(catName);
      }

      ticketTypeMap.set(catName, (ticketTypeMap.get(catName) || 0) + qty);

      const ev = item.ticketCategory?.event;
      if (ev) {
        primaryEventTitle = ev.title;
        if (!eventMap.has(ev.id)) {
          eventMap.set(ev.id, {
            eventId: ev.id,
            title: ev.title,
            location: ev.location,
            eventDate: ev.eventDate.toISOString(),
            totalScanned: 0,
            ticketTypes: new Map<string, number>(),
          });
        }
        const evRecord = eventMap.get(ev.id)!;
        evRecord.totalScanned += qty;
        evRecord.ticketTypes.set(
          catName,
          (evRecord.ticketTypes.get(catName) || 0) + qty
        );
      }
    }

    if (orderQty === 0) {
      orderQty = 1;
    }

    totalTicketsScanned += orderQty;

    const scanTime = order.usedAt || entry.scannedAt;
    if (scanTime >= startOfToday) {
      todayScanned += orderQty;
    }

    if (recentScans.length < 15) {
      recentScans.push({
        ticketCode: order.ticketCode,
        customerName: order.user?.name || "Customer",
        eventTitle: primaryEventTitle,
        categoryName: categoryNames.join(", ") || "Reguler",
        quantity: orderQty,
        scannedAt: scanTime.toISOString(),
      });
    }
  }

  const ticketTypeStats = Array.from(ticketTypeMap.entries())
    .map(([name, count]) => ({
      name,
      count,
      percentage:
        totalTicketsScanned > 0
          ? Math.round((count / totalTicketsScanned) * 100)
          : 0,
    }))
    .sort((a, b) => b.count - a.count);

  const eventStats = Array.from(eventMap.values())
    .map((ev) => ({
      eventId: ev.eventId,
      title: ev.title,
      location: ev.location,
      eventDate: ev.eventDate,
      totalScanned: ev.totalScanned,
      ticketTypes: Array.from(ev.ticketTypes.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count),
    }))
    .sort((a, b) => b.totalScanned - a.totalScanned);

  return {
    statusCode: 200,
    success: true,
    data: {
      stats: {
        totalTicketsScanned,
        totalOrdersScanned,
        todayScanned,
        totalEventsScanned: eventStats.length,
        totalTicketTypes: ticketTypeStats.length,
      },
      ticketTypeStats,
      eventStats,
      recentScans,
    },
  };
};
