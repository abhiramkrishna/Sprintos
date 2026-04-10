import React from 'react';
import Link from 'next/link';
import Icon from '@mdi/react';
import { mdiArrowLeft, mdiShareVariant, mdiClose, mdiInformationOutline, mdiUpload, mdiPencilRuler } from '@mdi/js';
import { PRODUCTS } from '../data';

export default async function ProductDetailPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const product = PRODUCTS.find(p => p.id === parseInt(id));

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
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text font-bold">Fabric Colour</span>
                </div>
                <select className="select select-bordered w-full bg-base-50">
                  <option>White</option>
                  <option>Black</option>
                  <option>Navy Blue</option>
                  <option>Grey Melange</option>
                </select>
              </label>

              {/* Front Print Size */}
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text font-bold">Front Print Size</span>
                </div>
                <select className="select select-bordered w-full bg-base-50">
                  <option>4 x 4 in</option>
                  <option>10 x 10 in</option>
                  <option>A4 Size</option>
                </select>
              </label>

              {/* Quantity */}
              <label className="form-control w-full md:col-span-2 md:w-1/2 md:pr-2">
                <div className="label">
                  <span className="label-text font-bold">Total Quantity</span>
                </div>
                <input type="number" className="input input-bordered w-full bg-base-50" defaultValue="1" min="1" max="3000" />
                <div className="label">
                  <span className="label-text-alt text-base-content/60 leading-tight">Choose between 1 - 3000. For higher quantities, contact Sales.</span>
                </div>
              </label>

              {/* Print Location */}
              <div className="form-control w-full md:col-span-2">
                <div className="label">
                  <span className="label-text font-bold">Print Location</span>
                </div>
                <div className="flex gap-3 items-center flex-wrap">
                  <div className="badge badge-primary badge-lg gap-2 py-4 px-4 font-semibold shadow-sm">
                    Trivandrum
                    <button className="btn btn-xs btn-circle btn-ghost hover:bg-primary-focus"><Icon path={mdiClose} size={0.6} /></button>
                  </div>
                  <button className="btn btn-outline btn-sm shadow-sm rounded-full px-4">Add Location +</button>
                </div>
              </div>

              {/* Size Split */}
              <div className="form-control w-full md:col-span-2">
                <div className="label pb-1">
                  <span className="label-text font-bold">Size Split Up</span>
                </div>
                <div className="overflow-x-auto border border-base-200 rounded-xl shadow-sm bg-base-50 mt-1">
                  <table className="table table-xs md:table-sm w-full text-center">
                    <thead className="bg-base-200 text-base-content">
                      <tr>
                        {['S', 'M', 'L', 'XL', 'XXL'].map(size => <th key={size} className="py-2 text-sm">{size}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                          <td key={size} className="p-2">
                            <input type="number" placeholder="0" className="input input-bordered w-full min-w-[3rem] px-1 text-center h-10 bg-base-100" />
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="divider mb-0 mt-2"></div>

            {/* Price & Action */}
            <div className="flex flex-col xl:flex-row xl:items-end gap-6 justify-between mt-2">
              <div className="stats shadow-sm border border-base-200 bg-base-50 flex-1">
                <div className="stat">
                  <div className="stat-title font-medium text-base-content/70">Total Price</div>
                  <div className="stat-value text-primary py-1">{product.price}</div>
                  <div className="stat-desc text-base-content/70">inclusive of all taxes, 1 Qty</div>
                  <div className="stat-actions mt-2">
                    <button className="btn btn-xs btn-ghost text-primary px-0 hover:bg-transparent hover:underline">Bulk Discounts? Enquire Now</button>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full justify-end xl:pb-2">
                <button className="btn btn-primary flex-1 shadow-lg shadow-primary/30">
                  <Icon path={mdiUpload} size={0.8} /> Upload Files
                </button>
                <button className="btn btn-outline flex-1 border-2">
                  <Icon path={mdiPencilRuler} size={0.8} /> Create Design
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
      </div>
    </main>
  );
}
