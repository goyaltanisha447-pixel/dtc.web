const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Status
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', database: 'connected' });
});

// Categories & Subcategories list
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: {
        subcategories: true,
      },
    });
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Products catalog (filtering, sorting, search)
app.get('/api/products', async (req, res) => {
  try {
    const { category, subcategory, brand, priceMin, priceMax, search, sort, vendor } = req.query;

    const where = {};

    // Filter by division / vendor
    if (vendor) {
      where.vendor = vendor.toUpperCase(); // "DTC" or "CVR_ENERSOL"
    }

    // Filter by Category
    if (category) {
      where.subcategory = {
        categoryId: category,
      };
    }

    // Filter by Subcategory (supports comma-separated list)
    if (subcategory) {
      const subcatList = subcategory.split(',');
      where.subcategoryId = {
        in: subcatList
      };
    }

    // Filter by Brand
    if (brand) {
      where.brand = {
        equals: brand,
      };
    }

    // Filter by Price range
    if (priceMin || priceMax) {
      where.price = {};
      if (priceMin) where.price.gte = parseFloat(priceMin);
      if (priceMax) where.price.lte = parseFloat(priceMax);
    }

    // Search query (name, brand, category, subcategory)
    if (search) {
      const searchStr = String(search).toLowerCase();
      where.OR = [
        { name: { contains: searchStr } },
        { brand: { contains: searchStr } },
        { specs: { contains: searchStr } },
      ];
    }

    // Sorting
    let orderBy = { name: 'asc' }; // default
    if (sort) {
      if (sort === 'price_asc') {
        orderBy = { price: 'asc' };
      } else if (sort === 'price_desc') {
        orderBy = { price: 'desc' };
      } else if (sort === 'rating') {
        // Since we can't easily order by average relation rating directly in sqlite prisma without complex aggregation,
        // we'll handle custom logic or order by id for now and handle ratings on client/server if needed,
        // but sorting by price or default is standard.
        orderBy = { price: 'asc' }; 
      }
    }

    const products = await prisma.product.findMany({
      where,
      orderBy,
      include: {
        reviews: true,
        subcategory: {
          include: {
            category: true,
          },
        },
      },
    });

    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Single Product Details
app.get('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        reviews: {
          orderBy: {
            createdAt: 'desc',
          },
        },
        subcategory: {
          include: {
            category: true,
          },
        },
      },
    });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error('Error fetching product details:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Submit a Review
app.post('/api/reviews', async (req, res) => {
  try {
    const { productId, customerName, rating, comment, images } = req.body;
    
    if (!productId || !customerName || !rating || !comment) {
      return res.status(400).json({ error: 'Missing required review fields' });
    }

    const review = await prisma.review.create({
      data: {
        productId,
        customerName,
        rating: parseInt(rating),
        comment,
        images: images || '',
        verifiedPurchase: true,
      },
    });

    res.status(201).json(review);
  } catch (error) {
    console.error('Error submitting review:', error);
    res.status(500).json({ error: 'Failed to submit review' });
  }
});

// Create Order (DTC)
app.post('/api/orders', async (req, res) => {
  try {
    const { 
      items, 
      customerName, 
      customerPhone, 
      customerEmail, 
      address, 
      gstClaimed, 
      gstCompany, 
      gstNumber,
      paymentId,
      paymentStatus
    } = req.body;

    if (!items || !customerName || !customerPhone || !customerEmail || !address) {
      return res.status(400).json({ error: 'Missing required order details' });
    }

    // Generate a unique Inquiry/Order ID (e.g. DTC-123456)
    const orderId = `DTC-${Math.floor(100000 + Math.random() * 900000)}`;

    const order = await prisma.order.create({
      data: {
        id: orderId,
        items: typeof items === 'string' ? items : JSON.stringify(items),
        customerName,
        customerPhone,
        customerEmail,
        address,
        paymentStatus: paymentStatus || 'PENDING',
        paymentId: paymentId || null,
        gstClaimed: !!gstClaimed,
        gstCompany: gstCompany || null,
        gstNumber: gstNumber || null,
        orderStatus: 'PLACED',
      },
    });

    // Update stock for purchased products
    const parsedItems = typeof items === 'string' ? JSON.parse(items) : items;
    for (const item of parsedItems) {
      try {
        const prod = await prisma.product.findUnique({ where: { id: item.id } });
        if (prod) {
          const newStock = Math.max(0, prod.stock - item.quantity);
          await prisma.product.update({
            where: { id: item.id },
            data: { stock: newStock },
          });
        }
      } catch (stockError) {
        console.error('Error updating stock for product:', item.id, stockError);
      }
    }

    res.status(201).json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get orders by customer name
app.get('/api/orders', async (req, res) => {
  try {
    const { name } = req.query;
    if (!name) {
      return res.status(400).json({ error: 'Customer name query parameter is required' });
    }

    const orders = await prisma.order.findMany({
      where: {
        customerName: name,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json(orders);
  } catch (error) {
    console.error('Error fetching customer orders:', error);
    res.status(500).json({ error: 'Failed to fetch customer orders' });
  }
});

// Track Order Status
app.get('/api/orders/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const order = await prisma.order.findUnique({
      where: { id },
    });

    if (!order) {
      return res.status(404).json({ error: 'Order not found. Please double-check the Order ID.' });
    }

    res.json(order);
  } catch (error) {
    console.error('Error tracking order:', error);
    res.status(500).json({ error: 'Failed to track order' });
  }
});

// Create Service Quote Request (CVR Enersol)
app.post('/api/service-requests', async (req, res) => {
  try {
    const {
      name,
      phone,
      pincode,
      serviceType,
      propertyDetails,
      budgetRange,
      preferredDate,
    } = req.body;

    if (!name || !phone || !pincode || !serviceType || !propertyDetails || !budgetRange) {
      return res.status(400).json({ error: 'Missing required service request fields' });
    }

    // Check pincode serviceability: CVR Enersol operates only in Hyderabad (pincodes starting with 500)
    const hyderabadPincodeRegex = /^500\d{3}$/;
    if (!hyderabadPincodeRegex.test(pincode)) {
      return res.status(400).json({ 
        error: 'Pincode not serviceable for installation services. CVR Enersol only operates within Hyderabad (pincodes starting with 500). We can ship equipment nationwide, but engineering services are blocked.' 
      });
    }

    const serviceRequest = await prisma.serviceRequest.create({
      data: {
        name,
        phone,
        pincode,
        serviceType,
        propertyDetails,
        budgetRange,
        preferredDate: preferredDate || null,
        status: 'NEW',
      },
    });

    res.status(201).json(serviceRequest);
  } catch (error) {
    console.error('Error creating service request:', error);
    res.status(500).json({ error: 'Failed to submit service request' });
  }
});

// Submit a Complaint
app.post('/api/complaints', async (req, res) => {
  try {
    const { customerName, phone, email, orderId, issueType, description } = req.body;
    
    if (!customerName || !phone || !issueType || !description) {
      return res.status(400).json({ error: 'Missing required complaint fields' });
    }

    // Generate a unique Complaint ID (e.g. COM-123456)
    const complaintId = `COM-${Math.floor(100000 + Math.random() * 900000)}`;

    const complaint = await prisma.complaint.create({
      data: {
        id: complaintId,
        customerName,
        phone,
        email: email || null,
        orderId: orderId || null,
        issueType,
        description,
        status: 'OPEN',
      },
    });

    res.status(201).json(complaint);
  } catch (error) {
    console.error('Error creating complaint:', error);
    res.status(500).json({ error: 'Failed to submit complaint' });
  }
});

// Track Complaint Status
app.get('/api/complaints/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const complaint = await prisma.complaint.findUnique({
      where: { id },
    });

    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found. Please double-check the Ticket ID.' });
    }

    res.json(complaint);
  } catch (error) {
    console.error('Error tracking complaint:', error);
    res.status(500).json({ error: 'Failed to track complaint' });
  }
});

