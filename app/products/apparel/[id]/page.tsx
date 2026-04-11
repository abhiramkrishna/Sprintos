"use client";

import React, { useState, use } from 'react';
import Link from 'next/link';
import Icon from '@mdi/react';
import { mdiArrowLeft, mdiShareVariant, mdiClose, mdiInformationOutline, mdiUpload, mdiPencilRuler, mdiStar, mdiStarHalf, mdiStarOutline } from '@mdi/js';
import { PRODUCTS } from '../data';

export default function ProductDetailPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params);
  const product = PRODUCTS.find(p => p.id === parseInt(id));

  const [quantity, setQuantity] = useState(1);
  const [orderType, setOrderType] = useState<"normal" | "bulk">("normal");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [bulkQuantities, setBulkQuantities] = useState({ S: 0, M: 0, L: 0, XL: 0, XXL: 0 });

  const [fabricColor, setFabricColor] = useState("White");
  const [printSize, setPrintSize] = useState("4 x 4 in");
  const [locations, setLocations] = useState(["Trivandrum"]);

  const currentQuantity = orderType === "bulk"
    ? Math.max(0, Object.values(bulkQuantities).reduce((a, b) => a + b, 0))
    : quantity;

  const handleBulkSizeChange = (size: string, val: number) => {
    setBulkQuantities({ ...bulkQuantities, [size]: val });
  };

  const toggleSizeSelection = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const handleRemoveLocation = (loc: string) => {
    setLocations(locations.filter(l => l !== loc));
  };

  const handleAddLocation = () => {
    if (!locations.includes("New Location")) setLocations([...locations, "New Location"]);
  };

  if (!product) {
    return (
      <div className="flex-1 w-full min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Product Not Found</h1>
        <Link href="/products/apparel" className="btn btn-primary">Back to Apparel</Link>
      </div>
    );
  }

  return (
    <main className="flex-1 w-full bg-base-200 min-h-screen pb-20 relative z-0">
      {/* Breadcrumbs */}
      <div className="bg-base-100 border-b border-base-300 py-4 px-6 lg:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="breadcrumbs text-sm">
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/categories">Categories</Link></li>
              <li><Link href="/products/apparel">Apparel</Link></li>
              <li>{product.title}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10">
        <Link href="/products/apparel" className="btn btn-ghost btn-sm mb-6 pl-0 hover:bg-transparent hover:text-primary">
          <Icon path={mdiArrowLeft} size={0.8} /> Back to Products
        </Link>

        <div className="card lg:card-side bg-base-100 shadow-xl items-start border border-base-200">
          {/* Product Image Area */}
          <figure className="w-full lg:w-1/2 p-8 lg:p-16 bg-base-200/30 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="w-full max-w-lg rounded-2xl shadow-xl object-cover aspect-square"
            />
          </figure>

          {/* Product Details Area */}
          <div className="card-body w-full lg:w-1/2 p-8 lg:p-12 gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-start">
                <h1 className="card-title text-4xl lg:text-5xl font-black text-base-content tracking-tight leading-tight">
                  {product.title}
                </h1>
                <button
                  type="button"
                  onClick={() => alert("Share feature coming soon!")}
                  className="btn btn-ghost btn-circle shadow-sm border border-base-200"
                  aria-label="Share options"
                >
                  <Icon path={mdiShareVariant} size={0.9} />
                </button>
              </div>
              <p className="text-2xl text-primary font-bold">{product.price}</p>
            </div>

            {/* Description & Details */}
            <div className="space-y-4 text-base-content/80">
              <p className="text-lg leading-relaxed">{product.description}</p>

              <div>
                <h3 className="font-bold text-base-content mb-2 text-lg">Product Details</h3>
                <ul className="list-disc list-inside space-y-1">
                  {product.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                  <li>Sizes: S, M, L, XL, XXL</li>
                  <li>Colors Available: 16 Vibrant Color Options</li>
                  <li>MOQ: 1 Unit</li>
                </ul>
              </div>

              <div role="alert" className="alert alert-info bg-info/10 text-info-content border-info/20 mt-4 rounded-xl shadow-sm">
                <Icon path={mdiInformationOutline} size={1} />
                <span className="font-medium text-sm">Key Features: Ideal for self-use, office wear, event merch, or personalised brand gifting.</span>
              </div>
            </div>

            <div className="divider font-medium text-base-content/50">Configure Your Order</div>

            {/* Configuration Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Fabric Colour */}
              <label className="form-control w-full" htmlFor="fabric-color">
                <div className="label">
                  <span className="label-text font-bold">Fabric Colour</span>
                </div>
                <select id="fabric-color" value={fabricColor} onChange={e => setFabricColor(e.target.value)} className="select select-bordered w-full bg-base-50">
                  <option>White</option>
                  <option>Black</option>
                  <option>Navy Blue</option>
                  <option>Grey Melange</option>
                </select>
              </label>

              {/* Front Print Size */}
              <label className="form-control w-full" htmlFor="print-size">
                <div className="label">
                  <span className="label-text font-bold">Front Print Size</span>
                </div>
                <select id="print-size" value={printSize} onChange={e => setPrintSize(e.target.value)} className="select select-bordered w-full bg-base-50">
                  <option>4 x 4 in</option>
                  <option>10 x 10 in</option>
                  <option>A4 Size</option>
                </select>
              </label>

              {/* Quantity */}
              <label className="form-control w-full md:col-span-2 md:w-1/2 md:pr-2" htmlFor="total-qty">
                <div className="label">
                  <span className="label-text font-bold">Total Quantity</span>
                  {orderType === "bulk" && <span className="label-text-alt text-brand">Auto-calculated</span>}
                </div>
                <input
                  id="total-qty"
                  type="number"
                  value={currentQuantity}
                  onChange={e => orderType === "normal" && setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className={`input input-bordered w-full ${orderType === "bulk" ? "bg-base-200 cursor-not-allowed opacity-70" : "bg-base-50"}`}
                  min="1" max="3000"
                  readOnly={orderType === "bulk"}
                />
                <div className="label">
                  <span className="label-text-alt text-base-content/60 leading-tight">Choose between 1 - 3000. For higher quantities, contact Sales.</span>
                </div>
              </label>

              {/* Order Type Selection */}
              <div className="form-control w-full md:col-span-2 mt-2">
                <div className="label pb-2">
                  <span className="label-text font-bold">Order Type</span>
                </div>
                <div className="join w-full max-w-xs shadow-sm bg-base-200/50 p-1 rounded-lg">
                  <input
                    type="radio"
                    name="orderType"
                    aria-label="Normal Order"
                    className="btn join-item flex-1 bg-white hover:bg-primary/10 hover:text-primary text-base-content checked:bg-primary checked:text-white checked:border-primary border-none shadow-sm h-10 min-h-0 text-sm font-semibold rounded-md transition-all"
                    checked={orderType === "normal"}
                    onChange={() => setOrderType("normal")}
                  />
                  <input
                    type="radio"
                    name="orderType"
                    aria-label="Bulk Order"
                    className="btn join-item flex-1 bg-white hover:bg-primary/10 hover:text-primary text-base-content checked:bg-primary checked:text-white checked:border-primary border-none shadow-sm h-10 min-h-0 text-sm font-semibold rounded-md transition-all"
                    checked={orderType === "bulk"}
                    onChange={() => setOrderType("bulk")}
                  />
                </div>

                {orderType === "normal" && (
                  <div className="mt-6 form-control w-full">
                    <span className="label-text font-bold mb-3 block">Select Sizes</span>
                    <div className="flex flex-wrap gap-3">
                      {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => toggleSizeSelection(size)}
                          className={`btn btn-sm px-6 rounded-full border ${selectedSizes.includes(size) ? 'bg-primary text-white border-primary shadow-md hover:bg-primary/90' : 'bg-white text-base-content border-base-300 shadow-sm hover:border-primary/50'}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {orderType === "bulk" && (
                  <div className="mt-6 form-control w-full">
                    <span className="label-text font-bold mb-3 block">Configure Quantities</span>
                    <div className="overflow-x-auto p-5 border border-base-200 rounded-xl shadow-sm bg-base-50">
                      <div className="flex gap-8 min-w-max justify-start md:justify-around">
                        {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                          <div key={size} className="flex flex-col items-center gap-3">
                            <span className="font-bold text-base-content/70 w-10 text-center">{size}</span>
                            <div className="join border border-base-300 shadow-sm rounded-lg bg-white h-9">
                              <button
                                type="button"
                                className="join-item btn flex-1 h-full min-h-0 px-2.5 bg-base-100 hover:bg-base-200 border-none transition-colors"
                                onClick={() => handleBulkSizeChange(size, Math.max(0, (bulkQuantities[size as keyof typeof bulkQuantities] || 0) - 1))}
                              ><span className="text-lg font-medium opacity-70">-</span></button>
                              <input
                                type="number"
                                value={bulkQuantities[size as keyof typeof bulkQuantities] || 0}
                                onChange={e => handleBulkSizeChange(size, parseInt(e.target.value) || 0)}
                                className="join-item input input-sm w-12 text-center px-0 border-none bg-base-50 h-full !outline-none font-semibold text-base-content"
                                min="0"
                              />
                              <button
                                type="button"
                                className="join-item btn flex-1 h-full min-h-0 px-2.5 bg-base-100 hover:bg-base-200 border-none transition-colors"
                                onClick={() => handleBulkSizeChange(size, (bulkQuantities[size as keyof typeof bulkQuantities] || 0) + 1)}
                              ><span className="text-lg font-medium opacity-70">+</span></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="divider mb-0 mt-2"></div>

            {/* Price & Action */}
            <div className="flex flex-col xl:flex-row xl:items-end gap-6 justify-between mt-2">
              <div className="stats shadow-sm border border-base-200 bg-base-50 flex-1">
                <div className="stat">
                  <div className="stat-title font-medium text-base-content/70">Total Price</div>
                  <div className="stat-value text-primary py-1">
                    {`₹${(parseFloat(product.price.replace(/[^0-9.]/g, '')) * Math.max(1, currentQuantity)).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                  </div>
                  <div className="stat-desc text-base-content/70">inclusive of all taxes, {currentQuantity} Qty</div>
                  <div className="stat-actions mt-2">
                    <button className="btn btn-xs btn-ghost text-primary px-0 hover:bg-transparent hover:underline">Bulk Discounts? Enquire Now</button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full justify-end xl:pb-2">
                <button className="btn btn-primary flex-1 shadow-lg shadow-primary/30">
                  <Icon path={mdiUpload} size={0.8} /> Upload Files
                </button>
                <button
                  className="btn btn-outline btn-primary flex-1 border-2"
                  onClick={() => alert("Design Studio feature coming soon!")}
                >
                  <Icon path={mdiPencilRuler} size={0.8} /> Design
                </button>
              </div>
            </div>

            {/* Delivery Estimate */}
            <div className="form-control w-full mt-2">
              <div className="label">
                <span className="label-text font-bold">Estimate Delivery</span>
              </div>
              <div className="join w-full max-w-sm shadow-sm border border-base-200 rounded-lg">
                <input type="text" placeholder="Enter Pincode" maxLength={6} className="input join-item w-full bg-base-50 focus:outline-none" />
                <button className="btn btn-neutral join-item px-8">Check</button>
              </div>
            </div>

          </div>
        </div>

        {/* Reviews and Ratings Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-black text-base-content mb-8">Customer Reviews</h2>
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Rating Summary */}
            <div className="lg:w-1/3 space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-6xl font-black text-base-content">4.8</span>
                <div className="flex flex-col gap-1">
                  <div className="flex text-yellow-400">
                    <Icon path={mdiStar} size={1.2} />
                    <Icon path={mdiStar} size={1.2} />
                    <Icon path={mdiStar} size={1.2} />
                    <Icon path={mdiStar} size={1.2} />
                    <Icon path={mdiStarHalf} size={1.2} />
                  </div>
                  <span className="text-sm font-medium text-base-content/60">Based on 124 reviews</span>
                </div>
              </div>
              <div className="space-y-2 w-full max-w-sm">
                {[5, 4, 3, 2, 1].map((stars, idx) => (
                  <div key={stars} className="flex items-center gap-3 text-sm font-medium text-base-content/70">
                    <span className="w-4">{stars}</span>
                    <Icon path={mdiStar} size={0.6} className="text-base-content/40" />
                    <progress className="progress progress-primary w-full bg-base-200" value={[85, 10, 2, 2, 1][idx]} max="100"></progress>
                    <span className="w-8 text-right">{[85, 10, 2, 2, 1][idx]}%</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-outline btn-block mt-4">Write a Review</button>
            </div>

            {/* Review List */}
            <div className="lg:w-2/3 space-y-6">
              {[
                { name: "Rahul S.", rating: 5, date: "October 12, 2025", title: "Excellent quality and fit", body: "I ordered 50 of these for our company event. The fabric is premium, doesn't shrink after washing, and the printing quality was spot on." },
                { name: "Priya M.", rating: 5, date: "September 28, 2025", title: "Highly recommended!", body: "Very fast delivery and the colours are exactly as shown on the screen. The bio-wash really makes a difference in softness." },
                { name: "Anand K.", rating: 4, date: "September 15, 2025", title: "Good but sizes run slightly small", body: "The quality is great, but I would suggest ordering one size up if you prefer a looser fit. Otherwise, perfect." }
              ].map((review, idx) => (
                <div key={idx} className="bg-base-100 p-6 rounded-2xl shadow-sm border border-base-200">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Icon key={i} path={i < review.rating ? mdiStar : mdiStarOutline} size={0.8} />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-base-content/50">{review.date}</span>
                  </div>
                  <h4 className="font-bold text-lg text-base-content mb-1">{review.title}</h4>
                  <p className="text-base-content/80 text-sm mb-4 leading-relaxed">{review.body}</p>
                  <p className="text-sm font-medium text-base-content/60">Reviewed by {review.name}</p>
                </div>
              ))}
              <button className="btn btn-ghost w-full hover:bg-base-200/50">Load More Reviews</button>
            </div>
          </div>
        </div>

        {/* Top Recommendations Section */}
        <div className="mt-20">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-black text-base-content tracking-tight">Top Recommendations</h2>
              <p className="text-base-content/70 mt-1">Frequently bought together with {product.title}</p>
            </div>
            <Link href="/products/apparel" className="btn btn-ghost btn-sm text-primary hover:bg-primary/10">View All</Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {PRODUCTS.filter(p => p.id !== product.id).slice(0, 4).map(recommended => (
              <Link href={`/products/apparel/${recommended.id}`} key={recommended.id} className="group p-2 sm:p-4 rounded-2xl border border-base-200 bg-white hover:shadow-xl hover:border-primary/30 transition-all duration-300">
                <div className="relative aspect-square mb-2 sm:mb-4 overflow-hidden rounded-xl bg-base-200">
                  <img src={recommended.image} alt={recommended.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-2 left-2 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-md text-[10px] font-bold text-slate-800 tracking-wider hidden sm:block">
                    {recommended.category}
                  </div>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm sm:text-base text-base-content line-clamp-1 group-hover:text-primary transition-colors">{recommended.title}</h3>
                  <p className="text-primary font-black text-sm sm:text-lg">{recommended.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
