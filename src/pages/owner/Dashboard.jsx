import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { cars, bookings, user, updateBookingStatus } = useContext(AppContext);
  const currency = import.meta.env.VITE_CURRENCY;

  // Filter listings & bookings owned by this owner
  const ownerCars = cars.filter(c => String(c.owner) === String(user?._id));
  const ownerBookings = bookings.filter(b => String(b.owner) === String(user?._id));

  // Calculations
  const pendingBookings = ownerBookings.filter(b => b.status === 'pending').length;
  const activeBookings = ownerBookings.filter(b => b.status === 'confirmed').length;
  const completedBookings = ownerBookings.filter(b => b.status === 'completed').length;
  
  const totalEarnings = ownerBookings
    .filter(b => b.status === 'confirmed' || b.status === 'completed')
    .reduce((sum, b) => sum + b.price, 0);

  const recentBookings = ownerBookings.slice(0, 5);

  // --- Chart 1: SVG Revenue Trend Area Chart (Last 6 Months) ---
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const last6Months = [];
  const today = new Date();
  
  for (let i = 5; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    last6Months.push({
      name: monthNames[d.getMonth()],
      year: d.getFullYear(),
      monthIndex: d.getMonth(),
      revenue: 0
    });
  }

  // Populate dynamic revenues
  ownerBookings.forEach(b => {
    if (b.status === 'confirmed' || b.status === 'completed') {
      const bDate = new Date(b.createdAt);
      const match = last6Months.find(m => m.monthIndex === bDate.getMonth() && m.year === bDate.getFullYear());
      if (match) {
        match.revenue += b.price;
      }
    }
  });

  // SVG dimensions & coords
  const chartWidth = 500;
  const chartHeight = 150;
  const paddingLeft = 45;
  const paddingRight = 15;
  const paddingTop = 15;
  const paddingBottom = 25;
  const graphWidth = chartWidth - paddingLeft - paddingRight;
  const graphHeight = chartHeight - paddingTop - paddingBottom;

  const maxRevenue = Math.max(...last6Months.map(m => m.revenue), 2000);

  const points = last6Months.map((m, index) => {
    const x = paddingLeft + (index * (graphWidth / (last6Months.length - 1)));
    const y = paddingTop + graphHeight - ((m.revenue / maxRevenue) * graphHeight);
    return { x, y, ...m };
  });

  const linePath = points.length > 0 
    ? `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')
    : '';

  const areaPath = points.length > 0
    ? `${linePath} L ${points[points.length - 1].x} ${paddingTop + graphHeight} L ${points[0].x} ${paddingTop + graphHeight} Z`
    : '';

  // --- Chart 2: SVG Donut Chart for Booking Categories ---
  const categoriesMap = {};
  ownerBookings.forEach(b => {
    const cat = b.car.category || 'Sedan';
    categoriesMap[cat] = (categoriesMap[cat] || 0) + 1;
  });

  const categoryTotal = Object.values(categoriesMap).reduce((sum, v) => sum + v, 0);
  const colorPalette = ['#2563eb', '#10b981', '#8b5cf6', '#f97316', '#ec4899', '#64748b'];

  const donutData = Object.keys(categoriesMap).map((cat, i) => ({
    name: cat,
    count: categoriesMap[cat],
    percentage: categoryTotal > 0 ? (categoriesMap[cat] / categoryTotal) * 100 : 0,
    color: colorPalette[i % colorPalette.length]
  }));

  const donutR = 40;
  const donutCircum = 2 * Math.PI * donutR;
  let accumulatedPercent = 0;

  const handleApprove = (bookingId) => {
    updateBookingStatus(bookingId, 'confirmed');
  };

  const handleReject = (bookingId) => {
    if (window.confirm("Are you sure you want to reject this reservation?")) {
      updateBookingStatus(bookingId, 'cancelled');
    }
  };

  const handleComplete = (bookingId) => {
    updateBookingStatus(bookingId, 'completed');
  };

  // --- printable Financial Report Compiler ---
  const handleExportReport = () => {
    const carPerformanceHTML = ownerCars.map(car => {
      const carBookings = ownerBookings.filter(b => b.car._id === car._id && (b.status === 'confirmed' || b.status === 'completed'));
      const bookingsCount = carBookings.length;
      const revenue = carBookings.reduce((sum, b) => sum + b.price, 0);
      
      return `
        <tr>
          <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: left;">
            <strong>${car.brand} ${car.model}</strong><br/>
            <span style="font-size: 10px; color: #64748b; text-transform: uppercase;">${car.category} • ${car.year}</span>
          </td>
          <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: center;">${bookingsCount}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: center;">${car.location}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: right;">${currency}${car.pricePerDay}</td>
          <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: bold; color: #2563eb;">${currency}${revenue.toLocaleString()}</td>
        </tr>
      `;
    }).join('');

    const reportWindow = window.open('', '_blank');
    reportWindow.document.write(`
      <html>
        <head>
          <title>CarRental - Fleet Financial Statement</title>
          <style>
            body { font-family: 'Inter', sans-serif; color: #1e293b; padding: 40px; line-height: 1.5; }
            .report-card { max-width: 800px; margin: 0 auto; border: 1px solid #e2e8f0; padding: 40px; border-radius: 16px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05); }
            .header { border-bottom: 3px solid #2563eb; padding-bottom: 20px; margin-bottom: 25px; display: flex; justify-content: space-between; align-items: flex-end; }
            .logo { font-size: 26px; font-weight: 800; color: #2563eb; text-decoration: none; }
            .title { font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; color: #64748b; font-weight: bold; }
            .grid-stats { display: grid; grid-template-cols: repeat(4, 1fr); gap: 20px; margin-bottom: 35px; }
            .stat-box { background-color: #f8fafc; border: 1px solid #f1f5f9; padding: 15px; border-radius: 10px; text-align: center; }
            .stat-val { font-size: 20px; font-weight: bold; color: #0f172a; margin-top: 5px; }
            .stat-lbl { font-size: 10px; color: #64748b; font-weight: 600; text-transform: uppercase; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px; }
            th { background-color: #f8fafc; padding: 12px; font-weight: 700; color: #475569; text-transform: uppercase; font-size: 11px; border-bottom: 2px solid #e2e8f0; }
            .footer { text-align: center; font-size: 10px; color: #94a3b8; margin-top: 50px; border-top: 1px dashed #e2e8f0; padding-top: 20px; }
            @media print {
              body { padding: 0; }
              .report-card { border: none; box-shadow: none; padding: 0; }
            }
          </style>
        </head>
        <body>
          <div class="report-card">
            <div class="header">
              <div>
                <span class="logo" style="font-weight:bold; font-size:26px; color:#2563eb;">CarRental</span><br/>
                <span style="font-size: 12px; color: #64748b;">Fleet Operations Ledger</span>
              </div>
              <div style="text-align: right;">
                <div class="title">Financial Statement</div>
                <div style="font-size: 12px; color: #64748b; margin-top: 3px;">Date Generated: ${new Date().toLocaleDateString()}</div>
              </div>
            </div>

            <div style="margin-bottom: 25px;">
              <h3 style="margin: 0; font-size: 16px; color: #0f172a;">Host Information</h3>
              <p style="margin: 5px 0 0 0; font-size: 13px; color: #475569; line-height: 1.6;">
                <strong>Owner Name:</strong> ${user?.name || 'GreatStack'}<br/>
                <strong>Email:</strong> ${user?.email || 'admin@example.com'}<br/>
                <strong>Role:</strong> Authorized Car Rental Vendor
              </p>
            </div>

            <div class="grid-stats">
              <div class="stat-box">
                <div class="stat-lbl">Active Fleet</div>
                <div class="stat-val">${ownerCars.length}</div>
              </div>
              <div class="stat-box">
                <div class="stat-lbl">Total Bookings</div>
                <div class="stat-val">${ownerBookings.length}</div>
              </div>
              <div class="stat-box">
                <div class="stat-lbl">Pending Approvals</div>
                <div class="stat-val">${pendingBookings}</div>
              </div>
              <div class="stat-box">
                <div class="stat-lbl">Total Revenue</div>
                <div class="stat-val" style="color: #10b981;">${currency}${totalEarnings.toLocaleString()}</div>
              </div>
            </div>

            <h3 style="font-size: 15px; color: #0f172a; margin-bottom: 10px; border-bottom: 1px solid #f1f5f9; padding-bottom: 5px;">Asset Performance Breakdown</h3>
            <table>
              <thead>
                <tr>
                  <th style="text-align: left;">Vehicle Details</th>
                  <th>Reservations</th>
                  <th>Base Hub</th>
                  <th style="text-align: right;">Daily Price</th>
                  <th style="text-align: right;">Total Income</th>
                </tr>
              </thead>
              <tbody>
                ${carPerformanceHTML || '<tr><td colspan="5" style="text-align:center; padding: 20px; color: #94a3b8;">No listed vehicles found.</td></tr>'}
              </tbody>
            </table>

            <div class="footer">
              <p>CarRental Platform Inc. • Secure Vendor Settlement Division</p>
              <p>This statement constitutes a client-side calculated balance ledger and is intended for host reporting use.</p>
            </div>
          </div>
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `);
    reportWindow.document.close();
  };

  return (
    <div className="space-y-8 pb-12 select-none animate-fadeIn">
      {/* Top Header Row with Export */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-150 pb-5">
        <div>
          <h2 className="text-xl font-bold text-gray-900 font-sans">Business Analytics</h2>
          <p className="text-xs text-gray-400 mt-0.5 font-medium">Real-time indicators of your luxury car fleet operations</p>
        </div>
        <button
          onClick={handleExportReport}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-gray-200 hover:border-primary text-gray-650 hover:text-primary rounded-xl text-xs font-semibold shadow-sm hover:shadow-md cursor-pointer transition-colors focus:outline-none"
        >
          <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2a4 4 0 00-4-4H5m11 0h3a4 4 0 014 4v2m-3-4h.01M9 16h.01m8-9h.01M9 12h.01M9 8h.01M17 12h.01M17 8h.01" />
          </svg>
          Export Financial Statement
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Earnings Card */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Total Revenue</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{currency}{totalEarnings.toLocaleString()}</h3>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-xxs text-gray-400 mt-4">Calculated from confirmed & completed bookings</p>
        </div>

        {/* Total Bookings Card */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Total Bookings</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{ownerBookings.length}</h3>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            </div>
          </div>
          <p className="text-xxs text-gray-400 mt-4">
            {activeBookings} active • {completedBookings} finished
          </p>
        </div>

        {/* Pending Bookings Card */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Pending Approvals</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{pendingBookings}</h3>
            </div>
            <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <p className="text-xxs text-amber-600 font-semibold mt-4">Requires immediate attention</p>
        </div>

        {/* Total Listed Cars Card */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Cars Listed</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">{ownerCars.length}</h3>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4m0 0" />
              </svg>
            </div>
          </div>
          <p className="text-xxs text-gray-400 mt-4">
            {ownerCars.filter(c => c.isAvailable).length} available for rent
          </p>
        </div>
      </div>

      {/* SVG Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Revenue Trend Area Chart */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm lg:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-gray-800">Monthly Revenue Trend</h4>
            <p className="text-xxs text-gray-400 mt-0.5">Summary of invoice capture (last 6 months)</p>
          </div>

          <div className="my-4 relative w-full h-[150px]">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full">
              <defs>
                <linearGradient id="revenue-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0.00" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((r, i) => {
                const y = paddingTop + graphHeight * r;
                return (
                  <line 
                    key={i} 
                    x1={paddingLeft} 
                    y1={y} 
                    x2={chartWidth - paddingRight} 
                    y2={y} 
                    stroke="#e2e8f0" 
                    strokeWidth="1" 
                    strokeDasharray="4 4" 
                  />
                );
              })}

              {/* Area path */}
              {areaPath && <path d={areaPath} fill="url(#revenue-grad)" />}
              
              {/* Line path */}
              {linePath && <path d={linePath} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />}

              {/* Dots and Values */}
              {points.map((p, i) => (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="4.5" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
                  <text 
                    x={p.x} 
                    y={p.y - 8} 
                    textAnchor="middle" 
                    className="text-[9px] font-bold fill-primary font-sans"
                  >
                    {p.revenue > 0 ? `₹${(p.revenue / 1000).toFixed(1)}k` : ''}
                  </text>
                  {/* Month Label */}
                  <text 
                    x={p.x} 
                    y={chartHeight - 8} 
                    textAnchor="middle" 
                    className="text-[9px] font-semibold fill-gray-400 font-sans"
                  >
                    {p.name}
                  </text>
                </g>
              ))}

              {/* Y Axis Values */}
              {[0, 0.5, 1].map((r, i) => {
                const val = maxRevenue * (1 - r);
                const y = paddingTop + graphHeight * r + 3;
                return (
                  <text 
                    key={i} 
                    x={paddingLeft - 8} 
                    y={y} 
                    textAnchor="end" 
                    className="text-[8px] font-bold fill-gray-400 font-sans"
                  >
                    ₹{(val / 1000).toFixed(1)}k
                  </text>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Chart 2: Booking Category Donut Chart */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm lg:col-span-1 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-gray-800">Booking Distribution</h4>
            <p className="text-xxs text-gray-400 mt-0.5">Bookings split by car category</p>
          </div>

          {categoryTotal > 0 ? (
            <div className="flex flex-col items-center sm:flex-row lg:flex-col xl:flex-row gap-6 my-4 w-full justify-center">
              {/* Donut Draw */}
              <div className="relative w-28 h-28 shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  {donutData.map((d, i) => {
                    const strokeDashoffset = donutCircum - (d.percentage / 100) * donutCircum;
                    const strokeDasharray = `${donutCircum} ${donutCircum}`;
                    const strokeOffset = donutCircum - (accumulatedPercent / 100) * donutCircum;
                    accumulatedPercent += d.percentage;

                    return (
                      <circle
                        key={d.name}
                        cx="50"
                        cy="50"
                        r={donutR}
                        fill="transparent"
                        stroke={d.color}
                        strokeWidth="12"
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={strokeOffset}
                        className="transition-all duration-500"
                      />
                    );
                  })}
                </svg>
                {/* Center text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-lg font-bold text-gray-900 leading-none">{categoryTotal}</span>
                  <span className="text-[9px] text-gray-400 mt-1 uppercase font-semibold">Bookings</span>
                </div>
              </div>

              {/* Legend details */}
              <div className="flex-1 space-y-2 text-xxs font-sans">
                {donutData.map((d) => (
                  <div key={d.name} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="w-2.5 h-2.5 rounded-md shrink-0" style={{ backgroundColor: d.color }}></span>
                      <span className="text-gray-600 font-semibold truncate capitalize">{d.name}</span>
                    </div>
                    <span className="text-gray-400 font-bold shrink-0">{d.percentage.toFixed(0)}%</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-gray-400 italic">
              No booking analytics available yet.
            </div>
          )}
        </div>
      </div>

      {/* Main Grid: Recent Bookings & Actions */}
      <div className="bg-white border border-gray-150 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 font-sans">Recent Booking Activity</h3>
            <p className="text-xs text-gray-400 mt-0.5">Quickly review and manage recent reservations</p>
          </div>
          <Link 
            to="/owner/manage-bookings" 
            className="text-xs font-bold text-primary hover:underline"
          >
            View all bookings
          </Link>
        </div>

        {recentBookings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 text-xs font-semibold uppercase">
                  <th className="p-4 pl-6 font-semibold">Vehicle</th>
                  <th className="p-4 font-semibold">Customer</th>
                  <th className="p-4 font-semibold">Duration</th>
                  <th className="p-4 font-semibold">Total Price</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 text-right pr-6 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentBookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 pl-6 flex items-center gap-3">
                      <img 
                        src={booking.car.image} 
                        alt="" 
                        className="w-12 h-8 rounded object-cover border border-gray-100 shrink-0" 
                      />
                      <div>
                        <p className="font-semibold text-gray-800 leading-none">{booking.car.brand} {booking.car.model}</p>
                        <p className="text-xxs text-gray-400 mt-1 capitalize">{booking.car.category}</p>
                      </div>
                    </td>
                    <td className="p-4 text-gray-650">
                      {booking.user === user?._id ? 'You (Self-Booked)' : `User ID: ${booking.user.substring(0, 8)}...`}
                    </td>
                    <td className="p-4 text-gray-650 text-xs font-medium">
                      {booking.pickupDate.split('T')[0]} <span className="text-gray-300 font-normal">to</span> {booking.returnDate.split('T')[0]}
                    </td>
                    <td className="p-4 text-primary font-bold">{currency}{booking.price}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-0.5 text-xxs font-bold rounded-full capitalize ${
                        booking.status === 'confirmed' ? 'bg-green-50 text-green-700 border border-green-200' :
                        booking.status === 'pending' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                        booking.status === 'completed' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                        'bg-red-50 text-red-700 border border-red-200'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="p-4 text-right pr-6">
                      {booking.status === 'pending' && (
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => handleApprove(booking._id)}
                            className="px-2.5 py-1 bg-green-650 hover:bg-green-700 text-white rounded-lg text-xxs font-bold shadow hover:shadow-md cursor-pointer transition-all"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(booking._id)}
                            className="px-2.5 py-1 bg-red-650 hover:bg-red-750 text-white rounded-lg text-xxs font-bold shadow hover:shadow-md cursor-pointer transition-all"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                      {booking.status === 'confirmed' && (
                        <button
                          onClick={() => handleComplete(booking._id)}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xxs font-bold shadow hover:shadow-md cursor-pointer transition-all"
                        >
                          Complete
                        </button>
                      )}
                      {(booking.status === 'completed' || booking.status === 'cancelled') && (
                        <span className="text-gray-400 text-xs">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-10 text-center text-gray-400">
            <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="font-semibold text-gray-505">No booking requests listed</p>
            <p className="text-xs text-gray-450 mt-1">Rentals booked by customers will show up here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;