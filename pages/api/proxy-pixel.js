export default async function handler(req, res) {
  const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID;

  if (!FB_PIXEL_ID) return res.status(500).send("Missing FB pixel id");

  const query = new URLSearchParams({
    id: FB_PIXEL_ID,
    ev: req.query.ev || "PageView",
    noscript: "1",
  });

  try {
    // إرسال الحدث لـ Facebook server-side
    await fetch(`https://www.facebook.com/tr?${query.toString()}`, { method: "GET" });

    // إرجاع صورة 1x1 شفافة للمتصفح
    const gif = Buffer.from("R0lGODlhAQABAIABAP///wAAACwAAAAAAQABAAACAkQBADs=", "base64");
    res.setHeader("Content-Type", "image/gif");
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    res.status(200).send(gif);
  } catch {
    const gif = Buffer.from("R0lGODlhAQABAIABAP///wAAACwAAAAAAQABAAACAkQBADs=", "base64");
    res.setHeader("Content-Type", "image/gif");
    res.status(200).send(gif);
  }
}
