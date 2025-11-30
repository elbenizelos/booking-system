import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

/* =========================================
   HEALTH CHECK
========================================= */
app.get("/", (req, res) => {
  res.send("Booking backend is running");
});

/* =========================================
   BOOKINGS ROUTES (CRUD)
========================================= */

// GET all bookings for a business
app.get("/api/bookings/:businessId", async (req, res) => {
  try {
    const { businessId } = req.params;

    const bookings = await prisma.booking.findMany({
      where: { businessId },
      include: {
        service: true,
        staff: true,
        client: true,
      },
      orderBy: { date: "asc" },
    });

    res.json(bookings);
  } catch (err) {
    console.error("GET BOOKINGS ERROR:", err);
    res.status(500).json({ error: "Failed to load bookings" });
  }
});

// CREATE booking
app.post("/api/bookings", async (req, res) => {
  try {
    const {
      clientName,
      clientPhone,
      date,
      serviceId,
      staffId,
      businessId,
      clientId, // optional
    } = req.body;

    const booking = await prisma.booking.create({
      data: {
        clientName,
        clientPhone,
        date: new Date(date),
        serviceId,
        staffId,
        businessId,
        clientId: clientId || null,
      },
    });

    res.json(booking);
  } catch (err) {
    console.error("CREATE BOOKING ERROR:", err);
    res.status(500).json({ error: "Failed to create booking" });
  }
});

// UPDATE booking
app.put("/api/bookings/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const {
      clientName,
      clientPhone,
      date,
      serviceId,
      staffId,
      clientId,
    } = req.body;

    const booking = await prisma.booking.update({
      where: { id },
      data: {
        clientName,
        clientPhone,
        date: new Date(date),
        serviceId,
        staffId,
        clientId: clientId || null,
      },
    });

    res.json(booking);
  } catch (err) {
    console.error("UPDATE BOOKING ERROR:", err);
    res.status(500).json({ error: "Failed to update booking" });
  }
});

// DELETE booking
app.delete("/api/bookings/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.booking.delete({ where: { id } });

    res.json({ success: true });
  } catch (err) {
    console.error("DELETE BOOKING ERROR:", err);
    res.status(500).json({ error: "Failed to delete booking" });
  }
});

/* =========================================
   STAFF ROUTES (CRUD)
========================================= */

// GET staff for a business
app.get("/api/staff/:businessId", async (req, res) => {
  try {
    const { businessId } = req.params;
    const staff = await prisma.staff.findMany({
      where: { businessId },
      orderBy: { name: "asc" },
    });
    res.json(staff);
  } catch (err) {
    console.error("GET STAFF ERROR:", err);
    res.status(500).json({ error: "Failed to load staff" });
  }
});

// CREATE staff
app.post("/api/staff", async (req, res) => {
  try {
    const { name, businessId } = req.body;
    const staff = await prisma.staff.create({
      data: { name, businessId },
    });
    res.json(staff);
  } catch (err) {
    console.error("CREATE STAFF ERROR:", err);
    res.status(500).json({ error: "Failed to create staff" });
  }
});

// UPDATE staff
app.put("/api/staff/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const staff = await prisma.staff.update({
      where: { id },
      data: { name },
    });

    res.json(staff);
  } catch (err) {
    console.error("UPDATE STAFF ERROR:", err);
    res.status(500).json({ error: "Failed to update staff" });
  }
});

// DELETE staff
app.delete("/api/staff/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.staff.delete({ where: { id } });

    res.json({ success: true });
  } catch (err) {
    console.error("DELETE STAFF ERROR:", err);
    res.status(500).json({ error: "Failed to delete staff" });
  }
});

/* =========================================
   SERVICES ROUTES (CRUD)
========================================= */

// GET services for a business
app.get("/api/services/:businessId", async (req, res) => {
  try {
    const { businessId } = req.params;
    const services = await prisma.service.findMany({
      where: { businessId },
      orderBy: { name: "asc" },
    });
    res.json(services);
  } catch (err) {
    console.error("GET SERVICES ERROR:", err);
    res.status(500).json({ error: "Failed to load services" });
  }
});

// CREATE service
app.post("/api/services", async (req, res) => {
  try {
    const { name, price, duration, businessId } = req.body;

    const service = await prisma.service.create({
      data: {
        name,
        price,
        duration,
        businessId,
      },
    });

    res.json(service);
  } catch (err) {
    console.error("CREATE SERVICE ERROR:", err);
    res.status(500).json({ error: "Failed to create service" });
  }
});

// UPDATE service
app.put("/api/services/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, duration } = req.body;

    const service = await prisma.service.update({
      where: { id },
      data: { name, price, duration },
    });

    res.json(service);
  } catch (err) {
    console.error("UPDATE SERVICE ERROR:", err);
    res.status(500).json({ error: "Failed to update service" });
  }
});

// DELETE service
app.delete("/api/services/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.service.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    console.error("DELETE SERVICE ERROR:", err);
    res.status(500).json({ error: "Failed to delete service" });
  }
});

