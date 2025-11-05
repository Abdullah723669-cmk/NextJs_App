# How to Add Real Images to Your E-Commerce Website

This guide explains different ways to add real product images to your Super Shop website.

## Option 1: Using Image URLs (Recommended for Quick Start)

The easiest way is to use image URLs from external sources. The database already has an `image_url` field for each product.

### Using Unsplash (Free High-Quality Images)

1. Go to [Unsplash.com](https://unsplash.com)
2. Search for your product (e.g., "white t-shirt", "running shoes")
3. Click on an image you like
4. Click "Download free" or copy the image URL
5. For direct image links, use: `https://images.unsplash.com/photo-[IMAGE_ID]?w=800&h=800&fit=crop`

**Example Unsplash URLs** (already included in `db-setup.sql`):
- T-Shirt: `https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop`
- Jeans: `https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=800&fit=crop`
- Shoes: `https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop`

### Using Other Free Image Services

- **Pexels**: https://www.pexels.com/
- **Pixabay**: https://pixabay.com/
- **Placeholder.com**: `https://via.placeholder.com/800` (for testing)

### Adding Images via SQL

```sql
UPDATE products 
SET image_url = 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop' 
WHERE slug = 'classic-white-t-shirt';
```

### Adding Images via Admin Panel

1. Go to `/admin`
2. Click "Edit" on any product
3. Paste the image URL in the "Image URL" field
4. Click "Update Product"

## Option 2: Store Images Locally (Better for Production)

### Setup Local Image Storage

1. **Create a public images folder**:
   ```bash
   mkdir -p public/images/products
   ```

2. **Add your product images**:
   - Place image files in `public/images/products/`
   - Name them descriptively: `white-tshirt.jpg`, `blue-jeans.jpg`, etc.

3. **Update database with local paths**:
   ```sql
   UPDATE products 
   SET image_url = '/images/products/white-tshirt.jpg' 
   WHERE slug = 'classic-white-t-shirt';
   ```

4. **Update Next.js config** (if using external domains):
   ```javascript
   // next.config.js
   module.exports = {
     images: {
       domains: ['images.unsplash.com', 'your-cdn-domain.com'],
     },
   }
   ```

### Example File Structure:
```
public/
  images/
    products/
      white-tshirt.jpg
      blue-jeans.jpg
      running-shoes.jpg
      ...
```

## Option 3: Use Cloud Storage (Best for Production)

### Using Cloudinary (Free Tier Available)

1. Sign up at [Cloudinary.com](https://cloudinary.com)
2. Upload your images
3. Copy the image URL from Cloudinary
4. Update your database with the Cloudinary URLs

### Using AWS S3

1. Create an S3 bucket
2. Upload images to S3
3. Make bucket public or use signed URLs
4. Update database with S3 URLs

### Using Cloudflare Images

1. Sign up for Cloudflare Images
2. Upload images
3. Use Cloudflare's CDN URLs

## Current Implementation

The application already supports images through the `image_url` field:

- **ProductCard.tsx**: Displays product images on catalog pages
- **ProductDetail.tsx**: Shows large product image on detail pages
- **Fallback**: If no image URL is provided, shows a gray placeholder

## Image Requirements

- **Recommended size**: 800x800 pixels (square) or 1200x800 (landscape)
- **Format**: JPG, PNG, or WebP
- **File size**: Keep under 500KB for faster loading
- **Aspect ratio**: Consistent across products for better UI

## Quick Start with Real Images

1. **Use the included Unsplash URLs** (already in `db-setup.sql`):
   - Run the database setup script
   - Images will automatically load

2. **Or manually update via SQL**:
   ```sql
   -- Update all products with Unsplash images
   UPDATE products SET image_url = 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop' WHERE slug = 'classic-white-t-shirt';
   UPDATE products SET image_url = 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=800&fit=crop' WHERE slug = 'blue-denim-jeans';
   -- ... etc
   ```

3. **Or use the Admin Panel**:
   - Navigate to `/admin`
   - Edit products and add image URLs
   - Save changes

## Testing Images

To verify images are working:

1. Check the browser console for any 404 errors
2. Ensure image URLs are accessible (try opening in a new tab)
3. Check that Next.js Image component can load them
4. For external URLs, ensure CORS is enabled

## Troubleshooting

### Images Not Loading

1. **Check URL format**: Must start with `http://` or `https://` for external URLs
2. **Check CORS**: External images must allow cross-origin requests
3. **Check Next.js config**: Add external domains to `next.config.js`
4. **Check database**: Verify `image_url` field has the correct URL

### Image Loading Slowly

1. Use a CDN (Cloudinary, Cloudflare Images)
2. Optimize image sizes (compress before uploading)
3. Use Next.js Image optimization (already configured)
4. Consider using WebP format

## Next Steps

1. **Collect product images**: Take photos or find stock images
2. **Choose storage method**: URLs, local storage, or cloud storage
3. **Update database**: Add image URLs to all products
4. **Test**: Verify all images display correctly
5. **Optimize**: Compress images for faster loading

