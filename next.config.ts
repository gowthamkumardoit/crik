/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "lh3.googleusercontent.com", // Google profile images
      "firebasestorage.googleapis.com", // Firebase Storage images (team logos, avatars)
    ],
  },
};

module.exports = nextConfig;