/* =========================================
   CLIENTS ROUTES (CRUD)
========================================= */

// GET clients for a business
app.get("/api/clients/:businessId", async (req, res) => {
  try {
    const { businessId } = req.params;
    const clients = await prisma.client.findMany({
      where: { businessId },
      orderBy: { createdAt: "desc" },
      include: {
        bookings: true,
      },
    });
    res.json(clients);
  } catch (err) {
    console.error("GET CLIENTS ERROR:", err);
    res.status(500).json({ error: "Failed to load clients" });
  }
});

// CREATE client
app.post("/api/clients", async (req, res) => {
  try {
    const { name, phone, email, businessId } = req.body;

    const client = await prisma.client.create({
      data: { name, phone, email, businessId },
    });

    res.json(client);
  } catch (err) {
    console.error("CREATE CLIENT ERROR:", err);
    res.status(500).json({ error: "Failed to create client" });
  }
});

// UPDATE client
app.put("/api/clients/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, email } = req.body;

    const client = await prisma.client.update({
      where: { id },
      data: { name, phone, email },
    });

    res.json(client);
  } catch (err) {
    console.error("UPDATE CLIENT ERROR:", err);
    res.status(500).json({ error: "Failed to update client" });
  }
});

// DELETE client
app.delete("/api/clients/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.client.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    console.error("DELETE CLIENT ERROR:", err);
    res.status(500).json({ error: "Failed to delete client" });
  }
});

/* =========================================
   PAYMENTS ROUTES (CRUD)
========================================= */

// GET payments for a business
app.get("/api/payments/:businessId", async (req, res) => {
  try {
    const { businessId } = req.params;

    const payments = await prisma.payment.findMany({
      where: { businessId },
      orderBy: { createdAt: "desc" },
      include: {
        booking: {
          include: {
            service: true,
            staff: true,
          },
        },
      },
    });

    res.json(payments);
  } catch (err) {
    console.error("GET PAYMENTS ERROR:", err);
    res.status(500).json({ error: "Failed to load payments" });
  }
});

// CREATE payment
app.post("/api/payments", async (req, res) => {
  try {
    const { amount, method, status, bookingId, businessId } = req.body;

    const payment = await prisma.payment.create({
      data: {
        amount,
        method,
        status,
        bookingId,
        businessId,
      },
    });

    res.json(payment);
  } catch (err) {
    console.error("CREATE PAYMENT ERROR:", err);
    res.status(500).json({ error: "Failed to create payment" });
  }
});

// UPDATE payment
app.put("/api/payments/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, method, status } = req.body;

    const payment = await prisma.payment.update({
      where: { id },
      data: { amount, method, status },
    });

    res.json(payment);
  } catch (err) {
    console.error("UPDATE PAYMENT ERROR:", err);
    res.status(500).json({ error: "Failed to update payment" });
  }
});

// DELETE payment
app.delete("/api/payments/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.payment.delete({ where: { id } });
    res.json({ success: true });
  } catch (err) {
    console.error("DELETE PAYMENT ERROR:", err);
    res.status(500).json({ error: "Failed to delete payment" });
  }
});

/* =========================================
   DASHBOARD / STATS
========================================= */

app.get("/api/dashboard/:businessId", async (req, res) => {
  try {
    const { businessId } = req.params;
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [totalBookings, upcomingBookings, totalClients, revenueAgg, revenueMonthAgg, topStaff, topServices] =
      await Promise.all([
        prisma.booking.count({ where: { businessId } }),
        prisma.booking.count({
          where: { businessId, date: { gte: now } },
        }),
        prisma.client.count({ where: { businessId } }),
        prisma.payment.aggregate({
          where: { businessId, status: "PAID" },
          _sum: { amount: true },
        }),
        prisma.payment.aggregate({
          where: {
            businessId,
            status: "PAID",
            createdAt: { gte: startOfMonth },
          },
          _sum: { amount: true },
        }),
        prisma.booking.groupBy({
          by: ["staffId"],
          where: { businessId },
          _count: { _all: true },
          orderBy: { _count: { _all: "desc" } },
          take: 5,
        }),
        prisma.booking.groupBy({
          by: ["serviceId"],
          where: { businessId },
          _count: { _all: true },
          orderBy: { _count: { _all: "desc" } },
          take: 5,
        }),
      ]);

    res.json({
      totalBookings,
      upcomingBookings,
      totalClients,
      totalRevenue: revenueAgg._sum.amount ?? 0,
      revenueThisMonth: revenueMonthAgg._sum.amount ?? 0,
      topStaff,
      topServices,
    });
  } catch (err) {
    console.error("DASHBOARD ERROR:", err);
    res.status(500).json({ error: "Failed to load dashboard stats" });
  }
});

/* =========================================
   START SERVER
========================================= */

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// optional: close prisma on exit
process.on("SIGINT", async () => {
  await prisma.$disconnect();
  process.exit(0);
});