// ADMIN ENDPOINTS

// Get All Complaints (Admin)
app.get('/api/admin/complaints', async (req, res) => {
  try {
    const complaints = await prisma.complaint.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    res.json(complaints);
  } catch (error) {
    console.error('Error fetching admin complaints:', error);
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
});

// Update Complaint Status (Admin)
app.put('/api/admin/complaints/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // "OPEN", "IN_PROGRESS", "RESOLVED"

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const complaint = await prisma.complaint.update({
      where: { id },
      data: { status },
    });

    res.json(complaint);
  } catch (error) {
    console.error('Error updating complaint status:', error);
    res.status(500).json({ error: 'Failed to update status' });
  }
});

// Get All Orders (Admin)
app.get('/api/admin/orders', async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    res.json(orders);
  } catch (error) {
    console.error('Error fetching admin orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get All Service Requests (Admin)
app.get('/api/admin/services', async (req, res) => {
  try {
    const services = await prisma.serviceRequest.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    res.json(services);
  } catch (error) {
    console.error('Error fetching admin service requests:', error);
    res.status(500).json({ error: 'Failed to fetch service requests' });
  }
});

// Update Order Status (Admin)
app.put('/api/admin/orders/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { orderStatus, paymentStatus } = req.body;

    const updateData = {};
    if (orderStatus) updateData.orderStatus = orderStatus; // "PLACED", "PACKED", "SHIPPED", "DELIVERED"
    if (paymentStatus) updateData.paymentStatus = paymentStatus; // "PENDING", "SUCCESS", "FAILED"

    const order = await prisma.order.update({
      where: { id },
      data: updateData,
    });

    res.json(order);
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

// Update Service Request Status (Admin)
app.put('/api/admin/services/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // "NEW", "CONTACTED", "QUOTED", "CONVERTED"

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const service = await prisma.serviceRequest.update({
      where: { id },
      data: { status },
    });

    res.json(service);
  } catch (error) {
    console.error('Error updating service request status:', error);
    res.status(500).json({ error: 'Failed to update status' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
