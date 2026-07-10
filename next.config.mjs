/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  // If you deploy to https://<username>.github.io/<repo-name>/ (a project page,
  // not a "username.github.io" user page or a custom domain), uncomment the two
  // lines below and set them to your repository name so asset paths resolve:
  // basePath: "/<repo-name>",
  // assetPrefix: "/<repo-name>/",
};

export default nextConfig;
