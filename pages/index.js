import PixelImage from "../components/PixelImage";

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Tracking Project</h1>
      <p>This page tracks the PageView using Facebook Pixel via server-side API.</p>

      {/* هنا نضيف صورة Pixel */}
      <PixelImage />
    </div>
  );
}
